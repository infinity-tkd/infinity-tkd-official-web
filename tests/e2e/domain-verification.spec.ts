import { expect, test } from '@playwright/test'
import { FACEBOOK_DOMAIN_VERIFICATION, GOOGLE_SITE_VERIFICATION } from '@/lib/seo'

/**
 * Meta (Facebook) verifies a domain by reading the <head> of the home page's own HTML. A tag that is added by
 * JavaScript, or that sits in <body>, does not count. So this reads the raw HTML the server sends, the way
 * Meta's crawler does, and not the page after the browser has run its scripts.
 */
const TAG = new RegExp(`<meta name="facebook-domain-verification" content="${FACEBOOK_DOMAIN_VERIFICATION}"\\s*/?>`)

const CRAWLERS: Array<[string, string | undefined]> = [
  ['a normal browser', undefined],
  ['the Facebook link crawler', 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'],
  ['the Meta web crawler', 'meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)'],
]

test.describe('Meta domain verification tag', () => {
  for (const [crawler, userAgent] of CRAWLERS) {
    test(`is inside <head> of the home page's raw HTML for ${crawler}`, async ({ request, baseURL }) => {
      const response = await request.get(`${baseURL}/`, userAgent ? { headers: { 'user-agent': userAgent } } : {})
      expect(response.status()).toBe(200)
      const html = await response.text()
      const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'))
      expect(head, 'the tag must be inside <head>').toMatch(TAG)
      // The page's own data (the script that React uses to start the page) repeats the name inside JSON; only a real
      // <meta> tag counts for Meta, and there must be just one of those.
      expect(html.split('<meta name="facebook-domain-verification"').length - 1, 'exactly one <meta> tag in the whole page').toBe(1)
    })
  }

  test('uses the token Meta gave for this domain (changing it by accident would break the verification)', () => {
    expect(FACEBOOK_DOMAIN_VERIFICATION).toBe('ce5dnik4kqve4obcjmdvw3ghpu6z8s')
  })
})

/** Google Search Console reads its tag from the same place, and looks again from time to time. */
test.describe('Google Search Console tag', () => {
  for (const [crawler, userAgent] of [
    ['a normal browser', undefined],
    ['Google', 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'],
  ]) {
    test(`is inside <head> of the home page's raw HTML for ${crawler}`, async ({ request, baseURL }) => {
      const response = await request.get(`${baseURL}/`, userAgent ? { headers: { 'user-agent': userAgent } } : {})
      expect(response.status()).toBe(200)
      const html = await response.text()
      const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'))
      expect(head).toContain(`<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}"`)
      expect(html.split('<meta name="google-site-verification"').length - 1).toBe(1)
    })
  }

  test('uses the code Google gave for this website (without it the owner loses access to the numbers)', () => {
    expect(GOOGLE_SITE_VERIFICATION).toBe('xJ2BeydPLOrK-JqwAzVgcU_jefMRmrJ-OXW3sx6QUXA')
  })
})
