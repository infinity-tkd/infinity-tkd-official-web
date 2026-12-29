import type { Language } from '@/data/translations'
import type { Localized } from '@/data/searchQuestions'

/**
 * The text in the visitor's language: Khmer where it exists, English otherwise (the same fallback every other page
 * of the site uses). `lang` is the language the text is actually written in, so a page can mark an English
 * passage inside a Chinese or Khmer page for screen readers.
 */
export function pick(value: Localized, language: Language): { text: string; lang: 'en' | 'km' } {
  if (language === 'km' && value.km) return { text: value.km, lang: 'km' }
  return { text: value.en, lang: 'en' }
}

/** The `lang` attribute for a passage written in `lang`, or nothing when it already matches the page. */
export function langAttribute(lang: 'en' | 'km', language: Language): 'en' | 'km' | undefined {
  return lang === language ? undefined : lang
}

export const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const KM_MONTHS = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ']
const KM_DIGITS = '០១២៣៤៥៦៧៨៩'

/** 12 as "១២". */
export const khmerDigits = (value: number) => String(value).replace(/\d/g, (digit) => KM_DIGITS[Number(digit)])

/** "2026-12-10" as "10 December 2026" or "ថ្ងៃទី ១០ ខែធ្នូ ឆ្នាំ ២០២៦". Plain tables, so the server and the browser always agree. */
export function formatDay(iso: string, lang: 'en' | 'km'): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  if (lang === 'km') return `ថ្ងៃទី ${khmerDigits(day)} ខែ${KM_MONTHS[month - 1]} ឆ្នាំ ${khmerDigits(year)}`
  return `${day} ${EN_MONTHS[month - 1]} ${year}`
}
