import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { competitionRulesItems } from '@/data/library/rules/competitionRules'

/*
 * The library explains the World Taekwondo sparring rules in force since 1 November 2026.
 * These values changed during 2026, and the old ones are still all over the internet, so they
 * must not come back by a copy and paste.
 */
const RULES = 'data/library/rules'
const files = [
  ...readdirSync(RULES).filter((name) => name.endsWith('.ts')).map((name) => join(RULES, name)),
  'components/library/CompetitionRulesReader.tsx',
  'components/library/CompetitionRulesViewer.tsx',
]
const texts = files.map((file) => ({ file, text: readFileSync(file, 'utf8') }))

const OUTDATED: Array<[string, RegExp]> = [
  ['a turning kick to the head is worth 6 points, not 5', /\b5 Points( \(| — Valid)|后旋击头高达5分|회전 머리 5점/],
  ['a round ends at a gap of 15 points, not 12', /12-Point Gap|\(12점차|12分优势|ច្បាប់គម្លាត ១២/],
  ['any part of a foot over the line is a penalty', /both feet completely out|一只脚或双脚完全踏出|한 발 또는 양 발이/],
  ['the review jury answers within 30 seconds', /max 60 seconds/],
  ['two yellow cards do not disqualify by themselves', /Two yellow cards result/i],
  ['the organisers set the time of the weigh-in', /10:00\s?[–~-]\s?12:00|១០:០០–១២:០០/],
  ['the maker is called KPNP', /KP&(amp;)?P/],
  ['the officials are in Article 20', /Articles 14–16|មាត្រា ១៤–១៦|第14–16条|제14조–제16조/],
  ['the rulebook has no rule for the humidity of the hall', /humidityTitle|40% to 60%/],
  ['the overview does not show the date of an older edition', /In Force as of (January|June) 1, 2026/],
]

for (const [rule, pattern] of OUTDATED) {
  test(`library: ${rule}`, () => {
    const found = texts.filter(({ text }) => pattern.test(text)).map(({ file }) => file)
    assert.deepEqual(found, [])
  })
}

test('library: the 15 point gap and the technical card are explained in all four languages', () => {
  const text = readFileSync(join(RULES, 'competitionRulesTranslations.ts'), 'utf8')
  assert.equal(text.match(/^\s+pointGapDesc:.*(15|១៥).*$/gm)?.length, 4)
  assert.equal(text.match(/^\s+ivrDesc:.*(2026|២០២៦).*$/gm)?.length, 4)
})

test('the lessons about sparring do not invite people to a sparring class, which we do not have', () => {
  for (const lesson of competitionRulesItems) assert.equal(lesson.aboutSparring ?? false, lesson.slug.includes('kyorugi'), lesson.slug)
})
