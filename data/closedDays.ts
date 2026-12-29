/**
 * The days without classes, from content/closed-days.json, which the content editor (/keystatic) saves. For the server:
 * pages hand the days still to come to the parts that run in the browser (lib/closedDays.ts).
 */
import raw from '../content/closed-days.json' with { type: 'json' }
import { CLOSED_DAY_PLACES } from '@/lib/content/options'
import { file, translationsOf } from '@/lib/content/validate'
import type { ClosedDay } from '@/lib/closedDays'
import { isRealDate } from '@/lib/news'

export function readClosedDays(value: unknown, fileName = 'content/closed-days.json'): ClosedDay[] {
  return file(fileName, value)
    .get('days')
    .items()
    .map((item): ClosedDay => {
      const dateNode = item.get('date')
      const date = dateNode.text()
      if (!isRealDate(date)) dateNode.fail(`"${date}" is not a date like 2027-01-01`)
      const translations = translationsOf(item.get('translations'), { reason: 'text' }) as Partial<Record<'km' | 'zh' | 'ko', { reason?: string }>> | undefined
      const translated = Object.fromEntries(Object.entries(translations ?? {}).flatMap(([language, words]) => (words.reason ? [[language, words.reason]] : [])))
      return { date, branch: item.get('branch').oneOf(CLOSED_DAY_PLACES), reason: { en: item.get('reason').text(), ...translated } }
    })
    .sort((a, b) => a.date.localeCompare(b.date))
}

export const closedDays = readClosedDays(raw)
