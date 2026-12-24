/**
 * Where a visit came from, in a few plain words such as "Instagram, paid, kids january", so that the academy can see
 * which advertisement or website brings the messages it gets from the contact form.
 *
 * It is worked out once, from the address the visit started at and the website the visitor came from, and kept in memory
 * until the page is closed: nothing is written to the visitor's device. The click numbers that Facebook and Google add
 * to a link (fbclid, gclid) only tell us the name of the website. The number itself, which belongs to one person's
 * click, is never kept or sent.
 *
 * docs/measuring-results.md says how to tag the links used in advertisements.
 */

/** The longest text sent, and the longest the form's API accepts. */
export const MAX_VISIT_SOURCE_LENGTH = 120

/** Short names that Facebook's own tags and people's links use, and the name the academy reads. */
const NAMES: Record<string, string> = {
  fb: 'Facebook',
  facebook: 'Facebook',
  ig: 'Instagram',
  instagram: 'Instagram',
  msg: 'Messenger',
  an: 'Facebook Audience Network',
  messenger: 'Messenger',
  tiktok: 'TikTok',
  telegram: 'Telegram',
  youtube: 'YouTube',
  google: 'Google',
  linkedin: 'LinkedIn',
  gbp: 'Google Maps',
  qr: 'QR code',
}

/** Websites people arrive from, by the end of their host name. The first match counts. */
const WEBSITES: [string, string][] = [
  ['instagram.com', 'Instagram'],
  ['messenger.com', 'Messenger'],
  ['facebook.com', 'Facebook'],
  ['fb.com', 'Facebook'],
  ['tiktok.com', 'TikTok'],
  ['t.me', 'Telegram'],
  ['telegram.org', 'Telegram'],
  ['youtube.com', 'YouTube'],
  ['linkedin.com', 'LinkedIn'],
  ['lnkd.in', 'LinkedIn'],
  ['bing.com', 'Bing'],
  ['duckduckgo.com', 'DuckDuckGo'],
  ['chatgpt.com', 'ChatGPT'],
  ['perplexity.ai', 'Perplexity'],
  ['claude.ai', 'Claude'],
]

/** Letters, numbers, spaces and a few signs; anything else in a link becomes a space. */
function plain(text: string | null, max = 50): string {
  return (text ?? '')
    .normalize('NFC')
    .replace(/[^\p{L}\p{M}\p{N} .&-]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
    .trim()
}

function websiteName(referrer: string, ownHost: string): string {
  let host: string
  try {
    host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, '')
  } catch {
    return ''
  }
  if (!host || host === ownHost.toLowerCase().replace(/^www\./, '')) return ''
  const known = WEBSITES.find(([end]) => host === end || host.endsWith(`.${end}`))
  if (known) return known[1]
  // google.com, google.com.kh, google.co.kr, and the Google app on Android
  if (/(^|\.)google\.[a-z.]{2,6}$/.test(host)) return 'Google'
  return plain(host)
}

/** The words for one visit, or '' when nothing says where it came from (typed in, a bookmark, most chat apps). */
export function visitSourceOf(address: string, referrer: string): string {
  let url: URL
  try {
    url = new URL(address)
  } catch {
    return ''
  }
  const query = url.searchParams
  const tag = plain(query.get('utm_source'))
  const source =
    NAMES[tag.toLowerCase()] ||
    tag ||
    websiteName(referrer, url.hostname) ||
    (query.has('fbclid') ? 'Facebook or Instagram' : query.has('gclid') ? 'Google' : query.has('ttclid') ? 'TikTok' : '')
  const details = [plain(query.get('utm_medium'), 20), plain(query.get('utm_campaign')?.replace(/[_+]/g, ' ') ?? null)]
  return [source, ...details].filter(Boolean).join(', ').slice(0, MAX_VISIT_SOURCE_LENGTH)
}

/** What the form's API accepts: the characters visitSourceOf can produce, and nothing else. */
export function cleanVisitSource(value: string): string {
  return value
    .normalize('NFC')
    .replace(/[^\p{L}\p{M}\p{N} .,&-]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_VISIT_SOURCE_LENGTH)
}

let remembered: string | null = null

/** Called as the first page opens (components/VisitCounter.tsx). Later pages of the same visit change nothing. */
export function rememberVisitSource() {
  if (remembered === null) remembered = visitSourceOf(window.location.href, document.referrer)
}

export function rememberedVisitSource(): string {
  return remembered ?? ''
}
