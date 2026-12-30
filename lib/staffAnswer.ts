/**
 * Helps the staff to answer a message from the website: the buttons under the Telegram message open a chat with the person,
 * with a first answer already typed. Nothing is sent until a member of staff presses send.
 */
import { STAFF_REPLIES } from '@/data/staffReplies'
import { dojangBranches, type DojangBranch } from '@/data/locations'
import type { Language } from '@/data/translations'
import khmer from '@/data/words/branches.km'
import korean from '@/data/words/branches.ko'
import chinese from '@/data/words/branches.zh'
import { shortBranchName, type ClassChoice } from '@/lib/freeClass'
import { sanitizeReach } from '@/lib/security'
import type { StaffButton } from '@/lib/telegram'

const COUNTRY_CODE = '855'
/** Telegram does not say how long a button's address may be. With a longer one, only the chat opens, without the text. */
const LONGEST_LINK = 2_000

/**
 * "012 345 678" -> "85512345678": a phone number as chat apps want it, or '' when that is not certain. A number that starts
 * with 0 is a Cambodian one; any other needs its country code, written with + or 00.
 */
export function internationalNumber(value: string): string {
  const clean = sanitizeReach(value)
  if (!/^\+?[\d()\s./-]+$/.test(clean)) return ''
  const digits = clean.replace(/\D/g, '')
  const cambodian = (number: string) => (/^[1-9]\d{7,8}$/.test(number) ? COUNTRY_CODE + number : '')
  if (digits.startsWith('00')) return digits.slice(2)
  if (digits.startsWith('0')) return cambodian(digits.slice(1))
  // "+855 012 345 678": the 0 does not belong there, and people often write it.
  if (digits.startsWith(COUNTRY_CODE)) return cambodian(digits.slice(3).replace(/^0/, ''))
  return clean.startsWith('+') ? digits : ''
}

/** "012 345 678 (+85512345678)": what they wrote, and the number in the form a phone can call with one tap. */
export function reachForStaff(value: string): string {
  const number = internationalNumber(value)
  return number && value.replace(/\D/g, '') !== number ? `${value} (+${number})` : value
}

/** "@name", "name" or "t.me/name" -> "name", or '' for anything else. */
export function telegramName(value: string): string {
  return /^(?:(?:https?:\/\/)?(?:t|telegram)\.me\/|@)?([A-Za-z]\w{4,31})$/.exec(sanitizeReach(value))?.[1] ?? ''
}

/** Buttons that open a chat with the person, with `text` already typed. */
export function answerButtons(reach: string, text: string): StaffButton[] {
  const number = internationalNumber(reach)
  const name = telegramName(reach)
  const link = (address: string) => {
    const full = `${address}?text=${encodeURIComponent(text)}`
    return full.length <= LONGEST_LINK ? full : address
  }
  return [
    ...(number || name ? [{ text: 'Answer on Telegram', url: link(`https://t.me/${name || `+${number}`}`) }] : []),
    ...(number ? [{ text: 'Answer on WhatsApp', url: link(`https://wa.me/${number}`) }] : []),
  ]
}

/** The dojangs in the other languages. This runs on the server only, so all of them can stand here. */
const BRANCHES_IN: Record<Language, Record<string, Partial<DojangBranch>>> = { en: {}, km: khmer, zh: chinese, ko: korean }

const fillIn = (words: string, values: Record<string, string>) => words.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '')

/** The first answer to a free class booking. Without a day, a time and a dojang it asks for them. */
export function bookingAnswer(language: Language, name: string, choice: ClassChoice): string {
  const words = STAFF_REPLIES[language]
  const branch = dojangBranches.find((b) => b.id === choice.branch)
  if (!branch || !choice.day || !choice.time) return fillIn(words.bookingOpen, { name })
  const start = choice.time.split(/\s?[–-]\s?/)[0].replace(/^0/, '')
  return fillIn(words.booking, {
    name,
    when: `${words.days[choice.day]} ${start}`,
    branch: shortBranchName({ ...branch, ...BRANCHES_IN[language][branch.id] }),
    map: branch.googleMapsUrl,
  })
}

/** The first answer to any other message. */
export function messageAnswer(language: Language, name: string): string {
  return fillIn(STAFF_REPLIES[language].message, { name })
}
