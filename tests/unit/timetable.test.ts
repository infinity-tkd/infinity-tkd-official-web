/**
 * The weekly timetable on /academy (content/schedule.json) and the class times on /locations (data/locations.ts)
 * describe the same classes. Run with: npm run test:unit
 *
 * They once disagreed (the timetable had Monday classes; Monday is the rest day), so this checks them against each
 * other: change a class time in both places, or this fails.
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { BRANCH_WORDS, dojangBranches, KIDS_CLASS_TIMES } from '@/data/locations'
import { weeklySchedule } from '@/data/schedule'
import { slotTimes } from '@/lib/openingHours'

/** "Saturday 09:00-10:00 @ Olympic Branch" */
const key = (day: string, time: string, branch: string) => `${day} ${slotTimes(time).join('-')} @ ${branch}`

describe('weekly timetable (/academy)', () => {
  const fromBranches = dojangBranches
    .flatMap((branch) =>
      branch.scheduleGroups.flatMap((group) =>
        (group.days ?? []).flatMap((day) => group.slots.map((time) => key(day, time, branch.name)))
      )
    )
    .sort()
  const fromTimetable = weeklySchedule.map((slot) => key(slot.day, slot.time, slot.room)).sort()

  it('lists exactly the classes the Locations page shows, at each branch', () => {
    assert.deepEqual(fromTimetable, fromBranches)
  })

  it('has the Kouk Khleang times the registration form offers (the owner confirmed them on 2026-12-22)', () => {
    const at = (day: string) =>
      weeklySchedule.filter((slot) => slot.day === day && slot.room === 'Kouk Khleang Branch').map((slot) => slotTimes(slot.time).join('-'))
    for (const day of ['Tuesday', 'Wednesday', 'Thursday', 'Friday'])
      assert.deepEqual(at(day), ['07:00-08:30', '09:00-11:00', '13:00-15:00', '15:30-17:00', '18:00-20:00'], day)
    for (const day of ['Saturday', 'Sunday'])
      assert.deepEqual(at(day), ['07:00-09:00', '09:30-11:30', '13:00-15:00', '15:30-17:30', '18:00-20:00'], day)
  })

  it('calls the same classes "kids" as the Locations page, in every language', async () => {
    const kidsTimes = KIDS_CLASS_TIMES.map((time) => slotTimes(time).join('-'))
    for (const slot of weeklySchedule)
      assert.equal(slot.program === 'Kids Taekwondo Class', kidsTimes.includes(slotTimes(slot.time).join('-')), `${slot.day} ${slot.time}`)
    for (const language of ['km', 'zh', 'ko'] as const) {
      const words = await BRANCH_WORDS.fetch(language)
      for (const branch of dojangBranches)
        assert.deepEqual(words[branch.id].scheduleGroups?.map((group) => group.slots), branch.scheduleGroups.map((group) => group.slots), `${branch.id} ${language}`)
    }
  })

  it('has no class on Monday, the rest day', () => {
    assert.ok(!weeklySchedule.some((slot) => slot.day === 'Monday'))
  })
})
