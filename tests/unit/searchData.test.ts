import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { afterEach, describe, it, mock } from 'node:test'
import { coachFaculty } from '@/data/coaches'
import { PAGE_NAMES, pageTrail } from '@/lib/pageTrail'
import { INDEXNOW_KEY, changedPages, tellSearchEngines } from '@/lib/searchEngines'
import { SITE_URL } from '@/lib/seo'
import { buildTeamJsonLd } from '@/lib/structuredData'
import { weeklyReport } from '@/lib/weeklyCheck'

describe('where a page sits', () => {
  it('is known for pages that exist', () => {
    for (const path of Object.keys(PAGE_NAMES)) assert.ok(existsSync(`app${path}/page.tsx`), path)
  })

  it('reads Home, the page, and what is below it', () => {
    const trail = pageTrail('/blog', { name: 'Children & Family', path: '/blog/category/children-and-family' })
    assert.deepEqual(trail.itemListElement.map(({ position, name }) => `${position} ${name}`), ['1 Home', '2 Blog', '3 Children & Family'])
    assert.equal(trail.itemListElement[2].item, `${SITE_URL}/blog/category/children-and-family`)
  })
})

describe('the coaches in the search data', () => {
  const people = buildTeamJsonLd(coachFaculty).itemListElement.map(({ item }) => item)

  it('are the ones on the page, with their work and only a rank we know', () => {
    assert.deepEqual(people.map((person) => person.name), coachFaculty.map((coach) => coach.name))
    for (const coach of coachFaculty) {
      const person = people.find(({ name }) => name === coach.name)
      assert.equal(person?.jobTitle, coach.role)
      assert.equal('hasCredential' in (person ?? {}), Boolean(coach.danRank), coach.name)
    }
  })

  it('count a coach who founded the school as one person, not two', () => {
    assert.equal(people.find(({ name }) => name === 'Chon Sovan')?.['@id'], `${SITE_URL}/#chon-sovan`)
  })
})

describe('telling search engines', () => {
  const sitemap = `<urlset>
    <url><loc>${SITE_URL}/about</loc><priority>0.9</priority></url>
    <url><loc>${SITE_URL}/blog/new</loc><lastmod>2026-12-29</lastmod></url>
    <url><loc>${SITE_URL}/blog/old</loc><lastmod>2026-12-01T00:00:00.000Z</lastmod></url>
  </urlset>`
  const realFetch = globalThis.fetch
  afterEach(() => { globalThis.fetch = realFetch })

  it('proves who we are with a file of the same name', () => {
    assert.match(INDEXNOW_KEY, /^[a-f0-9]{32}$/)
    assert.equal(readFileSync(`public/${INDEXNOW_KEY}.txt`, 'utf8').trim(), INDEXNOW_KEY)
  })

  it('takes only the pages with a new date', () => {
    assert.deepEqual(changedPages(sitemap, '2026-12-22'), [`${SITE_URL}/blog/new`])
    assert.deepEqual(changedPages(sitemap, '2027-01-01'), [])
  })

  it('sends those addresses, the site and the key, and nothing else', async () => {
    const calls: { url: string; body?: string }[] = []
    globalThis.fetch = mock.fn(async (url: string | URL | Request, init?: RequestInit) => {
      calls.push({ url: String(url), body: init?.body as string })
      return new Response(String(url).endsWith('.xml') ? sitemap : '', { status: 200 })
    }) as typeof fetch
    assert.equal(await tellSearchEngines(SITE_URL, new Date('2026-12-30T01:00:00Z')), 1)
    assert.equal(calls.length, 2)
    assert.deepEqual(JSON.parse(calls[1].body ?? ''), { host: new URL(SITE_URL).host, key: INDEXNOW_KEY, urlList: [`${SITE_URL}/blog/new`] })
  })

  it('stays quiet when nothing is new, and never stops the weekly report', async () => {
    let calls = 0
    globalThis.fetch = (async () => { calls += 1; return new Response(sitemap) }) as typeof fetch
    assert.equal(await tellSearchEngines(SITE_URL, new Date('2027-03-01T01:00:00Z')), 0)
    assert.equal(calls, 1, 'only the sitemap was read')
    globalThis.fetch = (async () => { throw new Error('no connection') }) as typeof fetch
    assert.equal(await tellSearchEngines(SITE_URL), null)
  })

  it('is in the report the staff read', () => {
    const said = (told: number | null) => JSON.stringify(weeklyReport([{ name: 'Home', status: 200 }], new Date('2027-01-05T01:00:00Z'), told))
    assert.match(said(8), /we told Bing about 8 new or changed pages/)
    assert.match(said(1), /1 new or changed page\./)
    assert.match(said(null), /could not be told/)
    assert.doesNotMatch(said(0), /Bing/)
  })
})
