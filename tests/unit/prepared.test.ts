/**
 * Parts that wait for the academy: the way in, the coaches and the Google review links. They stay hidden while empty,
 * and what is added later has to be complete. Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { BRANCH_PAGES } from '@/data/branchPages'
import { coachFaculty } from '@/data/coaches'
import { WAY_IN } from '@/data/dojangVisit'
import links from '../../data/reviewLinks.json' with { type: 'json' }
import { SITE_PHOTOS } from '@/data/sitePhotos'
import { reviewHrefOf } from '@/lib/reviews'

/** Google's own addresses for a review window or a place. */
const GOOGLE = ['g.page', 'www.google.com', 'search.google.com', 'maps.app.goo.gl', 'maps.google.com']

describe('parts that wait for the academy', () => {
  it('every step of the way in has a listed photo and words in four languages', () => {
    for (const step of Object.values(WAY_IN).flat()) {
      assert.ok(step.photo in SITE_PHOTOS, step.photo)
      for (const lang of ['en', 'km', 'zh', 'ko'] as const) assert.ok(step.text[lang].trim(), `${step.photo} ${lang}`)
    }
  })

  it('every coach has a photo and a role, and nothing left half filled in', () => {
    for (const coach of coachFaculty) {
      for (const field of ['image', 'role'] as const) assert.ok(coach[field].trim(), `${coach.name}: ${field}`)
      // A rank or a story that is known is known in every language.
      for (const field of ['danRank', 'bio'] as const) {
        for (const lang of ['km', 'zh', 'ko'] as const) assert.equal(Boolean(coach.translations?.[lang]?.[field]), Boolean(coach[field]), `${coach.name}: ${field} ${lang}`)
      }
    }
  })

  it('each dojang has a review address, which leads to Google or to its own page', () => {
    assert.deepEqual(Object.values(links).map((link) => [link.branch, link.page]).sort(), Object.entries(BRANCH_PAGES).sort())
    for (const [name, { branch, google }] of Object.entries(links)) {
      assert.equal(reviewHrefOf(branch), google ? `/review/${name}` : undefined, 'the link shows only when it leads to Google')
      if (!google) continue
      const { protocol, hostname } = new URL(google)
      assert.equal(protocol, 'https:')
      assert.ok(GOOGLE.includes(hostname), google)
    }
  })
})
