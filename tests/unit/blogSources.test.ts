import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { sourcesOf } from '@/lib/blogSources'
import { buildArticleJsonLd } from '@/lib/structuredData'

describe('the sources a post names', () => {
  const post = [
    'Text with [a link](https://example.org/in-the-text).',
    '',
    '## Sources',
    '',
    '- [Physical activity](https://example.org/a), World Health Organization.',
    '- *A book* without a link',
    '1. Kukkiwon, [Promotion test](https://example.org/b)',
    '',
    '## After',
    '',
    '- [Not a source](https://example.org/c)',
  ].join('\n')

  it('are the linked entries of the Sources list, as a reader sees them', () => {
    assert.deepEqual(sourcesOf(post), [
      { name: 'Physical activity, World Health Organization', url: 'https://example.org/a' },
      { name: 'Kukkiwon, Promotion test', url: 'https://example.org/b' },
    ])
    assert.deepEqual(sourcesOf('No list here.\n\n## Resources\n\n- [x](https://example.org)'), [])
  })

  it('are named in the structured data of the article, and left out when there are none', () => {
    const base = { title: 'T', description: 'D', path: '/blog/t', publishedAt: '2026-12-23', author: 'Infinity Taekwondo', authorIsTeam: true }
    const withSources = buildArticleJsonLd({ ...base, sources: sourcesOf(post) }) as { citation?: { '@type': string; url: string }[] }
    assert.deepEqual(withSources.citation?.map((source) => source.url), ['https://example.org/a', 'https://example.org/b'])
    assert.ok(!('citation' in buildArticleJsonLd({ ...base, sources: [] })))
  })
})