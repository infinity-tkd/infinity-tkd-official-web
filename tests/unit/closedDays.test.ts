import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { closedDays, readClosedDays } from '@/data/closedDays'
import { dojangBranches } from '@/data/locations'
import { loadTranslations } from '@/data/translations'
import { CLOSED_WORDS, addDays, closedAhead, closedNext, closedSoon, dayInWords, todayInPhnomPenh, weekdayOf, type ClosedDay } from '@/lib/closedDays'
import { CLOSED_DAY_PLACES } from '@/lib/content/options'
import { fill } from '@/lib/membership'

const HQ = 'kouk-khleang-branch'
const OLYMPIC = 'olympic-branch'
const newYear: ClosedDay = { date: '2027-01-01', branch: HQ, reason: { en: 'New Year' } }

describe('closed days', () => {
  it('name dojangs that exist', () => {
    assert.deepEqual(CLOSED_DAY_PLACES.filter((place) => place !== 'all').sort(), dojangBranches.map((branch) => branch.id).sort())
    for (const day of closedDays) assert.match(day.date, /^\d{4}-\d{2}-\d{2}$/)
  })

  it('count in Phnom Penh time, seven hours ahead of London', () => {
    assert.equal(todayInPhnomPenh(new Date('2026-12-31T16:59:00Z')), '2026-12-31')
    assert.equal(todayInPhnomPenh(new Date('2026-12-31T17:00:00Z')), '2027-01-01')
    assert.equal(weekdayOf('2027-01-01'), 'Friday')
    assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  })

  it('disappear by themselves the day after, and show only at their own dojang', () => {
    assert.deepEqual(closedAhead([newYear], '2026-12-29'), [newYear])
    assert.deepEqual(closedAhead([newYear], '2027-01-01', HQ), [newYear])
    assert.deepEqual(closedAhead([newYear], '2027-01-02', HQ), [])
    assert.deepEqual(closedAhead([newYear], '2026-12-29', OLYMPIC), [])
    assert.deepEqual(closedAhead([{ ...newYear, branch: 'all' }], '2026-12-29', OLYMPIC).length, 1)
  })

  it('are said under the timetable from a month before, not a year of them', () => {
    const nextNewYearsEve = { ...newYear, date: '2027-12-31' }
    assert.deepEqual(closedSoon([newYear, nextNewYearsEve], '2026-12-29'), [newYear])
    assert.deepEqual(closedSoon([newYear], '2026-12-02'), [newYear])
    assert.deepEqual(closedSoon([newYear], '2026-12-01'), [])
    assert.deepEqual(closedSoon([newYear], '2027-01-02'), [])
  })

  it('tell somebody who picks Friday which Friday has a class', () => {
    assert.deepEqual(closedNext([newYear], 'Friday', HQ, '2026-12-29'), { day: newYear, next: '2027-01-08' })
    // Not sure about the dojang yet: Kouk Khleang is the only one that teaches on a Friday.
    assert.equal(closedNext([newYear], 'Friday', '', '2026-12-29')?.next, '2027-01-08')
    // Two Fridays closed in a row.
    assert.equal(closedNext([newYear, { ...newYear, date: '2027-01-08' }], 'Friday', HQ, '2026-12-29')?.next, '2027-01-15')
  })

  it('say nothing when there is a class', () => {
    assert.equal(closedNext([newYear], 'Thursday', HQ, '2026-12-29'), undefined)
    assert.equal(closedNext([newYear], 'Friday', HQ, '2027-01-02'), undefined)
    // One dojang closed on a Saturday, the other one open: somebody who takes either can still come.
    const saturday = { ...newYear, date: '2027-01-02' }
    assert.equal(closedNext([saturday], 'Saturday', '', '2026-12-29'), undefined)
    assert.equal(closedNext([saturday], 'Saturday', HQ, '2026-12-29')?.next, '2027-01-09')
    assert.equal(closedNext([{ ...saturday, branch: 'all' }], 'Saturday', '', '2026-12-29')?.next, '2027-01-09')
  })

  it('read naturally in every language', async () => {
    const words = async (language: keyof typeof CLOSED_WORDS) => dayInWords('2027-01-01', language, (await loadTranslations(language)).schedule.days)
    assert.equal(await words('en'), 'Friday 1 January')
    assert.equal(await words('km'), 'ថ្ងៃសុក្រ ទី ១ ខែមករា')
    assert.equal(await words('zh'), '1月1日周五')
    assert.equal(await words('ko'), '1월 1일 금요일')
    for (const { notice, form } of Object.values(CLOSED_WORDS)) {
      assert.doesNotMatch(fill(notice, { date: 'a', reason: 'b' }), /[{}]/)
      assert.doesNotMatch(fill(form, { date: 'a', reason: 'b', next: 'c' }), /[{}]/)
    }
  })

  it('stop the build when a date or a dojang is wrong', () => {
    const file = (day: object) => ({ days: [{ date: '2027-01-01', branch: 'all', reason: 'Holiday', ...day }] })
    assert.equal(readClosedDays(file({})).length, 1)
    assert.throws(() => readClosedDays(file({ date: '2027-02-30' })), /not a date/)
    assert.throws(() => readClosedDays(file({ branch: 'siem-reap' })))
    assert.throws(() => readClosedDays(file({ reason: '' })))
  })
})
