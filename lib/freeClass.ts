/**
 * Booking a free class (/free-class): what the form offers, what a link can choose beforehand, and what the academy
 * receives. The days and times come from data/locations.ts, so the form cannot offer a class that does not exist, and
 * app/api/contact checks a request against the same timetable. The words visitors read are in data/freeClassCopy.ts.
 */
import { KIDS_CLASS_TIMES, dojangBranches, type DayOfWeek, type DojangBranch } from '@/data/locations'

export const FREE_CLASS_PATH = '/free-class'

/** What the form sends as the message when the visitor wrote no note. */
export const NO_NOTE = 'I would like to book a free class.'

/** Who the class is for. `value` is what the academy reads; it is always English. */
export const STUDENT_AGES = [
  { id: '4-6', value: 'Child, 4 to 6' },
  { id: '7-11', value: 'Child, 7 to 11' },
  { id: '12-17', value: 'Teenager, 12 to 17' },
  { id: '18-plus', value: 'Adult, 18 or older' },
] as const
export type StudentAgeId = (typeof STUDENT_AGES)[number]['id']

const WEEK: readonly DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** What the academy reads when the visitor left the choice of dojang to us. The contact form says the same. */
export const EITHER_BRANCH = 'Either branch'

/** The dojang as the academy reads it: "Kouk Khleang Branch (HQ)". */
export function branchForStaff(branchId: string): string {
  const branch = dojangBranches.find((b) => b.id === branchId)
  if (!branch) return EITHER_BRANCH
  return branch.isHeadquarters ? `${branch.name} (HQ)` : branch.name
}

const branchesFor = (branchId: string) => dojangBranches.filter((branch) => !branchId || branch.id === branchId)

/** The days with classes at a dojang, or at any of them when `branchId` is empty. Monday first. */
export function classDays(branchId = ''): DayOfWeek[] {
  const days = new Set(branchesFor(branchId).flatMap((branch) => branch.scheduleGroups.flatMap((group) => group.days ?? [])))
  return WEEK.filter((day) => days.has(day))
}

/** "03:30 PM – 05:00 PM" or "3:30 PM - 5:00 PM" -> "15:30": short enough for a link, and it sorts by time. */
export function startOfClass(slot: string): string {
  const match = /^(\d{1,2}):(\d{2})\s?(AM|PM)/i.exec(slot)
  if (!match) return ''
  const hour = (Number(match[1]) % 12) + (match[3].toUpperCase() === 'PM' ? 12 : 0)
  return `${String(hour).padStart(2, '0')}:${match[2]}`
}

/** The class times on a day, in time order. An adult is not offered the classes that are for children only. */
export function classSlots(branchId: string, day: string, age = ''): string[] {
  const slots = branchesFor(branchId).flatMap((branch) =>
    branch.scheduleGroups.filter((group) => group.days?.some((d) => d === day)).flatMap((group) => group.slots)
  )
  return [...new Set(slots)]
    .filter((slot) => age !== '18-plus' || !KIDS_CLASS_TIMES.includes(slot))
    .sort((a, b) => startOfClass(a).localeCompare(startOfClass(b)))
}

export interface ClassChoice {
  age: string
  branch: string
  day: string
  time: string
}

/**
 * Keeps only the choices that go together: a day that dojang has no classes on, or a time that day does not have,
 * becomes "not chosen". Used by the form, by links to it, and by the server for what it is sent.
 */
export function validChoice({ age, branch, day, time }: ClassChoice): ClassChoice {
  const goodAge = STUDENT_AGES.some((option) => option.id === age) ? age : ''
  const goodBranch = dojangBranches.some((b) => b.id === branch) ? branch : ''
  const goodDay = classDays(goodBranch).some((d) => d === day) ? day : ''
  const goodTime = goodDay && classSlots(goodBranch, goodDay, goodAge).includes(time) ? time : ''
  return { age: goodAge, branch: goodBranch, day: goodDay, time: goodTime }
}

/** What the academy reads about when: "Saturday, 09:00 AM – 11:00 AM". */
export function whenForStaff({ day, time }: Pick<ClassChoice, 'day' | 'time'>): string {
  if (!day) return 'Any day, please suggest a time'
  return time ? `${day}, ${time}` : `${day}, please suggest a time`
}

/** A link to the form with choices already made, for example from one class in the timetable. */
export function freeClassHref({ age, branch, day, start }: { age?: StudentAgeId; branch?: string; day?: string; start?: string } = {}): string {
  const query = new URLSearchParams()
  if (age) query.set('age', age)
  if (branch) query.set('branch', branch.replace(/-branch$/, ''))
  if (day) query.set('day', day.toLowerCase())
  if (start) query.set('time', start)
  const text = query.toString().replaceAll('%3A', ':')
  return text ? `${FREE_CLASS_PATH}?${text}` : FREE_CLASS_PATH
}

/** The choices a link asks for. Anything it cannot place is left for the visitor. */
export function choiceFromLink(params: URLSearchParams): ClassChoice {
  const asked = (name: string) => (params.get(name) ?? '').trim().toLowerCase()
  const branch = asked('branch')
  const branchId = branch ? (dojangBranches.find((b) => b.id.startsWith(branch) || b.name.toLowerCase().startsWith(branch))?.id ?? '') : ''
  const day = WEEK.find((d) => d.toLowerCase() === asked('day')) ?? ''
  const age = asked('age')
  const time = classSlots(branchId, day, age).find((slot) => startOfClass(slot) === asked('time')) ?? ''
  return validChoice({ age, branch: branchId, day, time })
}

/**
 * A dojang's timetable with the days that share the same times put together: Tuesday to Friday, then the weekend. For
 * adults (`age` '18-plus') without the classes that are for children only.
 */
export function classTimesByDays(branchId: string, age = ''): TimesByDays[] {
  return putDaysTogether(branchId, (day) => classSlots(branchId, day, age))
}

export interface TimesByDays {
  days: DayOfWeek[]
  slots: string[]
}

/** Days in a row with the same times become one group; days without any are left out. */
function putDaysTogether(branchId: string, slotsOn: (day: DayOfWeek) => string[]): TimesByDays[] {
  const groups: TimesByDays[] = []
  for (const day of classDays(branchId)) {
    const slots = slotsOn(day)
    if (slots.length === 0) continue
    const last = groups.at(-1)
    if (last && last.slots.join() === slots.join()) last.days.push(day)
    else groups.push({ days: [day], slots })
  }
  return groups
}

/** The same timetable for a parent: the classes that are for children only, then the ones all ages share. */
export function classTimesForChildren(branchId: string): { kidsOnly: TimesByDays[]; allAges: TimesByDays[] } {
  const forChildren = (slot: string) => KIDS_CLASS_TIMES.includes(slot)
  return {
    kidsOnly: putDaysTogether(branchId, (day) => classSlots(branchId, day).filter(forChildren)),
    allAges: putDaysTogether(branchId, (day) => classSlots(branchId, day).filter((slot) => !forChildren(slot))),
  }
}

/** Three days or more in a row read "Tuesday to Friday"; one or two are named. `to` and `and` are in the visitor's language. */
export function nameDays(days: readonly DayOfWeek[], names: Record<DayOfWeek, string>, words: { to: string; and: string }): string {
  if (days.length === 0) return ''
  const first = names[days[0]]
  const last = names[days[days.length - 1]]
  if (days.length === 1) return first
  if (days.length === 2) return `${first}${words.and}${last}`
  const inARow = WEEK.indexOf(days[days.length - 1]) - WEEK.indexOf(days[0]) === days.length - 1
  return inARow ? `${first}${words.to}${last}` : days.map((day) => names[day]).join(', ')
}

/** "Kouk Khleang Branch" for a visitor: the translated name without the English in brackets after it. */
export const shortBranchName = (branch: Pick<DojangBranch, 'name'>) => branch.name.split(' (')[0]
