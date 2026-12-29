/**
 * Days without classes: a public holiday, a competition. content/closed-days.json has them (the editor's "Closed days"
 * screen), data/closedDays.ts reads that file. From here the dojang pages say it under the timetable, the booking form
 * says it when somebody picks that day, and Google reads it with the opening hours. A day that is over disappears by
 * itself, so nobody has to tidy up.
 *
 * Small and without the file, because it runs in the visitor's browser too.
 */
import { EN_MONTHS, KM_MONTHS, khmerDigits } from '@/components/seo/localized'
import { dojangBranches, type DayOfWeek } from '@/data/locations'
import type { Language } from '@/data/translations'
import { classDays } from '@/lib/freeClass'

export interface ClosedDay {
  /** YYYY-MM-DD, the date in Phnom Penh. */
  date: string
  /** A dojang's id, or 'all'. */
  branch: string
  /** "New Year's Day". English is always there. */
  reason: { en: string } & Partial<Record<Language, string>>
}

const WEEKDAYS: readonly DayOfWeek[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Today in Phnom Penh, wherever the visitor or the server is. */
export function todayInPhnomPenh(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
}

const noon = (date: string) => new Date(`${date}T12:00:00Z`)

export const weekdayOf = (date: string): DayOfWeek => WEEKDAYS[noon(date).getUTCDay()]

export function addDays(date: string, days: number): string {
  const result = noon(date)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

/** The closed days still to come (today included), for one dojang or, with an empty id, for any. */
export function closedAhead(days: ClosedDay[], today: string, branchId = ''): ClosedDay[] {
  return days.filter((day) => day.date >= today && (!branchId || day.branch === 'all' || day.branch === branchId))
}

/** How long before a closed day the dojang page starts to say it. */
const NOTICE_DAYS = 30

/**
 * The closed days of the coming month, for the notice under the timetable. A whole year of holidays would be a long list
 * there, and the notice names no year.
 */
export function closedSoon(days: ClosedDay[], today: string): ClosedDay[] {
  const last = addDays(today, NOTICE_DAYS)
  return closedAhead(days, today).filter((day) => day.date <= last)
}

/**
 * Somebody picks "Friday": is the coming Friday a closed day? Then which one, and the first Friday with a class after it.
 * With no dojang chosen it counts only when every dojang that teaches on that weekday is closed.
 */
export function closedNext(days: ClosedDay[], weekday: string, branchId: string, today: string): { day: ClosedDay; next: string } | undefined {
  const teaching = dojangBranches
    .map((branch) => branch.id)
    .filter((id) => (!branchId || id === branchId) && classDays(id).some((name) => name === weekday))
  if (teaching.length === 0) return undefined

  const closedOn = (date: string) => {
    const that = days.filter((day) => day.date === date)
    return teaching.every((id) => that.some((day) => day.branch === 'all' || day.branch === id)) ? that[0] : undefined
  }

  let date = today
  while (weekdayOf(date) !== weekday) date = addDays(date, 1)
  const day = closedOn(date)
  if (!day) return undefined
  let next = addDays(date, 7)
  while (closedOn(next)) next = addDays(next, 7)
  return { day, next }
}

/** "Friday 1 January", in the visitor's language. `names` are the weekdays of that language (t.schedule.days). */
export function dayInWords(date: string, language: Language, names: Record<DayOfWeek, string>): string {
  const [, month, day] = date.split('-').map(Number)
  const name = names[weekdayOf(date)]
  if (language === 'km') return `ថ្ងៃ${name} ទី ${khmerDigits(day)} ខែ${KM_MONTHS[month - 1]}`
  if (language === 'zh') return `${month}月${day}日${name}`
  if (language === 'ko') return `${month}월 ${day}일 ${name}`
  return `${name} ${day} ${EN_MONTHS[month - 1]}`
}

/** {date}, {reason} and {next} are filled in. The Khmer, Chinese and Korean are written for review. */
export const CLOSED_WORDS: Record<Language, { notice: string; form: string }> = {
  en: { notice: 'Closed on {date}: {reason}', form: 'No class on {date} ({reason}). The first one after that is on {next}.' },
  km: { notice: 'បិទនៅ{date}៖ {reason}', form: 'គ្មានថ្នាក់នៅ{date}ទេ ({reason})។ ថ្នាក់បន្ទាប់គឺនៅ{next}។' },
  zh: { notice: '{date}休息：{reason}', form: '{date}没有课（{reason}）。之后的第一堂课在{next}。' },
  ko: { notice: '{date} 휴관: {reason}', form: '{date}에는 수업이 없습니다({reason}). 그다음 수업은 {next}입니다.' },
}
