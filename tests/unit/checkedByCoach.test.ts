/**
 * "Checked by Coach Chon Sovan" is a statement about a real person. It may appear only on an article that carries the day
 * the coach read it, and that day must be possible.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { readPost } from '@/lib/blogParse'
import { todayInPhnomPenh } from '@/lib/closedDays'
import { buildArticleJsonLd } from '@/lib/structuredData'

const sample = (extra = '') => {
  const result = readPost('sample', `---\ntitle: T\ndescription: D\ncategory: C\ndate: 2026-12-01\n${extra}---\nText.\n`)
  assert.ok(result.ok)
  return result.post
}
const searchData = (checkedByCoach?: string) =>
  buildArticleJsonLd({ path: '/blog/sample', title: 'T', description: 'D', publishedAt: '2026-12-01', author: 'Infinity Taekwondo', checkedByCoach })

describe('"Checked by Coach Chon Sovan"', () => {
  it('is read from the article, and is absent when the article says nothing or gives no real day', () => {
    assert.equal(sample('checkedByCoach: 2026-12-20\n').checkedByCoach, '2026-12-20')
    assert.equal(sample().checkedByCoach, undefined)
    assert.equal(sample('checkedByCoach: yes\n').checkedByCoach, undefined)
  })

  it('tells search engines who read the page and when, and says nothing otherwise', () => {
    const page = searchData('2026-12-20').mainEntityOfPage as { lastReviewed: string; reviewedBy: { name: string } }
    assert.equal(page.lastReviewed, '2026-12-20')
    assert.equal(page.reviewedBy.name, 'Chon Sovan')
    assert.doesNotMatch(JSON.stringify(searchData()), /reviewedBy|lastReviewed|Chon Sovan/)
  })

  it('never names a day in the future, or one before the article was written', () => {
    for (const file of readdirSync('content/blog').filter((name) => name.endsWith('.md'))) {
      const result = readPost(file.replace(/\.md$/, ''), readFileSync(`content/blog/${file}`, 'utf8'))
      if (!result.ok || !result.post.checkedByCoach) continue
      const { post } = result
      assert.ok(post.checkedByCoach! <= todayInPhnomPenh(), `${post.slug}: checked in the future`)
      assert.ok(post.checkedByCoach! >= post.date, `${post.slug}: checked before it was written`)
    }
  })
})
