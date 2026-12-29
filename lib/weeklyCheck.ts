/**
 * The website's weekly report to the staff's Telegram group: that messages can arrive there, and that the pages parents
 * need open normally. Vercel starts it every Tuesday at 8:00 in Phnom Penh (vercel.json, app/api/weekly-check).
 * When it does NOT arrive on a Tuesday, something is wrong with the messages: docs/form-messages.md says what to do.
 */
import { createHash, timingSafeEqual } from 'node:crypto'
import { tagsFor, type Lead } from '@/lib/notify'

/** The pages without which nobody can find, book or reach the academy. */
export const CHECKED_PAGES = [
  { name: 'Home', path: '/' },
  { name: 'Free class booking', path: '/free-class' },
  { name: 'Prices', path: '/pricing' },
  { name: 'Locations', path: '/locations' },
  { name: 'Contact', path: '/contact' },
] as const

export interface PageResult {
  name: string
  /** The HTTP status, or 0 when the page did not answer in time. */
  status: number
}

const PAGE_TIMEOUT_MS = 10_000
/** Vercel answers its own check like this when it takes it for a robot. That says nothing about visitors. */
const NOT_FOR_ROBOTS = [401, 403, 429]

export async function checkPages(siteUrl: string): Promise<PageResult[]> {
  return Promise.all(
    CHECKED_PAGES.map(async ({ name, path }) => {
      try {
        const response = await fetch(siteUrl + path, { cache: 'no-store', signal: AbortSignal.timeout(PAGE_TIMEOUT_MS) })
        return { name, status: response.status }
      } catch {
        return { name, status: 0 }
      }
    })
  )
}

/** The report as the staff read it. `told`: how many new pages the search engines heard about (lib/searchEngines.ts). */
export function weeklyReport(pages: PageResult[], now = new Date(), told: number | null = 0): Lead {
  const broken = pages.filter(({ status }) => status !== 200 && !NOT_FOR_ROBOTS.includes(status))
  const unknown = pages.filter(({ status }) => NOT_FOR_ROBOTS.includes(status))
  const names = (list: PageResult[]) => list.map(({ name, status }) => `${name} (${status || 'no answer'})`).join(', ')
  const month = tagsFor('booking', now).split(' ')[1]
  return {
    source: 'weekly-check',
    icon: broken.length ? '⚠️' : '✅',
    title: `Weekly website check: ${broken.length ? 'please look at this' : unknown.length ? 'messages arrive' : 'all good'}`,
    fields: [
      { label: 'Messages', value: 'they reach this group. If this report is missing on a Tuesday, they do not.' },
      ...(broken.length ? [{ label: 'Pages with a problem', value: names(broken) }] : []),
      ...(unknown.length ? [{ label: 'Pages that could not be checked', value: names(unknown) }] : []),
      ...(!broken.length && !unknown.length ? [{ label: 'Pages', value: `all ${pages.length} important pages open normally.` }] : []),
      ...(told ? [{ label: 'New on the website', value: `we told Bing about ${told} new or changed ${told === 1 ? 'page' : 'pages'}.` }] : []),
      ...(told === null ? [{ label: 'Search engines', value: 'Bing could not be told about new pages this week. It still finds them, only later.' }] : []),
      { label: 'Bookings this month', value: `tap ${month}` },
      { label: 'Please check', value: 'has everyone who wrote to us got an answer? Put a 👍 on each message you have answered.' },
    ],
  }
}

/** True only for Vercel's own call, which carries the secret. Without a secret of 16 letters or more, nobody gets in. */
export function isScheduledCall(authorization: string | null, secret = process.env.CRON_SECRET?.trim()): boolean {
  if (!secret || secret.length < 16 || !authorization) return false
  const hash = (text: string) => createHash('sha256').update(text).digest()
  return timingSafeEqual(hash(authorization), hash(`Bearer ${secret}`))
}
