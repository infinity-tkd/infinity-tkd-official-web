/**
 * The pictures chat apps and Facebook show for a shared link (data/sharePictures.json, drawn by `npm run og-image`).
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { PROGRAM_IDS, programPath } from '@/data/programs'
import { BRANCH_PAGES } from '@/data/branchPages'
import { membership } from '@/data/pricing'
import { ALL_PHOTOS } from '@/data/articlePhotos'
import { hasKhmerPage } from '@/lib/khmerAddress'
import { membershipPrices } from '@/lib/membership'
import { SHARE_IMAGE, pageMetadata } from '@/lib/seo'
import { SHARE_PICTURES, sharePictureOf } from '@/lib/sharePictures'

/** Width and height of a JPEG, from its own header. */
function sizeOf(file: string) {
  const bytes = readFileSync(file)
  for (let at = 2; at < bytes.length; at += 2 + bytes.readUInt16BE(at + 2)) {
    if (bytes[at] === 0xff && bytes[at + 1] >= 0xc0 && bytes[at + 1] <= 0xc2) return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)]
  }
  return []
}

describe('pictures for shared links', () => {
  it('exist for the prices, the free class, every program and both dojangs', () => {
    const wanted = ['/pricing', '/free-class', ...PROGRAM_IDS.map(programPath), ...Object.values(BRANCH_PAGES)]
    assert.deepEqual(Object.keys(SHARE_PICTURES).sort(), wanted.sort())
    for (const path of wanted) assert.ok(hasKhmerPage(path), `${path} has a Khmer page, which shows the same picture`)
  })

  it('are 1200 x 630, small enough for chat apps and drawn from a photo the site knows', () => {
    for (const { file, photo } of Object.values(SHARE_PICTURES)) {
      assert.ok(existsSync(`public${file}`), `${file} is drawn`)
      assert.deepEqual(sizeOf(`public${file}`), [1200, 630], file)
      assert.ok(statSync(`public${file}`).size < 300 * 1024, `${file} is under 300 KB`)
      assert.ok(photo in ALL_PHOTOS, photo)
      // The owner's own photos and our 3D pictures: a shared card has no room for a photographer's name.
      assert.equal(ALL_PHOTOS[photo].credit, undefined, `${photo} needs no credit`)
    }
  })

  it('never promise an old price', () => {
    const { registration } = membershipPrices(membership)
    const { price, headline, khmer } = SHARE_PICTURES['/pricing']
    assert.ok(price)
    for (const words of [headline.join(' '), khmer]) assert.ok(words.includes(`$${price}`), words)
    assert.equal(sharePictureOf('/pricing') !== undefined, price === registration.now)
    for (const [path, picture] of Object.entries(SHARE_PICTURES)) {
      if (picture.price === undefined) assert.ok(!/\$\d/.test(picture.headline.join(' ') + picture.khmer), `${path} names a price without saying so`)
    }
  })

  it('reach the page in both languages, and other pages keep the brand picture', () => {
    const imagesOf = (path: string, lang: 'en' | 'km') => {
      const { openGraph, twitter } = pageMetadata({ title: 'A title', description: 'Words', path, lang })
      return [openGraph?.images, twitter?.images]
    }
    for (const path of Object.keys(SHARE_PICTURES)) {
      const picture = sharePictureOf(path) ?? SHARE_IMAGE
      for (const lang of ['en', 'km'] as const) assert.deepEqual(imagesOf(path, lang), [[picture], [picture]], path)
    }
    assert.deepEqual(imagesOf('/about', 'en'), [[SHARE_IMAGE], [SHARE_IMAGE]])
  })
})
