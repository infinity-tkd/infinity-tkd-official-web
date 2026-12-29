import { expect, test, type APIRequestContext } from '@playwright/test'
import { SHARE_DESCRIPTION, SHARE_IMAGE } from '@/lib/seo'
import { SHARE_PICTURES } from '@/lib/sharePictures'
import { SITE } from './helpers'

/**
 * What Telegram, Facebook, Messenger, WhatsApp and X read when a link to the site is shared: the Open Graph tags in
 * the HTML the server sends (never added by JavaScript), with full https:// addresses on the domain people share,
 * and a public 1200 x 630 picture.
 */
const CRAWLER = { 'user-agent': 'TelegramBot (like TwitterBot)' }
const PICTURE = `${SITE}${SHARE_IMAGE.url}`

async function headOf(request: APIRequestContext, url: string) {
  const response = await request.get(url, { headers: CRAWLER })
  expect(response.status(), url).toBe(200)
  const html = await response.text()
  return html.slice(0, html.indexOf('</head>'))
}

const tag = (head: string, name: string) => head.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1].replaceAll('&amp;', '&')

test.describe('link previews', () => {
  test('the home page has every tag, with full addresses on the shared domain and the brand picture', async ({ request, baseURL }) => {
    const head = await headOf(request, `${baseURL}/`)
    expect(tag(head, 'og:type')).toBe('website')
    expect(tag(head, 'og:site_name')).toBe('Infinity Taekwondo')
    expect(tag(head, 'og:title')).toContain('Infinity Taekwondo')
    expect(tag(head, 'og:description')).toBe(SHARE_DESCRIPTION)
    expect(tag(head, 'og:url')).toBe(SITE)
    expect(tag(head, 'og:image')).toBe(PICTURE)
    expect(tag(head, 'og:image:type')).toBe('image/png')
    expect(tag(head, 'og:image:width')).toBe('1200')
    expect(tag(head, 'og:image:height')).toBe('630')
    expect(tag(head, 'og:image:alt')).toBe(SHARE_IMAGE.alt)
    expect(tag(head, 'twitter:card')).toBe('summary_large_image')
    expect(tag(head, 'twitter:image')).toBe(PICTURE)
    expect(head).toContain(`<link rel="canonical" href="${SITE}"/>`)
  })

  // A page, a list, a blog post and a library section: each has its own title and address, and a picture that loads.
  for (const path of ['/pricing', '/news', '/blog/poomsae-vs-kyorugi', '/library']) {
    test(`${path} previews with its own address on the shared domain and a full picture address`, async ({ request, baseURL }) => {
      const head = await headOf(request, `${baseURL}${path}`)
      expect(tag(head, 'og:url')).toBe(`${SITE}${path}`)
      expect(tag(head, 'og:image')).toMatch(/^https:\/\//)
      expect(tag(head, 'og:title')).toBeTruthy()
      expect(tag(head, 'twitter:card')).toBe('summary_large_image')
      expect(head, 'the old address is nowhere in the head').not.toContain('infinitytaekwondo.com')
    })
  }

  test('the pages people share most have a picture of their own, in English and in Khmer', async ({ request, baseURL }) => {
    for (const [path, { file }] of Object.entries(SHARE_PICTURES)) {
      for (const address of [path, `/km${path}`]) {
        const head = await headOf(request, `${baseURL}${address}`)
        expect(tag(head, 'og:image'), address).toBe(`${SITE}${file}`)
        expect(tag(head, 'twitter:image'), address).toBe(`${SITE}${file}`)
        expect(tag(head, 'og:image:type'), address).toBe('image/jpeg')
      }
      const picture = await request.get(`${baseURL}${file}`, { headers: CRAWLER })
      expect(picture.status(), file).toBe(200)
      expect(picture.headers()['content-type'], file).toBe('image/jpeg')
    }
  })

  test('the picture is public, a real 1200 x 630 PNG and small', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}${SHARE_IMAGE.url}`, { headers: CRAWLER })
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toBe('image/png')
    const png = await response.body()
    expect(png.subarray(1, 4).toString('latin1')).toBe('PNG')
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([SHARE_IMAGE.width, SHARE_IMAGE.height])
    expect(png.length, 'chat apps and Facebook want a small picture').toBeLessThan(300 * 1024)
  })

  test('robots.txt and the sitemap name the shared domain', async ({ request, baseURL }) => {
    expect(await (await request.get(`${baseURL}/robots.txt`)).text()).toContain(`Sitemap: ${SITE}/sitemap.xml`)
    const sitemap = await (await request.get(`${baseURL}/sitemap.xml`)).text()
    const addresses = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
    expect(addresses.length).toBeGreaterThan(20)
    for (const address of addresses) expect(address.startsWith(SITE), address).toBe(true)
  })
})
