/**
 * The weekly timetable on /academy (content/schedule.json) and the class times on /locations (data/locations.ts)
 * describe the same classes. Run with: npm run test:unit
 *
 * They once disagreed (the timetable had Monday classes; Monday is the rest day), so this checks them against each
 * other: change a class time in both places, or this fails.
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { dojangBranches } from '@/data/locations'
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

  it('has no class on Monday, the rest day', () => {
    assert.ok(!weeklySchedule.some((slot) => slot.day === 'Monday'))
  })
})
