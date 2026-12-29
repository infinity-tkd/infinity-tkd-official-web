/** The search box on /blog. Run with: npm run test:unit */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { searchArticles, type SearchableArticle } from '@/lib/blogSearch'

const article = (slug: string, title: string, about = ''): SearchableArticle => ({ slug, title, subject: 'Taekwondo Education', about })
const ARTICLES = [
  article('safe', 'Is Taekwondo Safe for Kids?', 'belt injuries'),
  article('tie', 'How to Tie a Taekwondo Belt', 'uniform dobok'),
  article('cafe', 'After Class', 'a café near the dojang'),
]
const slugs = (query: string, limit?: number) => searchArticles(ARTICLES, query, limit).map(({ slug }) => slug)

describe('searchArticles', () => {
  it('puts a word in the title before the same word in the description', () => assert.deepEqual(slugs('belt'), ['tie', 'safe']))
  it('wants every word, in any order and any case', () => {
    assert.deepEqual(slugs('BELT tie'), ['tie'])
    assert.deepEqual(slugs('belt karate'), [])
  })
  it('reads a plural and an accent like the plain word', () => {
    assert.deepEqual(slugs('belts'), ['tie', 'safe'])
    assert.deepEqual(slugs('cafe'), ['cafe'])
  })
  it('finds nothing for an empty query or only signs, and takes signs that mean something in a pattern', () => {
    for (const query of ['', '   ', '?!', '(.*)+$']) assert.deepEqual(slugs(query), [], query)
  })
  it('stops at the limit', () => assert.equal(slugs('taekwondo', 1).length, 1))
})
