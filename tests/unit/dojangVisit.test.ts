/**
 * The notes on the two dojang pages (data/dojangVisit.ts) say things the timetable also says. These tests stop the two
 * from drifting apart when a class time changes, and keep unconfirmed facts out.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import ageDivisions from '../../content/ageDivisions.json' with { type: 'json' }
import { BRANCH_PAGES, type BranchPageId } from '@/data/branchPages'
import { DOJANG_VISIT, FIRST_CLASS_ARTICLE } from '@/data/dojangVisit'
import { KIDS_CLASS_TIMES, dojangBranches } from '@/data/locations'
import { membership } from '@/data/pricing'
import { fill } from '@/lib/membership'

const LANGUAGES = ['en', 'km', 'zh', 'ko'] as const
const branch = (id: BranchPageId) => {
  const found = dojangBranches.find((entry) => entry.id === id)
  assert.ok(found)
  return found
}

describe('the notes on the dojang pages', () => {
  it('exist for every dojang page, the same number in every language', async () => {
    for (const id of Object.keys(BRANCH_PAGES) as BranchPageId[]) {
      for (const language of LANGUAGES) {
        const copy = await DOJANG_VISIT.fetch(language)
        assert.equal(copy.notes[id].length, DOJANG_VISIT.en.notes[id].length, `${id} in ${language}`)
        assert.equal(copy.first.length, DOJANG_VISIT.en.first.length, language)
        assert.equal(copy.basics.length, DOJANG_VISIT.en.basics.length, language)
      }
    }
  })

  it('leave no {name} unfilled', async () => {
    const words = { classes: membership.classesPerWeek, phone: '012 220 124' }
    for (const language of LANGUAGES) {
      const copy = await DOJANG_VISIT.fetch(language)
      const all = [...copy.basics, ...[...copy.first, ...Object.values(copy.notes).flat()].flatMap((note) => [note.title, note.text])]
      for (const text of all) assert.doesNotMatch(fill(text, words), /[{}]/, text)
    }
  })

  it('agree with the timetable at Kouk Khleang', () => {
    const groups = branch('kouk-khleang-branch').scheduleGroups
    const days = groups.flatMap((group) => group.days ?? [])
    assert.deepEqual([...days].sort(), ['Friday', 'Saturday', 'Sunday', 'Thursday', 'Tuesday', 'Wednesday'], 'Monday is the rest day')
    for (const group of groups) assert.ok(group.slots.some((slot) => /^0[5-8]:\d\d PM/.test(slot)), `an evening class: ${group.label}`)
    const weekdays = groups.filter((group) => group.days?.includes('Tuesday') || group.days?.includes('Friday'))
    for (const group of weekdays) assert.equal(group.slots.filter((slot) => KIDS_CLASS_TIMES.includes(slot)).length, 2, `two classes for children: ${group.label}`)
    const weekend = groups.filter((group) => group.days?.includes('Sunday'))
    for (const group of weekend) assert.equal(group.slots.filter((slot) => KIDS_CLASS_TIMES.includes(slot)).length, 0, group.label)
  })

  it('agree with the timetable at the Olympic Stadium', () => {
    const groups = branch('olympic-branch').scheduleGroups
    assert.deepEqual(groups.map((group) => [group.days, group.slots.length]), [[['Saturday', 'Sunday'], 1]])
  })

  it('agree with the age groups: from age 4, 90 to 120 minutes', () => {
    const text = JSON.stringify(ageDivisions)
    assert.match(text, /90 – 120 Minutes/)
    assert.match(DOJANG_VISIT.en.basics.join(' '), /From age 4.*90 to 120 minutes/)
  })

  it('link to articles that exist', () => {
    for (const slug of [FIRST_CLASS_ARTICLE, 'what-to-bring-to-taekwondo']) assert.ok(existsSync(`content/blog/${slug}.md`), slug)
  })

  it('never call the Monday workshops a standing class', () => {
    const monday = DOJANG_VISIT.en.notes['kouk-khleang-branch'].find((note) => note.title === 'Mondays')
    assert.match(monday?.text ?? '', /rest day.*announce/)
  })
})
