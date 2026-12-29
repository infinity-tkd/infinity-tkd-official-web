/**
 * The position of each dojang in the structured data is its pin on Google Maps, not the middle of the map's screen.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { BRANCH_PAGES } from '@/data/branchPages'
import { dojangBranches } from '@/data/locations'
import { MAP_PINS } from '@/lib/structuredData'

describe('map pins', () => {
  it('every dojang with a page has a pin', () => {
    assert.deepEqual(Object.keys(MAP_PINS).sort(), Object.keys(BRANCH_PAGES).sort())
  })

  it('a pin is near the middle of its embedded map, but is not that middle', () => {
    for (const [id, pin] of Object.entries(MAP_PINS)) {
      const embed = dojangBranches.find((branch) => branch.id === id)!.mapEmbedUrl
      const middle = { longitude: Number(/!2d([\d.]+)/.exec(embed)![1]), latitude: Number(/!3d([\d.]+)/.exec(embed)![1]) }
      assert.notEqual(pin.longitude, middle.longitude, id)
      assert.ok(Math.abs(pin.longitude - middle.longitude) < 0.005 && Math.abs(pin.latitude - middle.latitude) < 0.005, id)
    }
  })
})
