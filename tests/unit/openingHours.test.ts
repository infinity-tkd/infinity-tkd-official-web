/**
 * Opening hours in the structured data come from the class timetable. Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { closedDays } from '@/data/closedDays'
import { dojangBranches } from '@/data/locations'
import { closedAhead, todayInPhnomPenh } from '@/lib/closedDays'
import { openingHoursFor, slotTimes, to24Hour } from '@/lib/openingHours'
import { buildSiteJsonLd } from '@/lib/structuredData'

describe('reading class times', () => {
  it('turns 12-hour times into 24-hour times', () => {
    assert.equal(to24Hour('09:00 AM'), '09:00')
    assert.equal(to24Hour('01:30 PM'), '13:30')
    assert.equal(to24Hour('12:00 PM'), '12:00')
    assert.equal(to24Hour('12:15 AM'), '00:15')
    assert.equal(to24Hour('8:00 pm'), '20:00')
  })

  it('reads a slot written with an en dash or a hyphen', () => {
    assert.deepEqual(slotTimes('09:00 AM – 10:00 AM'), ['09:00', '10:00'])
    assert.deepEqual(slotTimes('06:00 PM - 08:00 PM'), ['18:00', '20:00'])
  })

  it('refuses a time it cannot read, so a typo fails the build instead of publishing wrong hours', () => {
    assert.throws(() => to24Hour('9am'))
    assert.throws(() => slotTimes('09:00 AM'))
  })
})

describe('opening hours of each branch', () => {
  it('opens at the first class and closes when the last one ends, merging days with the same times', () => {
    const hours = openingHoursFor({
      id: 'test',
      scheduleGroups: [
        { badge: '', label: 'Tue & Wed', slots: ['06:00 PM – 08:00 PM', '09:00 AM – 11:00 AM'], days: ['Wednesday', 'Tuesday'] },
        { badge: '', label: 'Thu & Fri', slots: ['09:00 AM – 08:00 PM'], days: ['Thursday', 'Friday'] },
        { badge: '', label: 'Weekend', slots: ['09:30 AM – 11:30 AM'], days: ['Saturday', 'Sunday'] },
      ],
    })
    assert.deepEqual(hours, [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '09:30', closes: '11:30' },
    ])
  })

  it('needs every schedule group to say which days it runs', () => {
    assert.throws(() => openingHoursFor({ id: 'test', scheduleGroups: [{ badge: '', label: 'Weekend', slots: ['09:00 AM – 10:00 AM'] }] }))
  })

  it('matches the class times shown on the Locations page for every branch', () => {
    const graph = buildSiteJsonLd()['@graph'] as { '@id': string; openingHoursSpecification?: unknown }[]
    for (const branch of dojangBranches) {
      const node = graph.find((entry) => entry['@id'].endsWith(`#${branch.id}`))
      assert.ok(node, `no structured data for ${branch.id}`)
      // The weekly hours first, then the closed days that are still to come, each from 00:00 to 00:00 as Google asks.
      const hours = node.openingHoursSpecification as { validFrom?: string; opens: string; closes: string }[]
      assert.deepEqual(hours.filter((entry) => !entry.validFrom), openingHoursFor(branch), branch.id)
      const closed = hours.filter((entry) => entry.validFrom)
      assert.deepEqual(closed.map((entry) => entry.validFrom), closedAhead(closedDays, todayInPhnomPenh(), branch.id).map((day) => day.date))
      for (const entry of closed) assert.deepEqual([entry.opens, entry.closes], ['00:00', '00:00'])
    }
  })

  it('gives the Olympic branch its weekend class hours (not the 09:00-18:00 it used to claim)', () => {
    const olympic = dojangBranches.find((branch) => branch.id === 'olympic-branch')
    assert.ok(olympic)
    assert.deepEqual(openingHoursFor(olympic), [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '09:00', closes: '11:00' },
    ])
  })
})
