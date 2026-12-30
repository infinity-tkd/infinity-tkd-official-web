import { expect, test, type Page } from '@playwright/test'
import { KIDS_CLASS_TIMES, dojangBranches } from '../../data/locations'
import { readableTime } from '../../lib/classTime'
import { classTimesForChildren } from '../../lib/freeClass'
import { overflowX, setPrefs, trackErrors } from './helpers'

/**
 * Three pages that were hard to use on a phone: prices (it was eleven screens long), the academy (two rows of filters
 * and a search stood before the first course) and the kids page (no photo, and children's classes hidden in the list).
 */
const PHONE = { width: 390, height: 844 }
const LANGUAGES = ['en', 'km', 'zh', 'ko'] as const

const open = async (page: Page, path: string, lang: (typeof LANGUAGES)[number] = 'en') => {
  await setPrefs(page, { lang })
  await page.goto(path)
  await expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${lang}`))
}

/** The height that nothing covers: down to the bar at the bottom of a phone. */
const freeHeight = (page: Page) =>
  page.evaluate(() => {
    const bar = [...document.querySelectorAll('nav')].find((nav) => getComputedStyle(nav).position === 'fixed' && nav.getBoundingClientRect().top > innerHeight / 2)
    return bar ? bar.getBoundingClientRect().top : innerHeight
  })

test.describe('the prices page on a phone', () => {
  test.use({ viewport: PHONE })

  for (const lang of LANGUAGES) {
    test(`is about six screens long in ${lang}`, async ({ page }) => {
      await open(page, '/pricing', lang)
      const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight)
      expect(screens).toBeLessThan(6.5)
    })
  }

  test('keeps every detail in a fold-out that opens with a tap and with the keyboard', async ({ page }) => {
    await open(page, '/pricing')
    for (const [title, inside] of [
      ['Compete in Cambodia and abroad', 'National competitions'],
      ['A full training transcript', 'Coach assessments'],
      ['Your student app, your whole journey', 'What should I practise today?'],
    ]) {
      const button = page.locator('main').getByRole('button', { name: title })
      const detail = page.locator('main').getByText(inside, { exact: true })
      await expect(button).toHaveAttribute('aria-expanded', 'false')
      await expect(detail, 'folded: not to be read or reached').toBeHidden()
      await button.click()
      await expect(detail).toBeVisible()
      await button.press('Enter')
      await expect(detail).toBeHidden()
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    }
  })

  test('is open and complete without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: PHONE, ignoreHTTPSErrors: true })
    const page = await context.newPage()
    await page.goto('/pricing')
    for (const inside of ['National competitions', 'Coach assessments', 'What should I practise today?']) {
      await expect(page.locator('main').getByText(inside, { exact: true })).toBeVisible()
    }
    await context.close()
  })

  for (const path of ['/pricing', '/km/pricing']) {
    test(`leads from the two days to the full timetable (${path})`, async ({ page }) => {
      await setPrefs(page, { lang: path.startsWith('/km') ? 'km' : 'en' })
      await page.goto(path)
      await page.locator('main a[href$="/academy#timetable"]').click()
      await expect(page).toHaveURL(/\/academy#timetable$/)
      // The timetable itself, with the times of the data, at the top of the screen.
      await expect(page.locator('#academy-views button[aria-pressed="true"]')).toHaveCount(1)
      await expect(page.locator('main').getByText(readableTime(KIDS_CLASS_TIMES[0])).filter({ visible: true }).first()).toBeInViewport()
    })
  }
})

test('the prices page has no fold-outs on a wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await open(page, '/pricing')
  await expect(page.locator('main').getByRole('button', { name: 'A full training transcript' })).toHaveCount(0)
  await expect(page.locator('main').getByText('Coach assessments', { exact: true })).toBeVisible()
  // The app section stands on the same edges as the cards above it.
  const left = (selector: string) => page.locator(selector).first().evaluate((element) => element.getBoundingClientRect().left)
  expect(await left('#student-app')).toBe(await left('[data-payment]'))
})

test.describe('the academy page on a phone', () => {
  for (const lang of LANGUAGES) {
    for (const viewport of [PHONE, { width: 320, height: 640 }]) {
      test(`has one row that is never cut off, in ${lang} at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await open(page, '/academy', lang)
        const row = await page.locator('#academy-views button').evaluateAll((buttons) =>
          buttons.map((button) => ({
            top: Math.round(button.getBoundingClientRect().top),
            right: button.getBoundingClientRect().right,
            height: button.getBoundingClientRect().height,
            cut: button.scrollWidth > button.clientWidth + 1,
          }))
        )
        expect(row).toHaveLength(5)
        expect(new Set(row.map(({ top }) => top)).size, 'one row').toBe(1)
        expect(row.every(({ cut, height, right }) => !cut && height >= 44 && right <= viewport.width), JSON.stringify(row)).toBe(true)
        expect(await overflowX(page)).toBeLessThanOrEqual(0)
        // The first course stands on the first screen: with its name on an ordinary phone, with its photo on the smallest.
        const free = await freeHeight(page)
        const course = viewport.width === PHONE.width ? page.locator('main .group h2, main .group h3').first() : page.locator('main img').first()
        expect((await course.boundingBox())!.y).toBeLessThan(free - 40)
      })
    }
  }

  test('opens the search ready to type, and forgets it when it closes', async ({ page }) => {
    const errors = trackErrors(page)
    await page.setViewportSize(PHONE)
    await open(page, '/academy')
    const courses = page.locator('main').getByRole('button', { name: /see the course/i })
    const all = await courses.count()
    const button = page.getByRole('button', { name: 'Search courses' })
    const box = page.getByRole('textbox', { name: 'Search courses' })
    await expect(box).toBeHidden()
    await button.click()
    await expect(box).toBeFocused()
    await expect(box).toBeInViewport()
    await box.fill('hosinsul')
    await expect.poll(() => courses.count()).toBeLessThan(all)
    await button.click()
    await expect(box).toBeHidden()
    await expect.poll(() => courses.count()).toBe(all)
    expect(errors).toEqual([])
  })

  for (const [link, words] of [
    ['courses', 'Courses'],
    ['ages', 'Ages'],
    ['belts', 'Belts'],
    ['timetable', 'Times'],
  ]) {
    test(`a link to #${link} opens that part`, async ({ page }) => {
      await page.setViewportSize(PHONE)
      await open(page, `/academy#${link}`)
      await expect(page.locator('#academy-views button[aria-pressed="true"]')).toHaveText(new RegExp(`^${words}`))
    })
  }

  test('keeps the full names, the filters and the search in sight on a wide screen', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await open(page, '/academy')
    await expect(page.locator('#academy-views').getByRole('button', { name: 'Class Timetable' })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Search courses' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Search courses' })).toBeHidden()
  })
})

test.describe('the kids page', () => {
  test.use({ viewport: PHONE })

  test("shows the children's classes first, with the times of the timetable", async ({ page }) => {
    await open(page, '/programs/kids-taekwondo')
    const text = await page.locator('main').innerText()
    const only = text.indexOf('Classes for children only')
    const shared = text.indexOf('Classes for all ages')
    expect(only).toBeGreaterThan(0)
    expect(shared).toBeGreaterThan(only)
    for (const slot of KIDS_CLASS_TIMES) expect(text.slice(only, shared)).toContain(readableTime(slot))
    const others = dojangBranches.flatMap((branch) => classTimesForChildren(branch.id).allAges.flatMap(({ slots }) => slots))
    for (const slot of others) expect(text.slice(shared)).toContain(readableTime(slot))
  })

  for (const path of ['/programs/kids-taekwondo', '/km/programs/kids-taekwondo']) {
    test(`has two photos with a line each, and neither is called a class of children (${path})`, async ({ page }) => {
      await setPrefs(page, { lang: path.startsWith('/km') ? 'km' : 'en' })
      await page.goto(path)
      const photos = page.locator('main figure')
      await expect(photos).toHaveCount(2)
      for (const photo of await photos.all()) {
        await photo.scrollIntoViewIfNeeded()
        const image = photo.locator('img')
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true)
        const words = `${await image.getAttribute('alt')} ${await photo.innerText()}`
        expect(words).not.toMatch(/our (students|kids|children)|kids.? class/i)
        expect((await photo.innerText()).trim().length).toBeGreaterThan(10)
      }
      if (path.startsWith('/km')) await expect(photos.first()).toContainText(/\p{Script=Khmer}/u)
    })
  }
})
