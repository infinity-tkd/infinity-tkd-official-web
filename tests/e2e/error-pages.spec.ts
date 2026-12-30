import { expect, test, type Page } from '@playwright/test'
import chinese from '@/data/words/errors.zh'
import khmer from '@/data/words/errors.km'
import korean from '@/data/words/errors.ko'
import { setPrefs } from './helpers'

/**
 * The error pages are downloaded only when there is an error (components/ErrorScreenLater.tsx). These tests make real
 * errors happen: a wrong address, a page that breaks, a frame around the page that breaks, and an error page that cannot
 * be fetched because the connection is gone.
 */
const LANGUAGES = { en: { '404': { title: 'Page Not Found' }, '500': { title: 'Something Went Wrong' } }, km: khmer, zh: chinese, ko: korean } as Record<string, Record<string, { title: string }>>

/** Makes one thing fail inside React, once, the first time a part of the page asks the browser for it. */
const breakOnce = (page: Page, what: 'the page' | 'the frame') =>
  page.addInitScript((which) => {
    let broken = false
    const fail = () => {
      broken = true
      throw new Error('made to fail by the test')
    }
    if (which === 'the page') {
      const Real = window.IntersectionObserver
      // The links on the page watch the screen too, with options and outside React. The logo (HeroLogoMotion) passes none.
      window.IntersectionObserver = new Proxy(Real, { construct: (target, args) => (broken || args.length > 1 ? Reflect.construct(target, args) : fail()) })
    } else {
      const real = window.addEventListener.bind(window)
      window.addEventListener = ((type: string, ...rest: [EventListener]) => (type === 'scroll' && !broken ? fail() : real(type, ...rest))) as typeof window.addEventListener
    }
  }, what)

const title = (page: Page) => page.getByRole('heading', { level: 1 })

for (const [lang, words] of Object.entries(LANGUAGES)) {
  test.describe(`error pages in ${lang}`, () => {
    test.beforeEach(async ({ page }) => setPrefs(page, { lang }))

    test('a wrong address', async ({ page }) => {
      const answer = await page.goto('/there-is-no-such-page')
      expect(answer?.status()).toBe(404)
      await expect(title(page)).toHaveText(words['404'].title)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('header').first()).toBeVisible()
    })

    test('a page that breaks', async ({ page }) => {
      await breakOnce(page, 'the page')
      await page.goto('/')
      await expect(title(page)).toHaveText(words['500'].title)
      // The menu stays, and trying again brings the page back.
      await expect(page.locator('header').first()).toBeVisible()
      await page.getByRole('main').getByRole('button').first().click()
      await expect(page.locator('.hero-mark')).toBeVisible()
    })

    test('the frame around the page breaks', async ({ page }) => {
      await breakOnce(page, 'the frame')
      await page.goto('/terms')
      await expect(title(page)).toHaveText(words['500'].title)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
    })
  })
}

test('without a connection the error page still says something', async ({ page }) => {
  await setPrefs(page, {})
  await breakOnce(page, 'the page')
  // The error page's own file is the one with this sentence in it.
  await page.route(/_next\/static\/chunks\/.*\.js/, async (route) => {
    const answer = await route.fetch()
    const body = await answer.text()
    return body.includes('Check the address, or start again from the home page') ? route.abort() : route.fulfill({ response: answer, body })
  })
  await page.goto('/')
  await expect(title(page)).toHaveText('The page could not load')
  await expect(page.getByRole('button', { name: 'Try Again' })).toBeVisible()
  // Files may still be on their way when the test ends.
  await page.unrouteAll({ behavior: 'ignoreErrors' })
})

test('no ordinary page downloads the error page', async ({ page }) => {
  const found: string[] = []
  page.on('response', async (answer) => {
    if (!/_next\/static\/chunks\/.*\.js/.test(answer.url())) return
    if ((await answer.text().catch(() => '')).includes('Check the address, or start again from the home page')) found.push(answer.url())
  })
  await page.goto('/')
  await page.goto('/pricing')
  await page.waitForLoadState('networkidle')
  expect(found).toEqual([])
})