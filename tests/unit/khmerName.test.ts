/**
 * The academy has one Khmer name, the one the owner writes. Run with: npm run test:unit
 *
 * The site used to spell it in two other ways, and many Khmer sentences used the English name.
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { siteSettings } from '@/config/siteSettings'
import { km } from '@/data/translations/km'
import { buildSiteJsonLd } from '@/lib/structuredData'

const NAME = 'អុីនហ្វីនីធី តេក្វាន់ដូ'
const OLD_SPELLINGS = /អ៊ីនហ្វីនីធី|អាំងហ្វីនីធី/
const KHMER_LETTER = /[\u1780-\u17B3]/

function texts(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  return value && typeof value === 'object' ? Object.values(value).flatMap(texts) : []
}

describe('the Khmer name', () => {
  it('is the one the owner writes, in the settings, the page title and the data for search engines', () => {
    assert.equal(siteSettings.brand.khmerName, NAME)
    assert.equal(`${km.hero.title1} ${km.hero.title2}`, NAME)
    assert.ok(JSON.stringify(buildSiteJsonLd()).includes(NAME))
  })

  it('replaces the English name in the Khmer translations', () => {
    const english = texts(km).filter((text) => KHMER_LETTER.test(text) && /\bInfinity\b/i.test(text))
    assert.deepEqual(english, [])
  })

  it('is never spelled another way', () => {
    const found: string[] = []
    for (const folder of ['app', 'components', 'config', 'content', 'data', 'lib']) {
      for (const file of readdirSync(folder, { recursive: true, encoding: 'utf8' })) {
        if (!/\.(tsx?|json|md)$/.test(file)) continue
        if (OLD_SPELLINGS.test(readFileSync(path.join(folder, file), 'utf8'))) found.push(`${folder}/${file}`)
      }
    }
    assert.deepEqual(found, [])
  })
})