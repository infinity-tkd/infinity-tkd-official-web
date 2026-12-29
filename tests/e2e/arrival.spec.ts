import { expect, test, type Page } from '@playwright/test'
import { libraryCategoriesMeta } from '../../data/library/categories'
import { poomsaeItems } from '../../data/library/poomsae/poomsae'
import { setPrefs, trackErrors } from './helpers'

/** Adds up how far the page moves under the reader's eyes (Cumulative Layout Shift; Google asks for 0.1 or less). */
async function watchJumps(page: Page) {
  await page.addInitScript(() => {
    const store = window as unknown as { jumped: number }
    store.jumped = 0
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
        if (!entry.hadRecentInput) store.jumped += entry.value
      }
    }).observe({ type: 'layout-shift', buffered: true })
  })
}

const main = (page: Page) => page.locator('main').first()

test.describe('a returning visitor who reads another language', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  // The pages that moved most before the words changed unseen: 0.27, 0.14 and 0.26.
  const cases = [
    ['km', '/blog'],
    ['km', '/about/facts'],
    ['zh', '/library/poomsae/taegeuk-1-il-jang'],
    ['ko', '/library/poomsae/taegeuk-1-il-jang'],
  ]
  for (const [lang, path] of cases) {
    test(`${path} does not jump when it changes to ${lang}`, async ({ page }) => {
      const errors = trackErrors(page)
      await setPrefs(page, { lang })
      await watchJumps(page)
      await page.goto(path)
      await expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${lang}`))
      await expect(main(page)).toHaveCSS('opacity', '1')
      await page.waitForTimeout(500)
      expect(await page.evaluate(() => (window as unknown as { jumped: number }).jumped)).toBeLessThan(0.1)
      expect(errors).toEqual([])
    })
  }

  test('a language that cannot be loaded leaves the page as it was, in full view', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/pricing')
    await expect(page.locator('h1')).toBeVisible()
    const visible = page.locator(':visible')
    await page.locator('header').getByRole('button', { name: /select language/i }).and(visible).tap()
    const korean = page.locator('header button[lang="ko"]').and(visible)
    await expect(korean).toBeVisible()
    // Every script asked for from now on fails, as on a lost connection. Each language is a script of its own.
    await page.route('**/_next/static/**/*.js*', (route) => route.abort())
    await korean.click()
    await page.waitForTimeout(600)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('html')).not.toHaveAttribute('data-language-arriving')
    await expect(main(page)).toHaveCSS('opacity', '1')
  })
})

test.describe('Library links', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('fetch a lesson when someone means it, not when they scroll past', async ({ page }) => {
    const early: string[] = []
    page.on('request', (request) => {
      const url = new URL(request.url())
      if (url.searchParams.has('_rsc') && url.pathname.startsWith('/library')) early.push(url.pathname)
    })
    await setPrefs(page)
    await page.goto('/library')
    const last = page.locator('main a[href^="/library/"]').last()
    await last.scrollIntoViewIfNeeded()
    await page.waitForTimeout(800)
    expect(early).toEqual([])

    const href = await last.getAttribute('href')
    await last.hover()
    await expect.poll(() => early.includes(href!)).toBe(true)
  })
})

test.describe('the Library front page', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  const lesson = poomsaeItems[0]
  const card = (page: Page) => page.getByRole('button', { name: `Quick view: ${lesson.name}` })
  /** The page starts with the nine topics; the cards of single techniques come with "Show all" or a search. */
  const openList = async (page: Page) => {
    await expect(card(page)).toHaveCount(0)
    const showAll = page.getByRole('button', { name: /^Show all \d+ techniques$/ })
    await expect(async () => {
      // Gone once the list is open, which can take longer than one try on a busy computer.
      if (await showAll.isVisible()) await showAll.tap({ timeout: 2000 })
      await expect(card(page)).toBeVisible({ timeout: 1500 })
    }).toPass({ timeout: 20_000 })
  }

  test('starts with the nine topics, each a link to its own page', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/library')
    for (const { id } of libraryCategoriesMeta) await expect(page.locator(`main a[href="/library/${id}"]`).first(), id).toBeVisible()
  })

  test('fetches the whole lesson when its card is opened, not before', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/library')
    await openList(page)
    await card(page).scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)
    const texts = await page.evaluate(async () => {
      const files = performance.getEntriesByType('resource').map((entry) => entry.name).filter((name) => /_next\/static\/.*\.js/.test(name))
      return Promise.all(files.map((file) => fetch(file).then((answer) => answer.text())))
    })
    const drill = lesson.commonMistakes[0].slice(0, 30)
    expect(texts.some((text) => text.includes(drill)), 'the full lessons are not here yet').toBe(false)

    await card(page).tap()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toContainText(lesson.name)
    await expect(dialog, 'the steps arrive in the open dialog').toContainText(lesson.steps[0])
    expect(errors).toEqual([])
  })

  test('without a connection a card still opens, with the way to its lesson', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/library')
    await openList(page)
    await card(page).scrollIntoViewIfNeeded()
    await page.route('**/_next/static/**/*.js*', (route) => route.abort())
    await card(page).tap()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toContainText(lesson.name)
    await page.waitForTimeout(600)
    await expect(dialog.locator(`a[href="/library/${lesson.category}/${lesson.slug}"]`)).toBeVisible()
  })

  test('the search still looks inside the lessons', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/library')
    // Words from a detail that the card itself does not show.
    await page.getByRole('textbox', { name: 'Search the library' }).fill(lesson.keyDetails[0].slice(0, 40))
    await expect(card(page)).toBeVisible()
    await expect(page.getByRole('button', { name: /^Quick view/ }), 'the other lessons are gone').toHaveCount(1)
  })
})

test.describe('groups of choices', () => {
  // A group of buttons where one looks chosen has to say so as well: colour alone means nothing to a screen reader.
  const SAYS_SO = ['aria-pressed', 'aria-selected', 'aria-checked', 'aria-current', 'aria-expanded']
  for (const path of [
    '/academy',
    '/library/poomsae',
    '/library/kicking-fundamentals',
    '/library/kicking-advanced',
    '/library/hosinsul',
    '/library/history',
    '/library/competition-rules',
    '/library/stances',
  ]) {
    test(`${path} says which one is chosen`, async ({ page }) => {
      await setPrefs(page)
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      const silent = await main(page).evaluate((root, marks) => {
        const groups = new Set<string>()
        for (const parent of new Set([...root.querySelectorAll('button')].map((button) => button.parentElement!))) {
          const buttons = [...parent.children].filter((child) => child.tagName === 'BUTTON')
          if (buttons.length < 2 || new Set(buttons.map((button) => button.className)).size !== 2) continue
          if (buttons.some((button) => marks.some((mark) => button.hasAttribute(mark)))) continue
          groups.add(buttons.map((button) => button.textContent?.trim().slice(0, 24)).join(' / '))
        }
        return [...groups]
      }, SAYS_SO)
      expect(silent).toEqual([])
    })
  }
})
