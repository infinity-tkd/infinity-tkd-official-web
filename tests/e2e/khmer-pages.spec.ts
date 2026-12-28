import axe from 'axe-core'
import { expect, test, type Page } from '@playwright/test'
import { KHMER_PAGES, khmerPath } from '@/lib/khmerAddress'
import { ROUTES, SITE, overflowX, setPrefs, trackErrors } from './helpers'

// The main pages at their Khmer addresses (/km/pricing beside /pricing), on the built website: Khmer from the first
// byte, paired with the English page, and a visitor moves between the two with the language menu.
// The Khmer versions of articles have their own file (khmer-blog.spec.ts).

const languageButton = (page: Page) => page.locator('header').getByRole('button', { name: /Select language/ }).and(page.locator(':visible'))
const IN_KHMER = /^\p{Script=Khmer}/u
const IN_ENGLISH = /^English/

test('the build has a Khmer page for each listed page, and no other', () => {
  const built = ROUTES.filter((route) => /^\/km(\/|$)/.test(route) && !route.startsWith('/km/blog/'))
  expect([...built].sort()).toEqual(KHMER_PAGES.map(khmerPath).sort())
})

test.describe('as a search engine reads them', () => {
  test.use({ javaScriptEnabled: false })

  for (const english of KHMER_PAGES) {
    const khmer = khmerPath(english)
    test(khmer, async ({ page, request }) => {
      await page.goto(khmer)
      await expect(page.locator('html')).toHaveAttribute('lang', 'km')
      expect(await page.title(), 'title').toMatch(/\p{Script=Khmer}/u)
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\p{Script=Khmer}/u)
      await expect(page.locator('h1')).toHaveText(/\p{Script=Khmer}/u)

      // Most of what is read on the page is Khmer: names, times and Korean terms are all that stays in Latin letters.
      const text = await page.locator('main').innerText()
      const khmerLetters = text.match(/\p{Script=Khmer}/gu)?.length ?? 0
      const latinLetters = text.match(/\p{Script=Latin}/gu)?.length ?? 0
      expect(khmerLetters / (khmerLetters + latinLetters), `share of Khmer letters on ${khmer}`).toBeGreaterThan(0.6)

      const address = (path: string) => new URL(path, SITE).href.replace(/\/$/, '')
      for (const path of [english, khmer]) {
        const html = await (await request.get(path)).text()
        for (const [language, target] of [
          ['en', english],
          ['km', khmer],
          ['x-default', english],
        ]) {
          const tag = html.match(new RegExp(`<link rel="alternate" hrefLang="${language}" href="([^"]+)"`, 'i'))
          expect(tag?.[1].replace(/\/$/, ''), `${path} names its ${language} address`).toBe(address(target))
        }
      }
    })
  }
})

test.describe('moving between the languages', () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })

  test('the language menu goes to the other address, and links stay in Khmer', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page, { lang: 'en' })
    await page.goto('/pricing')
    await expect(languageButton(page)).toHaveAttribute('aria-label', IN_ENGLISH)

    await languageButton(page).click()
    await page.locator('header button[lang="km"]').click()
    await expect(page).toHaveURL('/km/pricing')
    await expect(page.locator('html')).toHaveAttribute('lang', 'km')
    await expect(languageButton(page)).toHaveAttribute('aria-label', IN_KHMER)

    // A Khmer reader's links lead to Khmer addresses, and the menu marks the page they are on.
    await page.locator('footer a[href="/km/faq"]').first().click()
    await expect(page).toHaveURL('/km/faq')
    await expect(page.locator('html')).toHaveAttribute('lang', 'km')

    await languageButton(page).click()
    await page.locator('header button[lang="en"]').click()
    await expect(page).toHaveURL('/faq')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('footer a[href="/km/faq"]')).toHaveCount(0)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('the language menu never uses the Khmer address of the page before', async ({ page }) => {
    // The page changes a moment before its <head> does. On a busy phone the menu can be used in between, so this puts
    // the previous article's line there by hand.
    await setPrefs(page)
    const leftOver = (address: string) =>
      page.evaluate((href) => {
        // A page's own line is changed, never removed: React still holds it and stops with an error when it is gone.
        const own = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="km"]')
        const line = own ?? document.createElement('link')
        line.rel = 'alternate'
        line.hreflang = 'km'
        line.href = href
        if (!own) document.head.append(line)
      }, address)
    const chooseKhmer = async () => {
      await languageButton(page).click()
      await page.locator('header button[lang="km"]').click()
      await expect(page.locator('html')).toHaveAttribute('lang', 'km')
    }

    await page.goto('/library')
    await leftOver('/km/pricing')
    await chooseKhmer()
    await page.waitForTimeout(600)
    await expect(page, 'a page without a Khmer address stays where it is').toHaveURL('/library')

    await page.evaluate(() => localStorage.setItem('infinity_tkd_lang', 'en'))
    await page.goto('/pricing')
    await leftOver('/km/about')
    await chooseKhmer()
    await expect(page, 'a page with a Khmer address goes to its own').toHaveURL('/km/pricing')
  })

  test('a visitor from a search result reads Khmer at once, whatever language was saved', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page, { lang: 'en' })
    await page.goto('/km')
    await expect(page.locator('html')).toHaveAttribute('lang', 'km')
    await expect(languageButton(page)).toHaveAttribute('aria-label', IN_KHMER)
    await expect(page.locator('h1')).toHaveText(/\p{Script=Khmer}/u)
    expect(errors, errors.join('\n')).toEqual([])
  })
})

for (const width of [320, 390, 820, 1280]) {
  test(`no Khmer page scrolls sideways @${width}`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.setViewportSize({ width, height: 800 })
    await setPrefs(page, { lang: 'km' })
    for (const english of KHMER_PAGES) {
      await page.goto(khmerPath(english))
      expect(await overflowX(page), khmerPath(english)).toBeLessThanOrEqual(1)
    }
  })
}

for (const theme of ['light', 'dark'] as const) {
  for (const path of ['/km', '/km/about', '/km/contact', '/km/pricing', '/km/terms']) {
    test(`${path} passes the accessibility check (${theme})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await setPrefs(page, { lang: 'km', theme })
      await page.goto(path)
      await expect(languageButton(page)).toHaveAttribute('aria-label', IN_KHMER)
      await page.evaluate(axe.source)
      const violations = await page.evaluate(async () => {
        const axeApi = (window as unknown as { axe: typeof import('axe-core') }).axe
        const result = await axeApi.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
          resultTypes: ['violations'],
        })
        return result.violations.map((violation) => ({ rule: violation.id, nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(' ')) }))
      })
      expect(violations, JSON.stringify(violations, null, 2)).toEqual([])
    })
  }
}
