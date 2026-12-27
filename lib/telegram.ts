/**
 * Sends a message to the staff's Telegram group (docs/form-messages.md).
 *
 * A message from a parent must not get lost because of a short problem, so sending is tried again when that can help:
 * - Telegram did not answer, was busy or had an error: again after a moment;
 * - the group got a new number (Telegram does that when some of its settings change): again to the new number, with a line
 *   that tells the staff to update the setting;
 * - Telegram could not read the formatting or a button: again as plain text.
 *
 * After a try that got no answer, the message may arrive twice. That is better than not at all.
 * Telegram's rules: https://core.telegram.org/bots/api#sendmessage
 */

export interface StaffButton {
  text: string
  url: string
}

export interface StaffMessage {
  /** The message in Telegram's HTML; every value in it is escaped. */
  html: string
  /** The same message without any formatting. */
  plain: string
  /** Buttons side by side under the message. */
  buttons?: StaffButton[]
}

interface TelegramAnswer {
  ok: boolean
  /** The HTTP status, or 0 when Telegram did not answer. */
  status: number
  description: string
  newChatId?: string
  waitSeconds?: number
}

const ANSWER_TIMEOUT_MS = 8_000
const MAX_TRIES = 3
/** No new try after this long: the visitor is waiting in front of the form. */
const GIVE_UP_AFTER_MS = 12_000
const LONGEST_WAIT_SECONDS = 3

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function callTelegram(token: string, payload: Record<string, unknown>): Promise<TelegramAnswer> {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(ANSWER_TIMEOUT_MS),
    })
    const body = await response.json().catch(() => ({}))
    return {
      ok: response.ok,
      status: response.status,
      description: String(body?.description ?? '').slice(0, 160),
      newChatId: body?.parameters?.migrate_to_chat_id ? String(body.parameters.migrate_to_chat_id) : undefined,
      waitSeconds: Number(body?.parameters?.retry_after) || undefined,
    }
  } catch (err) {
    // Only the kind of error: the address of the request holds the bot's token, which must never reach a log.
    return { ok: false, status: 0, description: err instanceof Error ? err.name : 'no answer' }
  }
}

/** True only when Telegram accepted the message. `label` names the message in the log, never the person who wrote it. */
export async function sendToStaff(message: StaffMessage, token: string, chatId: string, label: string): Promise<boolean> {
  const started = Date.now()
  let chat = chatId
  let formatted = true

  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    const notice =
      chat === chatId ? '' : `\n\n⚠️ This group has a new number: ${chat}. Please put it in Vercel as TELEGRAM_CHAT_ID and publish again.`
    const answer = await callTelegram(token, {
      chat_id: chat,
      text: (formatted ? message.html : message.plain) + notice,
      link_preview_options: { is_disabled: true },
      ...(formatted ? { parse_mode: 'HTML' } : {}),
      ...(formatted && message.buttons?.length ? { reply_markup: { inline_keyboard: [message.buttons] } } : {}),
    })
    if (answer.ok) return true
    console.error(`[notify] Telegram responded ${answer.status || 'nothing'} for "${label}" (try ${attempt}): ${answer.description}`)

    if (answer.newChatId && answer.newChatId !== chat) {
      chat = answer.newChatId
    } else if (answer.status === 400 && formatted) {
      formatted = false
    } else if (answer.status === 0 || answer.status === 429 || answer.status >= 500) {
      const wait = answer.waitSeconds ?? 0.5
      if (wait > LONGEST_WAIT_SECONDS) return false
      await pause(wait * 1000)
    } else {
      // The token is wrong, or the bot may not write in the group: trying again cannot help.
      return false
    }
    if (Date.now() - started > GIVE_UP_AFTER_MS) return false
  }
  return false
}
