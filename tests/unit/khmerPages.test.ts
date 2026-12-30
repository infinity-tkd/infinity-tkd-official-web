/**
 * The Khmer version of the main pages: their addresses, the words search engines read, and the phrase books.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { NAV_GROUPS } from '@/config/navigation'
import { BRANCH_PAGES } from '@/data/branchPages'
import { LEVELS_KM } from '@/data/khmer/library'
import { LIBRARY_CARDS_KM } from '@/data/khmer/libraryCards'
import { SITE_KM } from '@/data/khmer/site'
import { libraryItems } from '@/data/library'
import { PROGRAM_IDS, programPath } from '@/data/programs'
import { KHMER_PAGES, hasKhmerPage, isKhmerAddress, khmerHref, khmerPath, pageLanguages, withoutKhmerPrefix } from '@/lib/khmerAddress'
import { KHMER_SEO, khmerBreadcrumb, khmerFaq, khmerMetadata } from '@/lib/khmerPages'
import { pageMetadata } from '@/lib/seo'

const KHMER_LETTER = /[\u1780-\u17B3]/
const BOOKS = 'data/khmer'

const files = (folder: string, extension: RegExp) =>
  readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .filter((file) => extension.test(file))
    .map((file) => path.join(folder, file))

describe('Khmer addresses', () => {
  it('turn into the English address and back', () => {
    for (const page of KHMER_PAGES) {
      assert.equal(withoutKhmerPrefix(khmerPath(page)), page)
      assert.ok(isKhmerAddress(khmerPath(page)))
    }
    assert.equal(khmerPath('/'), '/km')
  })

  it('are used for a page that has one, with its ?query and #anchor, and for nothing else', () => {
    assert.equal(khmerHref('/'), '/km')
    assert.equal(khmerHref('/pricing'), '/km/pricing')
    assert.equal(khmerHref('/#overview'), '/km#overview')
    assert.equal(khmerHref('/contact?subject=Free%20trial#form'), '/km/contact?subject=Free%20trial#form')
    for (const other of ['/library', '/blog/a-post', '/km/pricing', '#top', 'https://example.org/pricing', 'tel:012220124', '/pricing-old']) {
      assert.equal(khmerHref(other), other)
    }
  })

  it('each have a page behind them, and the page has no address that is missing from the list', () => {
    const dynamic = [...PROGRAM_IDS.map(programPath), ...Object.values(BRANCH_PAGES)] as string[]
    for (const page of KHMER_PAGES) {
      const file = path.join('app/km', page, 'page.tsx')
      assert.ok(existsSync(file) || dynamic.includes(page), `${page} has no app/km page`)
    }
    for (const page of dynamic) assert.ok(hasKhmerPage(page), `${page} is not in KHMER_PAGES`)
    for (const file of files('app/km', /page\.tsx$/)) {
      if (file.includes('[')) continue
      const page = `/${path.relative('app/km', path.dirname(file)).split(path.sep).join('/')}`
      assert.ok(hasKhmerPage(page), `${page} is not in KHMER_PAGES`)
    }
  })
})

describe('what a search engine reads on a Khmer page', () => {
  it('is Khmer, fits a search result, and is different on every page', () => {
    const titles = new Set<string>()
    const descriptions = new Set<string>()
    for (const page of KHMER_PAGES) {
      const metadata = khmerMetadata(page)
      const title = (metadata.title as { absolute: string }).absolute
      const description = metadata.description as string
      assert.match(title, KHMER_LETTER)
      assert.match(KHMER_SEO[page].crumb, KHMER_LETTER)
      assert.ok(title.length >= 20 && title.length <= 60, `${page}: title of ${title.length}`)
      assert.ok(description.length >= 100 && description.length <= 165, `${page}: description of ${description.length}`)
      titles.add(title)
      descriptions.add(description)
    }
    assert.equal(titles.size, KHMER_PAGES.length)
    assert.equal(descriptions.size, KHMER_PAGES.length)
  })

  it('names both addresses on both pages, each with its own canonical address', () => {
    const khmer = khmerMetadata('/pricing')
    const english = pageMetadata({ title: 'x', description: 'x', path: '/pricing' })
    assert.deepEqual(khmer.alternates, { canonical: '/km/pricing', languages: pageLanguages('/pricing') })
    assert.deepEqual(english.alternates, { canonical: '/pricing', languages: pageLanguages('/pricing') })
    assert.equal((khmer.openGraph as { locale: string }).locale, 'km_KH')
    assert.equal(pageMetadata({ title: 'x', description: 'x', path: '/library' }).alternates?.languages, undefined)
  })

  it('leads through Khmer addresses, and leaves out a question without Khmer', () => {
    const trail = khmerBreadcrumb('/programs/kids-taekwondo').itemListElement.map((item) => new URL(item.item).pathname)
    assert.deepEqual(trail, ['/km', '/km/academy', '/km/programs/kids-taekwondo'])
    const faq = khmerFaq([{ question: { en: 'a', km: 'ក' }, answer: { en: 'b', km: 'ខ' } }, { question: { en: 'c' }, answer: { en: 'd' } }], '/faq')
    assert.deepEqual(faq.mainEntity.map((item) => item.name), ['ក'])
  })
})

describe('the Khmer phrase books', () => {
  it('have Khmer for every line under a menu entry', () => {
    const lines = NAV_GROUPS.flatMap((group) => group.items.map((item) => item.description))
    assert.ok(lines.length > 5)
    for (const line of lines) assert.ok(Object.hasOwn(SITE_KM, line), `"${line}" is not in data/khmer/site.ts`)
  })

  it('never leave a phrase empty', async () => {
    // libraryCards.ts holds whole cards, not phrases; it is checked below. books.ts only says where each book is.
    for (const file of files(BOOKS, /\.ts$/).filter((name) => !['libraryCards.ts', 'books.ts'].includes(path.basename(name)))) {
      const books = (await import(`@/${BOOKS}/${path.basename(file, '.ts')}`)) as Record<string, unknown>
      for (const [name, book] of Object.entries(books)) {
        for (const [english, khmer] of Object.entries(book as Record<string, string>)) {
          assert.ok(english.trim() && khmer.trim(), `${file} ${name}: "${english}"`)
        }
      }
    }
  })

  it('name every level and belt of the library', () => {
    const missing = libraryItems.flatMap((item) => [item.difficulty, item.beltLevel]).filter((words) => !Object.hasOwn(LEVELS_KM, words))
    assert.deepEqual([...new Set(missing)], [])
  })

  it('give a Khmer card only to lessons that exist, with nothing left empty', () => {
    const ids = new Set(libraryItems.map((item) => item.id))
    for (const [id, card] of Object.entries(LIBRARY_CARDS_KM)) {
      assert.ok(ids.has(id), `no lesson is called "${id}"`)
      for (const [field, words] of Object.entries(card)) assert.match(words, /\p{Script=Khmer}/u, `${id} ${field}`)
    }
  })

  it('and the rest of the site spell "dojang" one way', () => {
    const wrong = ['app', 'components', 'content', 'data', 'lib']
      .flatMap((folder) => files(folder, /\.(tsx?|json|md)$/))
      .filter((file) => /ដូជ៉ាង|ដូចាំង/.test(readFileSync(file, 'utf8')))
    assert.deepEqual(wrong, [])
  })
})
