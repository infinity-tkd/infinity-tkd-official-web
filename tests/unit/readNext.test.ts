/**
 * What a library lesson suggests to read next (the field readNext): real articles, at most two.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { libraryItems } from '@/data/library'

describe('articles a lesson leads on to', () => {
  it('exist, are not named twice and are two at most', () => {
    for (const item of libraryItems) {
      const slugs = item.readNext ?? []
      assert.ok(slugs.length <= 2, `${item.id}: ${slugs.length} articles`)
      assert.equal(new Set(slugs).size, slugs.length, item.id)
      for (const slug of slugs) assert.ok(existsSync(`content/blog/${slug}.md`), `${item.id}: no article called ${slug}`)
    }
  })
})
