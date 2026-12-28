/**
 * Lead / form-submission delivery.
 *
 * Delivers a form submission to the academy through the first configured channel:
 *   1. Telegram bot   -> TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
 *   2. Generic webhook -> CONTACT_WEBHOOK_URL (CAREER_WEBHOOK_URL is honoured for join-team)
 *
 * It never reports success unless something was actually delivered. In production with no
 * channel configured it returns `{ ok: false }` so the API can tell the visitor to use another
 * contact method instead of silently losing the enquiry.
 */

import { escapeHtml } from '@/lib/security'
import { sendToStaff, type StaffButton, type StaffMessage } from '@/lib/telegram'

export type LeadSource = 'contact' | 'join-team' | 'incubator' | 'weekly-check'

export interface LeadField {
  label: string
  value: string
}

export interface Lead {
  source: LeadSource
  /** Heading shown at the top of the notification. */
  title: string
  /** The small picture before the heading, so that the staff see at a glance what kind of message it is. */
  icon?: string
  /** One word. The staff tap it in Telegram to see every message of this kind, or those of one month. */
  tag?: 'booking' | 'message' | 'coach' | 'project'
  fields: LeadField[]
  /** Long free-text body (message / statement / pitch). */
  body?: string
  /** Buttons under the Telegram message that open a chat with the person (lib/staffAnswer.ts). */
  buttons?: StaffButton[]
}

export type DispatchResult =
  | { ok: true; channel: 'telegram' | 'webhook' | 'console' }
  | { ok: false; reason: 'not-configured' | 'delivery-failed' }

const REQUEST_TIMEOUT_MS = 8_000

function webhookUrlFor(source: LeadSource): string | undefined {
  if (source === 'join-team') return process.env.CAREER_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL
  if (source === 'incubator') return process.env.INCUBATOR_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL
  return process.env.CONTACT_WEBHOOK_URL
}

/** "#booking #booking_2027_01": the month is the one in Phnom Penh. */
export function tagsFor(tag: NonNullable<Lead['tag']>, now = new Date()): string {
  const month = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit' }).format(now)
  return `#${tag} #${tag}_${month.replace(/\D+/g, '_')}`
}

/** Telegram takes 4096 characters; the rest is room for a line that sendToStaff may add. */
const LONGEST_MESSAGE = 3_900

/** The message in Telegram's HTML and as plain text: the heading, the facts, the person's own words, the tags. */
export function staffMessage(lead: Lead, now = new Date()): StaffMessage {
  const write = (html: boolean) => {
    const safe = html ? escapeHtml : (text: string) => text
    const bold = (text: string) => (html ? `<b>${text}</b>` : text)
    const head = [
      `${lead.icon ?? '🥋'} ${bold(safe(lead.title))}`,
      '',
      ...lead.fields.map((field) => `${bold(`${safe(field.label)}:`)} ${safe(field.value)}`),
    ].join('\n')
    const foot = lead.tag ? `\n\n${tagsFor(lead.tag, now)}` : ''
    if (!lead.body) return head + foot
    // Shorten the person's words BEFORE escaping them: half an "&amp;" makes Telegram refuse the whole message.
    const room = LONGEST_MESSAGE - head.length - foot.length
    let body = lead.body
    while (safe(body).length > room) body = body.slice(0, Math.floor(body.length * 0.9))
    return `${head}\n\n${html ? `<blockquote>${safe(body)}</blockquote>` : body}${foot}`
  }
  return { html: write(true), plain: write(false), buttons: lead.buttons }
}

async function sendWebhook(lead: Lead, url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: `infinity-tkd-${lead.source}`,
        title: lead.title,
        fields: Object.fromEntries(lead.fields.map((f) => [f.label, f.value])),
        body: lead.body ?? '',
        timestamp: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
    if (!res.ok) {
      console.error(`[notify] Webhook responded ${res.status} for "${lead.source}" lead`)
      return false
    }
    return true
  } catch (err) {
    console.error('[notify] Webhook dispatch failed:', err)
    return false
  }
}

export async function dispatchLead(lead: Lead): Promise<DispatchResult> {
  // Pasted into Vercel by hand, so a space at either end is easily included.
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN?.trim()
  const telegramChatId = process.env.TELEGRAM_CHAT_ID?.trim()
  const webhookUrl = webhookUrlFor(lead.source)
  const hasTelegram = Boolean(telegramToken && telegramChatId)

  if (!hasTelegram && !webhookUrl) {
    if (process.env.NODE_ENV === 'production') {
      console.error(`[notify] No delivery channel configured; "${lead.source}" lead was NOT delivered.`)
      return { ok: false, reason: 'not-configured' }
    }
    // Local development: log it so the form can be exercised without external services.
    console.log(`[notify] (dev) "${lead.source}" lead:`, lead)
    return { ok: true, channel: 'console' }
  }

  if (hasTelegram && (await sendToStaff(staffMessage(lead), telegramToken as string, telegramChatId as string, lead.source))) {
    return { ok: true, channel: 'telegram' }
  }
  if (webhookUrl && (await sendWebhook(lead, webhookUrl))) {
    return { ok: true, channel: 'webhook' }
  }
  return { ok: false, reason: 'delivery-failed' }
}
