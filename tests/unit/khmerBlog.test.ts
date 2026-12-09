/**
 * The Khmer versions of blog posts (content/blog-km). The rule these tests protect above all: nothing written in Khmer
 * reaches the live website until its file says a native Khmer speaker has checked it. The rest keeps a published one
 * wired up as the SAME article in a second language, not a second answer to the same question.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { SEARCH_QUESTIONS } from '@/data/searchQuestions'
import { linkTo, readableIn } from '@/lib/answers'
import { collectBlocks } from '@/lib/blogBlocks'
import { faqItemsOf } from '@/lib/blogFaq'
import { readPost } from '@/lib/blogParse'
import { articleLanguages, isKhmerAddress, withoutKhmerPrefix } from '@/lib/khmerAddress'
import { articleSitemapEntries, khmerStatus, readKhmerText, withKhmerLinks } from '@/lib/khmerPostParse'
import { getKhmerPosts } from '@/lib/khmerPosts'
import { fitTitle, titleForms } from '@/lib/seo'
import { buildArticleJsonLd, buildFaqJsonLd } from '@/lib/structuredData'

const KHMER = /\p{Script=Khmer}/u

/** The live website, a production build on someone's computer, a preview build on Vercel, and `npm run dev`. */
const LIVE = { NODE_ENV: 'production', VERCEL_ENV: 'production' }
const LOCAL_BUILD = { NODE_ENV: 'production' }
const VERCEL_PREVIEW = { NODE_ENV: 'production', VERCEL_ENV: 'preview' }
const DEVELOPING = { NODE_ENV: 'development' }

const versions = existsSync('content/blog-km') ? readdirSync('content/blog-km').filter((file) => file.endsWith('.md')) : []

/** A Khmer version in the repository, with the English post it translates. */
function read(file: string) {
  const slug = file.replace(/\.md$/, '')
  const khmer = readKhmerText(slug, readFileSync(path.join('content/blog-km', file), 'utf8'))
  assert.ok(khmer.ok, `${file}: ${khmer.ok ? '' : khmer.reason}`)
  const english = readPost(slug, readFileSync(path.join('content/blog', file), 'utf8'))
  assert.ok(english.ok, `${file}: its English post cannot be read`)
  return { slug, khmer: khmer.text, english }
}

describe('the native speaker check', () => {
  const khmerFile = (extra: string) => `---\ntitle: ចំណងជើង\ndescription: ការពិពណ៌នា\n${extra}---\nអត្ថបទ`
  const isChecked = (line: string) => {
    const result = readKhmerText('a-post', khmerFile(line))
    assert.ok(result.ok)
    return result.text.checked
  }

  it('counts only a real true: not the word in quotes, not "yes", not a missing line', () => {
    assert.equal(isChecked('checkedByNativeSpeaker: true\n'), true)
    const notChecked = [
      '',
      'checkedByNativeSpeaker: false\n',
      'checkedByNativeSpeaker:\n',
      'checkedByNativeSpeaker: "true"\n',
      'checkedByNativeSpeaker: yes\n',
      'checkedByNativeSpeaker: 1\n',
      'checkedbynativespeaker: true\n',
    ]
    for (const line of notChecked) assert.equal(isChecked(line), false, JSON.stringify(line))
  })

  it('keeps an unchecked version off the live website', () => {
    assert.equal(khmerStatus(false, false, LIVE), 'hidden')
    assert.equal(khmerStatus(false, false, LOCAL_BUILD), 'hidden')
    assert.equal(khmerStatus(false, false, {}), 'hidden')
    // Even if something put the live server into development mode.
    assert.equal(khmerStatus(false, false, { NODE_ENV: 'development', VERCEL_ENV: 'production' }), 'hidden')
  })

  it('shows an unchecked version only as a preview, so the checker can read the page', () => {
    assert.equal(khmerStatus(false, false, DEVELOPING), 'preview')
    assert.equal(khmerStatus(false, false, VERCEL_PREVIEW), 'preview')
  })

  it('publishes a checked version, but never ahead of its English post', () => {
    assert.equal(khmerStatus(true, false, LIVE), 'live')
    assert.equal(khmerStatus(true, false, LOCAL_BUILD), 'live')
    assert.equal(khmerStatus(true, true, LIVE), 'hidden')
    assert.equal(khmerStatus(true, true, VERCEL_PREVIEW), 'hidden')
  })

  it('builds exactly the checked versions for the live website, from the files as they are today', () => {
    const expected = versions
      .map(read)
      .filter(({ khmer, english }) => khmer.checked && !english.draft)
      .map(({ slug }) => slug)
    const before = process.env.VERCEL_ENV
    process.env.VERCEL_ENV = 'production'
    try {
      assert.deepEqual(getKhmerPosts().map((post) => post.slug).sort(), expected.sort())
    } finally {
      if (before === undefined) delete process.env.VERCEL_ENV
      else process.env.VERCEL_ENV = before
    }
  })
})

describe('the Khmer versions in the repository', () => {
  it('each have an English post with the same file name', () => {
    for (const file of versions) assert.ok(existsSync(path.join('content/blog', file)), `${file}: no English post has this name`)
  })

  it('are written in Khmer, with a title and a description that search results can show', () => {
    for (const file of versions) {
      const { khmer } = read(file)
      for (const text of [khmer.title, khmer.description, khmer.content]) assert.match(text, KHMER, file)
      const title = fitTitle(titleForms(khmer.seoTitle ?? khmer.title))
      assert.ok(title.length >= 20 && title.length <= 70, `${file}: the page title is ${title.length} characters`)
      const description = khmer.seoDescription ?? khmer.description
      assert.ok(description.length >= 110 && description.length <= 165, `${file}: the description is ${description.length} characters`)
    }
  })

  it('open with the answer, and have no unfinished blocks', () => {
    for (const file of versions) {
      const { khmer } = read(file)
      assert.doesNotMatch(khmer.content.trim(), /^(#|\{%|!\[|>|[-*] |\d+\. |\|)/, `${file}: opens with text, not a heading or a block`)
      assert.deepEqual(collectBlocks(khmer.content).problems, [], file)
    }
  })

  it('give search engines their questions and answers in Khmer', () => {
    for (const file of versions) {
      for (const item of faqItemsOf(read(file).khmer.content)) {
        assert.match(item.question, KHMER, file)
        assert.match(item.answer, KHMER, file)
      }
    }
  })
})

describe('links to a Khmer version', () => {
  const articles = SEARCH_QUESTIONS.filter((question) => question.delivery === 'article')
  const nothingPublished = new Map<string, string>()

  it('do not exist until the version is published', () => {
    for (const question of articles) {
      assert.deepEqual(readableIn(question.id, nothingPublished), ['en'], question.id)
      assert.deepEqual(linkTo(question.id, nothingPublished), { id: question.id, question: { en: question.question.en }, href: question.home })
    }
  })

  it('send a Khmer reader to the Khmer address, with a Khmer label', () => {
    for (const question of articles) {
      const published = new Map([[question.home, 'ចំណងជើងជាភាសាខ្មែរ']])
      assert.deepEqual(readableIn(question.id, published), ['en', 'km'], question.id)
      const link = linkTo(question.id, published)
      assert.equal(link.href, question.home, `${question.id}: English readers still go to the English article`)
      assert.equal(link.hrefKm, `/km${question.home}`)
      assert.match(link.question.km ?? '', KHMER, question.id)
    }
  })

  it('never invent a Khmer address for a page that has none', () => {
    const everything = new Map(SEARCH_QUESTIONS.map((question) => [question.home, 'ចំណងជើង']))
    for (const question of SEARCH_QUESTIONS.filter((entry) => entry.delivery !== 'article')) {
      assert.equal(linkTo(question.id, everything).hrefKm, undefined, question.id)
    }
  })

  it('are used inside the text as well, for articles that have one', () => {
    const published = new Set(['a-post'])
    assert.equal(
      withKhmerLinks('[x](/blog/a-post) [y](/blog/a-post#part) {% button label="Go" href="/blog/a-post" /%}', published),
      '[x](/km/blog/a-post) [y](/km/blog/a-post#part) {% button label="Go" href="/km/blog/a-post" /%}'
    )
    const untouched =
      '[x](/blog/other) [y](/blog/a-post-longer) [c](/blog/category/children-and-family) [e](https://example.com/blog/a-post)'
    assert.equal(withKhmerLinks(untouched, published), untouched)
  })
})

describe('the two addresses of an article', () => {
  it('are /blog/<name> in English and /km/blog/<name> in Khmer, declared as one article in two languages', () => {
    assert.deepEqual(articleLanguages('a-post'), { en: '/blog/a-post', km: '/km/blog/a-post', 'x-default': '/blog/a-post' })
    assert.equal(isKhmerAddress('/km/blog/a-post'), true)
    for (const other of ['/blog/a-post', '/blog/km/a-post', '/kmer', '/km', '', null]) assert.equal(isKhmerAddress(other), false, String(other))
    assert.equal(withoutKhmerPrefix('/km/blog/a-post'), '/blog/a-post')
    assert.equal(withoutKhmerPrefix('/blog/a-post'), '/blog/a-post')
  })

  it('are each one line of the sitemap, naming each other, only when there is a published Khmer version', () => {
    const entries = articleSitemapEntries(
      'https://site.test',
      [
        { slug: 'both', date: '2026-01-01', updated: '2026-02-02' },
        { slug: 'english-only', date: '2026-01-03' },
      ],
      [{ slug: 'both' }]
    )
    assert.deepEqual(
      entries.map((entry) => entry.url),
      ['https://site.test/blog/both', 'https://site.test/km/blog/both', 'https://site.test/blog/english-only']
    )
    const languages = { en: 'https://site.test/blog/both', km: 'https://site.test/km/blog/both', 'x-default': 'https://site.test/blog/both' }
    assert.deepEqual(entries[0].alternates?.languages, languages)
    assert.deepEqual(entries[1].alternates?.languages, languages)
    assert.equal(entries[1].lastModified, '2026-02-02')
    assert.equal(entries[2].alternates, undefined)
  })

  it('tell search engines which language a page is in, and which article it translates', () => {
    const base = { title: 'T', description: 'D', publishedAt: '2026-01-01', author: 'A' }
    const khmer = buildArticleJsonLd({ ...base, path: '/km/blog/a-post', lang: 'km', translationOf: '/blog/a-post' })
    assert.equal(khmer.inLanguage, 'km')
    assert.match(khmer.translationOfWork?.['@id'] ?? '', /\/blog\/a-post#article$/)
    const english = buildArticleJsonLd({ ...base, path: '/blog/a-post' })
    assert.equal(english.inLanguage, 'en')
    assert.equal(english.translationOfWork, undefined)

    const items = [{ question: 'សំណួរ', answer: 'ចម្លើយ' }]
    assert.equal(buildFaqJsonLd(items, '/km/blog/a-post', 'km').inLanguage, 'km')
    assert.equal(buildFaqJsonLd(items, '/blog/a-post').inLanguage, 'en')
  })
})
