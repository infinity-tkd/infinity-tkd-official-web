/**
 * Opening hours for the structured data, worked out from the class timetable in data/locations.ts, so the hours
 * Google reads can never disagree with the class times a visitor sees on the Locations page.
 */

import type { DayOfWeek, DojangBranch } from '@/data/locations'

const WEEK: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** '09:00 AM' -> '09:00', '01:30 PM' -> '13:30', '12:00 PM' -> '12:00' */
export function to24Hour(time: string): string {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*([AP]M)$/i)
  if (!match) throw new Error(`Unreadable class time "${time}" (expected the form "09:00 AM")`)
  const hours = (Number(match[1]) % 12) + (match[3].toUpperCase() === 'PM' ? 12 : 0)
  return `${String(hours).padStart(2, '0')}:${match[2]}`
}

/** '09:00 AM – 10:00 AM' -> ['09:00', '10:00'] */
export function slotTimes(slot: string): [string, string] {
  const parts = slot.split(/\s*[–—-]\s*/)
  if (parts.length !== 2) throw new Error(`Unreadable class slot "${slot}" (expected "09:00 AM – 10:00 AM")`)
  return [to24Hour(parts[0]), to24Hour(parts[1])]
}

export interface OpeningHoursSpecification {
  '@type': 'OpeningHoursSpecification'
  dayOfWeek: DayOfWeek[]
  opens: string
  closes: string
}

/**
 * One entry per distinct opening time: from the first class to the end of the last one, on the days of each
 * schedule group. Groups with the same times are merged (Tuesday & Wednesday + Thursday & Friday -> Tuesday-Friday).
 */
export function openingHoursFor(branch: Pick<DojangBranch, 'id' | 'scheduleGroups'>): OpeningHoursSpecification[] {
  const byTimes = new Map<string, { opens: string; closes: string; days: Set<DayOfWeek> }>()

  for (const group of branch.scheduleGroups) {
    if (!group.days?.length) throw new Error(`${branch.id}: schedule group "${group.label}" does not say which days it runs`)
    if (!group.slots.length) continue
    const times = group.slots.map(slotTimes)
    // 'HH:MM' strings compare correctly as text.
    const opens = times.map(([start]) => start).sort()[0]
    const closes = times.map(([, end]) => end).sort().at(-1) as string
    const key = `${opens}-${closes}`
    const entry = byTimes.get(key) ?? { opens, closes, days: new Set<DayOfWeek>() }
    group.days.forEach((day) => entry.days.add(day))
    byTimes.set(key, entry)
  }

  return [...byTimes.values()].map(({ opens, closes, days }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: WEEK.filter((day) => days.has(day)),
    opens,
    closes,
  }))
}
