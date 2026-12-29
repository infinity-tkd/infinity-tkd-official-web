/**
 * Chinese and Korean for the sentences whose English is written in the page itself (data/translations/phrases/).
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ABOUT_KM, BRAIN_KM } from '@/data/khmer/about'
import { ACADEMY_KM, AGES_KM, TIMETABLE_KM } from '@/data/khmer/academy'
import { ACHIEVEMENTS_KM, MEDALS_KM } from '@/data/khmer/achievements'
import { COLLABORATIONS_KM, PLACES_KM } from '@/data/khmer/collaborations'
import { PATHFINDER_KM } from '@/data/khmer/home'
import { LOCATIONS_KM } from '@/data/khmer/locations'
import { SITE_KM } from '@/data/khmer/site'
import { loadTranslations, phrasesIn } from '@/data/translations'
import { PHRASES_KO } from '@/data/translations/phrases/ko'
import { PHRASES_ZH } from '@/data/translations/phrases/zh'

/** The books of the pages that are read in all four languages. The Library, the blog and the two long forms stay in English. */
const BOOKS = [PATHFINDER_KM, SITE_KM, ACADEMY_KM, AGES_KM, TIMETABLE_KM, ABOUT_KM, BRAIN_KM, COLLABORATIONS_KM, PLACES_KM, LOCATIONS_KM, ACHIEVEMENTS_KM, MEDALS_KM]
const SENTENCES = new Set(BOOKS.flatMap((book) => Object.keys(book)))

const LANGUAGES = [
  { name: 'Chinese', phrases: PHRASES_ZH, letter: /\p{Script=Han}/u, stranger: /\p{Script=Hangul}/u },
  { name: 'Korean', phrases: PHRASES_KO, letter: /\p{Script=Hangul}/u, stranger: /\p{Script=Han}/u },
]

/** The figures in a sentence. 1,000 and 1000 are the same, and Chinese writes a Dan or a Taegeuk form with its own character. */
const figures = (text: string): string[] => [...(text.replaceAll(',', '').replaceAll('二段', '2段').replaceAll('三段', '3段').replaceAll('一章', '1章').match(/\d+/g) ?? [])]
/** A month is a word in English and a figure in Chinese and Korean. */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const withMonths = (english: string) => MONTHS.reduce((text, month, i) => text.replaceAll(new RegExp(`\\b${month} (?=\\d{4})`, 'g'), `${i + 1} `), english)

for (const { name, phrases, letter, stranger } of LANGUAGES) {
  describe(`${name} sentences`, () => {
    it('cover every sentence of these pages, and nothing that no page says any more', () => {
      assert.deepEqual([...SENTENCES].filter((english) => !Object.hasOwn(phrases, english)), [])
      assert.deepEqual(Object.keys(phrases).filter((english) => !SENTENCES.has(english)), [])
    })

    it('are written in that language', () => {
      const wrong = Object.entries(phrases).filter(([english, text]) => !letter.test(text) || (stranger.test(text) && !english.startsWith('Korean (')))
      assert.deepEqual(wrong, [])
    })

    it('keep every number, price and date of the English', () => {
      const wrong = Object.entries(phrases).filter(([english, text]) => {
        const kept = figures(text)
        return figures(withMonths(english)).some((figure) => !kept.includes(figure))
      })
      assert.deepEqual(wrong, [])
    })

    it('keep the names of the founders and no dash', () => {
      for (const [english, text] of Object.entries(phrases)) {
        if (english.includes('Keo Moni')) assert.match(text, /Keo Moni|케오 모니/)
        if (english.includes('Chon Sovan')) assert.match(text, /Chon Sovan|촌 소반/)
        assert.doesNotMatch(text, /[\u2013\u2014]/, text)
      }
    })
  })
}

describe('The sentences', () => {
  it('arrive together with the dictionary of the language, and only then', async () => {
    assert.deepEqual(phrasesIn('zh'), {})
    await loadTranslations('zh')
    assert.equal(phrasesIn('zh'), PHRASES_ZH)
    await loadTranslations('ko')
    assert.equal(phrasesIn('ko'), PHRASES_KO)
    assert.deepEqual(phrasesIn('en'), {})
  })
})