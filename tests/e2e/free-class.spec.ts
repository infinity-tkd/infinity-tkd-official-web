import { expect, test, type Page } from '@playwright/test'
import { FREE_CLASS_COPY } from '../../data/freeClassCopy'
import khmer from '@/data/words/freeClass.km'
import { setPrefs, trackErrors } from './helpers'

/** Booking a free class (app/free-class): the way from a button anywhere on the site to a request the academy can answer. */

const age = (page: Page, id: string) => page.locator(`form [data-field="age"][value="${id}"]`)
const branch = (page: Page, id: string) => page.locator(`form [data-field="branch"][value="${id}"]`)
const day = (page: Page) => page.locator('#free-class-day')
const time = (page: Page) => page.locator('#free-class-time')
const submit = (page: Page) => page.locator('form button[type="submit"]')
const problem = (page: Page) => page.locator('form [role="alert"]')

/** Answers in place of the academy's server and keeps what the page sent. Nothing leaves the computer. */
async function academy(page: Page, status = 200) {
  const requests: Record<string, string>[] = []
  await page.route('**/api/contact', async (route) => {
    requests.push(route.request().postDataJSON())
    await route.fulfill({ status, json: status === 200 ? { success: true } : { error: 'Delivery failed.' } })
  })
  return requests
}

test.describe('booking a free class', () => {
  for (const [device, viewport] of Object.entries({ phone: { width: 390, height: 844 }, computer: { width: 1280, height: 800 } })) {
    test(`a parent picks, sends and learns what happens next (${device})`, async ({ page }) => {
      const errors = trackErrors(page)
      const requests = await academy(page)
      await page.setViewportSize(viewport)
      await setPrefs(page)
      await page.goto('/')
      await page.locator('main').getByRole('link', { name: 'Book a free class' }).first().click()
      await expect(page).toHaveURL('/free-class')

      await age(page, '7-11').check()
      await expect(time(page), 'a time needs a day').toBeDisabled()
      await branch(page, 'olympic-branch').check()
      await expect(day(page).locator('option')).toHaveText(['Any day', 'Saturday', 'Sunday'])
      await day(page).selectOption('Saturday')
      await time(page).selectOption({ index: 1 })
      await page.locator('#free-class-name').fill('Sok Dara')
      await page.locator('#free-class-reach').fill('012 345 678')
      await page.locator('#free-class-note').fill('She is shy with new people.')
      await submit(page).click()

      await expect(page.getByRole('heading', { name: FREE_CLASS_COPY.en.nextTitle })).toBeVisible()
      await expect(submit(page)).toHaveCount(0)
      expect(requests).toHaveLength(1)
      expect(requests[0]).toMatchObject({
        name: 'Sok Dara',
        reach: '012 345 678',
        student: '7-11',
        branchId: 'olympic-branch',
        branch: 'Olympic Branch',
        day: 'Saturday',
        subject: 'Free trial class',
        message: 'She is shy with new people.',
      })
      expect(requests[0].time).toMatch(/^0?9:00 AM/)
      await expect(page.locator('main a[href="/locations/olympic-stadium"]')).toBeVisible()
      expect(errors).toEqual([])
    })
  }

  test('a class in the timetable is already chosen on the form', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/free-class?branch=kouk-khleang&day=saturday&time=09:30')
    await expect(branch(page, 'kouk-khleang-branch')).toBeChecked()
    await expect(day(page)).toHaveValue('Saturday')
    await expect(time(page)).toHaveValue(/^0?9:30 AM/)
    // Another dojang without that class: the time is asked again, never sent by mistake.
    await branch(page, 'olympic-branch').check()
    await expect(day(page)).toHaveValue('Saturday')
    await expect(time(page)).toHaveValue('')
  })

  test('the choices stay when the visitor changes to Khmer', async ({ page }) => {
    await setPrefs(page)
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/free-class?branch=olympic')
    await age(page, '12-17').check()
    await page.locator('#free-class-name').fill('Sokha')
    await page.locator('header').getByRole('button', { name: /Select language/ }).and(page.locator(':visible')).click()
    await page.locator('header button[lang="km"]').and(page.locator(':visible')).click()
    await expect(page).toHaveURL(/\/km\/free-class/)
    await expect(age(page, '12-17')).toBeChecked()
    await expect(branch(page, 'olympic-branch')).toBeChecked()
    await expect(page.locator('#free-class-name')).toHaveValue('Sokha')
    await expect(submit(page)).toHaveText(khmer.send)
  })

  test('the chat buttons carry the same choices', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/free-class?branch=olympic&day=sunday&time=09:00&age=18-plus')
    await expect(time(page)).not.toHaveValue('')
    for (const [name, host] of [
      ['WhatsApp', 'wa.me'],
      ['Telegram', 't.me'],
    ]) {
      const href = await page.locator('form').getByRole('link', { name }).getAttribute('href')
      const url = new URL(href ?? '')
      expect(url.host).toBe(host)
      const text = url.searchParams.get('text') ?? ''
      expect(text).toContain('Adult, 18 or older')
      expect(text).toContain('Olympic Branch')
      expect(text).toContain('Sunday')
      expect(text).not.toMatch(/[{}]/)
    }
  })

  test('what goes wrong is said beside the button, and nothing typed is lost', async ({ page }) => {
    const requests = await academy(page, 503)
    await setPrefs(page, { lang: 'km' })
    await page.goto('/free-class')
    await expect(submit(page)).toHaveText(khmer.send)
    await age(page, '4-6').check()
    await page.locator('#free-class-name').fill('សុខា')
    await page.locator('#free-class-reach').fill('123')
    await submit(page).click()
    await expect(problem(page)).toContainText('លេខទូរស័ព្ទ ឬឈ្មោះ Telegram')
    expect(requests).toHaveLength(0)
    await page.locator('#free-class-reach').fill('@sokha_dara')
    await submit(page).click()
    await expect.poll(() => requests.length).toBe(1)
    await expect(problem(page)).toHaveText(/\p{Script=Khmer}/u)
    await expect(page.locator('#free-class-name')).toHaveValue('សុខា')
    await expect(age(page, '4-6')).toBeChecked()
  })

  test('works with the keyboard alone', async ({ page }) => {
    const requests = await academy(page)
    await setPrefs(page)
    await page.goto('/free-class')
    await expect(submit(page)).toBeEnabled()
    await age(page, '4-6').focus()
    await page.keyboard.press('ArrowDown')
    await expect(age(page, '7-11')).toBeChecked()
    await page.keyboard.press('Tab')
    await expect(branch(page, '')).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(day(page)).toBeFocused()
    await page.locator('#free-class-name').fill('Test')
    await page.locator('#free-class-reach').fill('012 345 678')
    await page.keyboard.press('Enter')
    await expect.poll(() => requests.length).toBe(1)
    expect(requests[0]).toMatchObject({ student: '7-11', branchId: '', branch: 'Either branch', day: '', time: '' })
  })

  test('choices made before the page is ready are kept', async ({ page }) => {
    const requests = await academy(page)
    await setPrefs(page)
    let arrive = () => {}
    const arrived = new Promise<void>((resolve) => {
      arrive = resolve
    })
    await page.route('**/_next/static/**/*.js*', async (route) => {
      await arrived
      await route.continue().catch(() => undefined)
    })
    // The link asks for the other dojang: what the visitor chose by hand wins.
    await page.goto('/free-class?branch=kouk-khleang', { waitUntil: 'commit' })
    await age(page, '12-17').check()
    await branch(page, 'olympic-branch').check()
    await day(page).selectOption('Sunday')
    await page.locator('#free-class-name').fill('Early Bird')
    await page.locator('#free-class-reach').fill('@early_bird')
    await expect(submit(page)).toBeDisabled()
    arrive()
    await submit(page).click()
    await expect.poll(() => requests.length).toBe(1)
    expect(requests[0]).toMatchObject({ student: '12-17', branchId: 'olympic-branch', day: 'Sunday', name: 'Early Bird' })
  })
})

test('every "free class" button leads to the booking page', async ({ page }) => {
  await setPrefs(page)
  for (const path of ['/', '/programs/adult-taekwondo', '/programs/teen-taekwondo', '/locations/olympic-stadium', '/blog', '/contact', '/pricing']) {
    await page.goto(path)
    expect(await page.locator('a[href*="/free-class"]').count(), path).toBeGreaterThan(0)
    expect(await page.locator('a[href*="/contact?subject=Free"], a[href*="/contact?subject=Trial"]').count(), path).toBe(0)
  }
})

test('on a phone the contact page starts with the quick ways, then the form, then the addresses', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await setPrefs(page)
  await page.goto('/contact')
  const top = async (selector: string) => (await page.locator(selector).first().boundingBox())?.y ?? -1
  const [book, form, address] = [await top('main a[href="/free-class"]'), await top('main form'), await top('main a[href^="tel:"]')]
  expect(book).toBeGreaterThan(0)
  expect(form).toBeGreaterThan(book)
  expect(address).toBeGreaterThan(form)
})
