import { expect, test } from '@playwright/test'
import { ROUTES } from './helpers'

/**
 * The tags in the head of every page, read from the HTML the server sends, the way Google, Bing, Facebook and Telegram
 * read them. One test for all pages: a page that sets its own tags replaces the site-wide ones, so each has to be looked at.
 */
const isArticle = (path: string) => /^(\/km)?\/blog\/(?!category\/)[^/]+$/.test(path)
const tag = (html: string, name: string) => html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1]

test('every page has the whole set of head tags', async ({ request, baseURL }) => {
  test.setTimeout(120_000)
  const problems: string[] = []
  for (const path of ROUTES) {
    const html = await (await request.get(`${baseURL}${path}`)).text()
    const wrong = (what: string) => problems.push(`${path}: ${what}`)

    for (const name of ['description', 'og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:image:width', 'og:image:height', 'og:image:type', 'og:image:alt', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'google-site-verification', 'facebook-domain-verification']) {
      if (!tag(html, name)) wrong(`no ${name}`)
    }
    if (tag(html, 'og:site_name') !== 'Infinity Taekwondo') wrong('og:site_name')
    if (tag(html, 'og:locale') !== (/^\/km(\/|$)/.test(path) ? 'km_KH' : 'en_US')) wrong(`og:locale is ${tag(html, 'og:locale')}`)
    if (tag(html, 'color-scheme') !== 'light dark') wrong('color-scheme')
    if (!/telephone=no/.test(tag(html, 'format-detection') ?? '')) wrong('format-detection')
    if (isArticle(path) && !path.startsWith('/km') && !html.includes('type="application/rss+xml"')) wrong('no link to the feed')

    const trails = html.match(/"@type":"BreadcrumbList"/g)?.length ?? 0
    const expected = path === '/' || path === '/km' ? 0 : 1
    if (trails !== expected) wrong(`${trails} paths in the search data instead of ${expected}`)

    // iPhones no longer turn numbers into links by themselves, so every phone number has to be one.
    const words = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<a\b[\s\S]*?<\/a>/g, '')
    if (/>[^<]*012 220 124/.test(words)) wrong('a phone number that is not a link')
  }
  expect(problems).toEqual([])
})

test('search engines can check that messages about new pages come from us', async ({ request, baseURL }) => {
  const { INDEXNOW_KEY } = await import('@/lib/searchEngines')
  const file = await request.get(`${baseURL}/${INDEXNOW_KEY}.txt`)
  expect(file.status()).toBe(200)
  expect((await file.text()).trim()).toBe(INDEXNOW_KEY)
})
