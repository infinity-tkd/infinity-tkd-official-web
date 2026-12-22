/**
 * Facts the owner confirmed on 2026-12-22, and the promises that came with them. Each one used to be written in several
 * places that disagreed. Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { siteSettings } from '@/config/siteSettings'
import { classFormats, studentAgeDivisions } from '@/data/ageDivisions'
import { collaborationsData } from '@/data/collaborations'
import { historyItems } from '@/data/library/history/history'
import { dojangBranches } from '@/data/locations'
import { membership } from '@/data/pricing'
import { en } from '@/data/translations/en'
import { km } from '@/data/translations/km'
import { ko } from '@/data/translations/ko'
import { zh } from '@/data/translations/zh'
import { answerOf } from '@/lib/answers'
import { SHARE_IMAGE } from '@/lib/seo'

const files = (...folders: string[]) =>
  execFileSync('git', ['ls-files', '--', ...folders], { encoding: 'utf8' })
    .split('\n')
    .filter((file) => /\.(tsx?|json|md|mjs)$/.test(file))

describe('the youngest age is 4', () => {
  it('in the age groups and the class types', () => {
    const lowest = Math.min(...studentAgeDivisions.map((group) => Number(group.ageRange.match(/\d+/)?.[0])))
    assert.equal(lowest, 4)
    const kids = classFormats.find((format) => /Ages \d/.test(format.badge))
    assert.match(kids?.badge ?? '', /^Ages 4/)
    assert.match(kids?.description ?? '', /from 4 to 11/)
  })

  it('in the answer to "What age can a child start Taekwondo?"', () => {
    assert.match(answerOf('start-age')?.en ?? '', /from age 4\./)
    assert.match(answerOf('start-age')?.km ?? '', /អាយុ ៤ ឆ្នាំឡើងទៅ/)
  })
})

describe('a class is 90 to 120 minutes', () => {
  it('for every age group', () => {
    for (const group of studentAgeDivisions) assert.equal(group.classDuration, '90 – 120 Minutes', group.id)
  })
})

describe('"pick your two days"', () => {
  const headquarters = dojangBranches.find((branch) => branch.isHeadquarters)

  it('matches the timetable: every group of classes runs on as many days as the membership includes', () => {
    for (const group of headquarters?.scheduleGroups ?? []) assert.equal(group.days?.length, membership.classesPerWeek, group.label)
  })

  it('finds the other branch on the same pair of days', () => {
    const pairs = new Set(headquarters?.scheduleGroups.map((group) => group.days?.join()))
    for (const branch of dojangBranches) for (const group of branch.scheduleGroups) assert.ok(pairs.has(group.days?.join()), `${branch.name}: ${group.label}`)
  })
})

describe('one name and one slogan', () => {
  it('the slogan is the same in the settings, the English texts and the share picture', () => {
    assert.equal(en.common.slogan, siteSettings.brand.slogan)
    assert.ok(SHARE_IMAGE.alt.includes(siteSettings.brand.slogan))
  })

  it('every language has the slogan in its own words', () => {
    const slogans = [en, km, zh, ko].map((language) => language.common.slogan)
    assert.equal(new Set(slogans).size, 4)
  })

  it('no page says "Infinity TKD" (only search data may, as another name people type)', () => {
    // BrandMark.tsx names a file of the brand kit in a comment.
    const allowed = new Set(['lib/seo.ts', 'lib/structuredData.ts', 'lib/keystatic/BrandMark.tsx'])
    const found = files('app', 'components', 'config', 'content', 'data', 'lib').filter((file) => !allowed.has(file) && readFileSync(file, 'utf8').includes('Infinity TKD'))
    assert.deepEqual(found, [])
  })

  it('the media partner is Gravzero Studio, a professional media team', () => {
    const partner = collaborationsData.find((entry) => entry.id === 'collab-gravzero')
    assert.equal(partner?.name, 'Gravzero Studio')
    assert.match(partner?.summary ?? '', /professional media team/)
  })
})

describe('Chon Sovan is a 3rd Dan black belt', () => {
  it('on the facts page, in all four languages', () => {
    const facts = readFileSync('components/about/FactsClient.tsx', 'utf8')
    const lines = [...facts.matchAll(/^\s*chon: '(.+)',$/gm)].map((match) => match[1])
    assert.equal(lines.length, 4)
    for (const [index, rank] of ['3rd Dan', '៣ ដាន់', '黑带三段', '검은띠 3단'].entries()) assert.ok(lines[index].includes(rank), lines[index])
  })

  it('and nowhere with another rank', () => {
    const wrong = /Sovan[^.\n]{0,40}\b(?:1st|2nd|4th|5th|6th) Dan/
    const found = files('app', 'components', 'config', 'content', 'data', 'lib').filter((file) => wrong.test(readFileSync(file, 'utf8')))
    assert.deepEqual(found, [])
  })
})

describe('nothing on the site is signed by someone who does not exist', () => {
  it('every history lesson names the team that keeps it', () => {
    for (const lesson of historyItems) assert.equal(lesson.author ?? 'Infinity Taekwondo Coaching Team', 'Infinity Taekwondo Coaching Team', lesson.id)
  })

  it('no made-up department is named anywhere', () => {
    const invented = /Infinity (?:\w+ )*(?:Directorate|Archives?|Research Department|Master Council|International Bureau|Historian)\b/
    const found = files('app', 'components', 'content', 'data', 'lib').filter((file) => invented.test(readFileSync(file, 'utf8')))
    assert.deepEqual(found, [])
  })
})
