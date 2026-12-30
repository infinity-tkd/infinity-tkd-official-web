/**
 * Prices (content/pricing.json, data/pricing.ts, lib/membership.ts): the sums are right, the regular prices are crossed
 * out only while the offer runs, and no price is typed anywhere but in that one file.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { membership, pricingFaqs, type Membership } from '@/data/pricing'
import { en } from '@/data/translations/en'
import { km } from '@/data/translations/km'
import { ko } from '@/data/translations/ko'
import { zh } from '@/data/translations/zh'
import { costAnswer } from '@/lib/answers'
import { dollars, fill, membershipPrices } from '@/lib/membership'
import { buildMembershipJsonLd } from '@/lib/structuredData'

const translations = { en, km, zh, ko }

const SAMPLE: Membership = {
  offerOpen: true,
  registration: { regular: 99, offer: 79 },
  monthly: { regular: 50, offer: 45 },
  classesPerWeek: 2,
  prepay: [
    { paidMonths: 6, freeMonths: 1 },
    { paidMonths: 12, freeMonths: 3 },
  ],
}

describe('the prices to show', () => {
  it('are the new student prices with the regular ones crossed out while the offer runs', () => {
    const prices = membershipPrices(SAMPLE)
    assert.deepEqual(prices.registration, { now: 79, was: 99 })
    assert.deepEqual(prices.monthly, { now: 45, was: 50 })
  })

  it('are the regular prices, with nothing crossed out, when it does not', () => {
    const prices = membershipPrices({ ...SAMPLE, offerOpen: false })
    assert.deepEqual(prices.registration, { now: 99 })
    assert.deepEqual(prices.monthly, { now: 50 })
    assert.equal(prices.prepay[0].total, 300, 'the pay-ahead totals follow the regular price')
  })

  it('add the free months to the paid ones: 7 months for 6, 15 months for 12', () => {
    const [half, year] = membershipPrices(SAMPLE).prepay
    assert.deepEqual([half.totalMonths, half.total, half.saved, dollars(half.perMonth)], [7, 270, 45, '$38.57'])
    assert.deepEqual([year.totalMonths, year.total, year.saved, dollars(year.perMonth)], [15, 540, 135, '$36'])
  })

  it('are cheaper than the regular ones in the saved file too', () => {
    assert.ok(membership.registration.offer < membership.registration.regular)
    assert.ok(membership.monthly.offer < membership.monthly.regular)
  })
})

describe('the words around the prices', () => {
  const values = { registration: '$79', monthly: '$45', classes: 2, paid: 6, free: 1, months: 7, each: '$38.57', saved: '$45', day: '$1.50' }

  it('fill every {name} they use, in every language', () => {
    for (const [language, t] of Object.entries(translations)) {
      for (const [key, text] of Object.entries(t.pricing)) {
        if (typeof text !== 'string') continue
        assert.doesNotMatch(fill(text, values), /[{}]/, `${language}.pricing.${key}`)
      }
    }
  })

  it('use the same {names} in every language, so no translation loses a price', () => {
    const names = (text: string) => [...new Set(text.match(/\{\w+\}/g) ?? [])].sort().join(' ')
    const english = translations.en.pricing as unknown as Record<string, unknown>
    for (const [language, t] of Object.entries(translations)) {
      for (const [key, text] of Object.entries(t.pricing)) {
        if (typeof text === 'string') assert.equal(names(text), names(english[key] as string), `${language}.pricing.${key}`)
      }
    }
  })

  it('answer every question in all four languages', () => {
    for (const faq of pricingFaqs) {
      for (const language of ['km', 'zh', 'ko'] as const) {
        assert.ok(faq.translations?.[language]?.q && faq.translations[language]?.a, `${faq.q} (${language})`)
      }
    }
  })

  it('call the training plan smart, not AI: the student portal picks with fixed rules', () => {
    for (const [language, t] of Object.entries(translations)) {
      assert.doesNotMatch(JSON.stringify(t.pricing), /\bAI\b|artificial intelligence|人工智能|인공지능|បញ្ញាសិប្បនិម្មិត/i, language)
    }
  })
})

describe('content/pricing.json', () => {
  it('is the only place a membership price is typed', () => {
    const files = (folder: string): string[] =>
      readdirSync(folder).flatMap((name) => {
        const full = path.join(folder, name)
        return statSync(full).isDirectory() ? files(full) : /\.(tsx?|json|md)$/.test(name) ? [full] : []
      })
    // The words drawn into the picture for shared links: a page drops its picture once the price in it is not the
    // price in the editor (lib/sharePictures.ts, tests/unit/sharePictures.test.ts).
    const DRAWN = path.join('data', 'sharePictures.json')
    // The article about what a year costs is a sum with a date on it. tests/unit/articles.test.ts compares it with content/pricing.json.
    const YEAR = ['blog', 'blog-km'].map((folder) => path.join('content', folder, 'taekwondo-cost-one-year.md'))
    // The current prices and the ones before December 2026. A code comment is not shown to anyone, and $45^\circ$ is an
    // angle in a lesson.
    const price = /\$\s?(?:45|50|52|65|68|72|79|85|90|96|99|120|270|540)\b(?!,\d|\.\d|\^)/
    const found = ['app', 'components', 'config', 'content', 'data', 'lib'].flatMap(files).filter((file) => file !== DRAWN && !YEAR.includes(file)).flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, index) => (price.test(line) && !/^\s*(\/\/|\/?\*)/.test(line) ? [`${file}:${index + 1} ${line.trim().slice(0, 90)}`] : []))
    )
    assert.deepEqual(found, [])
  })

  it('has no old plan, family or annual discount left in anything a visitor reads', () => {
    const text = JSON.stringify([translations, pricingFaqs, JSON.parse(readFileSync('content/ageDivisions.json', 'utf8'))])
    assert.doesNotMatch(text, /Pro Athlete Membership|Save 20%|Unlimited Membership|family discount|sibling/i)
  })
})

describe('the classes a week', () => {
  it('come from the price file, in every language, in the price answer and in the search data', () => {
    const prices = membershipPrices({ ...SAMPLE, classesPerWeek: 3 })
    for (const [language, t] of Object.entries(translations)) {
      assert.match(fill(t.pricing.classesAWeek, { classes: prices.classesPerWeek }), /3/, language)
    }
    const answer = costAnswer(prices)
    assert.match(answer.en, /3 classes a week/)
    assert.match(answer.km ?? '', /3 ដងក្នុងមួយសប្តាហ៍/)
    assert.match(JSON.stringify(buildMembershipJsonLd(prices)), /3 classes a week/)
  })

  it('are not typed into a question, where they would stay the same when the number changes', () => {
    for (const faq of pricingFaqs) assert.doesNotMatch(faq.a, /\b(\d+|two|three|four) (classes|times) (a|per) week/i, faq.q)
  })
})

describe('the search data', () => {
  it('lists the same prices the page shows', () => {
    const data = buildMembershipJsonLd(membershipPrices(SAMPLE))
    assert.deepEqual(data.offers.map((offer) => offer.price), [79, 45, 270, 540])
    assert.ok(data.offers.every((offer) => offer.priceCurrency === 'USD'))
    assert.match(JSON.stringify(data), /white Taekwondo uniform/)
  })

  it('does not promise what the offer includes once it is over', () => {
    const data = buildMembershipJsonLd(membershipPrices({ ...SAMPLE, offerOpen: false }))
    assert.deepEqual(data.offers.map((offer) => offer.price), [99, 50, 300, 600])
    assert.doesNotMatch(JSON.stringify(data), /uniform|first month of/)
  })
})
