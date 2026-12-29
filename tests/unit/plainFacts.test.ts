/**
 * Small facts that are worked out or typed in more than one place: how a class time reads, what one class costs, the ages
 * on the programme pages and the short names on the language button.
 */
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { studentAgeDivisions } from '@/data/ageDivisions'
import { PROGRAM_IDS, PROGRAMS } from '@/data/programs'
import { membership } from '@/data/pricing'
import { languages } from '@/data/translations'
import { readableTime } from '@/lib/classTime'
import { membershipPrices, pricePerClass } from '@/lib/membership'

describe('a class time', () => {
  it('is written the way people say it, without a zero in front', () => {
    assert.equal(readableTime('09:00 AM – 11:00 AM'), '9:00 AM – 11:00 AM')
    assert.equal(readableTime('07:00 AM - 08:30 AM (Kids class)'), '7:00 AM – 8:30 AM (Kids class)')
    assert.equal(readableTime('10:00 AM – 12:00 PM'), '10:00 AM – 12:00 PM')
  })
})

describe('the price of one class', () => {
  it('is the year of monthly payments shared over the classes of a year', () => {
    assert.equal(pricePerClass({ monthly: { now: 45, was: 50 }, classesPerWeek: 2 }), 5)
    assert.equal(pricePerClass({ monthly: { now: 50 }, classesPerWeek: 2 }), 6)
    assert.equal(pricePerClass({ monthly: { now: 45 }, classesPerWeek: 1 }), 10)
  })

  it('is never more than half a dollar away from the real figure', () => {
    const prices = membershipPrices(membership)
    const exact = (prices.monthly.now * 12) / (52 * prices.classesPerWeek)
    assert.ok(Math.abs(pricePerClass(prices) - exact) <= 0.5, String(exact))
  })
})

describe('the programme pages', () => {
  const agesOf = (id: string) => (studentAgeDivisions.find((group) => group.id === id)?.ageRange.match(/\d+/g) ?? []).map(Number)

  it('show age groups that exist in the content editor', () => {
    for (const id of PROGRAM_IDS) for (const group of PROGRAMS[id].divisionIds) assert.ok(agesOf(group).length > 0, `${id}: ${group}`)
  })

  it('name the same ages for teenagers as the age group does', () => {
    const [from, to] = agesOf('juniors')
    const { seo, course, hero } = PROGRAMS['teen-taekwondo']
    for (const text of [seo.description, course.description, hero.intro.en]) assert.match(text, new RegExp(`aged ${from} to ${to}\\b`))
  })
})

describe('the language button', () => {
  it('names each language in its own letters, never with a country code', () => {
    assert.deepEqual(
      languages.map(({ code, short }) => [code, short]),
      [['en', 'EN'], ['km', 'ខ្មែរ'], ['zh', '中文'], ['ko', '한국어']]
    )
  })
})
