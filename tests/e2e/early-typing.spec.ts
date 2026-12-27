import { expect, test, type Page } from '@playwright/test'
import { setPrefs } from './helpers'

/**
 * A page shows its fields before its scripts are ready. What a visitor types or chooses in that moment used to stay on
 * the screen while the page knew nothing of it: a search found everything, and a form sent the choice it started with
 * (lib/earlyTyping.ts).
 */

/** Holds back the page's scripts until `arrive()` is called, like a slow connection does. */
async function holdScripts(page: Page) {
  let arrive = () => {}
  const arrived = new Promise<void>((resolve) => {
    arrive = resolve
  })
  await page.route('**/_next/static/**/*.js*', async (route) => {
    await arrived
    await route.continue().catch(() => undefined) // the page was closed meanwhile
  })
  return arrive
}

const searchBox = (page: Page) => page.locator('main').locator('input[type="text"], input[type="search"]').first()
const mainText = (page: Page) => page.locator('main').first().innerText()

test.describe('words typed before the page is ready', () => {
  for (const [path, word] of [
    ['/library', 'Koryo'],
    ['/library/poomsae', 'Koryo'],
    ['/library/kicking-fundamentals', 'hook'],
    ['/library/kicking-advanced', '540'],
    ['/library/hosinsul', 'wrist'],
    ['/library/history', '1955'],
    ['/academy', 'kids'],
    ['/achievements', 'no such result'],
  ] as const) {
    test(`the search on ${path} uses them`, async ({ page, context }) => {
      await setPrefs(page)
      const search = searchBox(page)
      const arrive = await holdScripts(page)
      await page.goto(path, { waitUntil: 'commit' })
      await search.fill(word)
      const everything = await mainText(page)
      arrive()

      // The same words, typed when the page was long ready.
      const other = await context.newPage()
      await setPrefs(other)
      await other.goto(path)
      await other.waitForLoadState('networkidle')
      await searchBox(other).fill(word)
      await expect.poll(() => mainText(other), { message: 'the search changes the page' }).not.toBe(everything)

      await expect.poll(async () => (await mainText(page)) === (await mainText(other)), { message: 'both pages found the same' }).toBe(true)
      await expect(search).toHaveValue(word)
    })
  }

  for (const [path, endpoint, typed] of [
    ['/contact', '/api/contact', { name: 'Test Student', reach: '012 345 678', email: 'student@example.com', branch: 'Olympic Branch', subject: 'gear', message: 'Do you have a uniform in size 110?' }],
    ['/incubator', '/api/incubator', { studentName: 'Test Student', beltRank: 'Green Belt', phone: '+855 12 345 678', email: 'student@example.com', summary: 'A free beginner class for the children in my school.' }],
    ['/join-team', '/api/join-team', { name: 'Master Test', phone: '+855 12 345 678', email: 'coach@example.com', whyJoin: 'Fifteen years of coaching poomsae at club and national level.' }],
  ] as const) {
    test(`the form on ${path} sends them`, async ({ page }) => {
      await setPrefs(page)
      let sent = ''
      await page.route(`**${endpoint}`, async (route) => {
        sent = route.request().postData() ?? ''
        await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' })
      })
      const arrive = await holdScripts(page)
      await page.goto(path, { waitUntil: 'commit' })
      for (const [key, value] of Object.entries(typed)) {
        const field = page.locator(`form [data-field="${key}"]`)
        if (await field.evaluate((element) => element instanceof HTMLSelectElement)) await field.selectOption(value)
        else await field.fill(value)
      }
      const send = page.locator('form button[type="submit"]')
      await expect(send, 'sending now would reload the page and lose everything').toBeDisabled()
      arrive()
      await send.click()
      await expect.poll(() => sent).not.toBe('')
      for (const [key, value] of Object.entries(typed)) expect(sent, key).toContain(key === 'subject' ? 'Uniforms and gear' : value)
    })
  }
})

test.describe('a subject and branch chosen by hand', () => {
  const branch = (page: Page) => page.locator('#contact-branch')
  const subject = (page: Page) => page.locator('#contact-subject')

  // A link such as "Book Free Trial" chooses the subject. That must not undo what the visitor chooses afterwards.
  for (const [language, address] of [
    ['ko', /\/contact\?/],
    ['km', /\/km\/contact\?/],
  ] as const) {
    test(`stay when the visitor changes the language (${language})`, async ({ page }) => {
      await setPrefs(page)
      await page.goto('/contact?subject=Free%20Trial%20Booking&branch=olympic')
      await expect(subject(page)).toHaveValue('trial')
      await expect(branch(page)).toHaveValue('Olympic Branch')
      await subject(page).selectOption('gear')
      await branch(page).selectOption('Either branch')
      await page.locator('header').getByRole('button', { name: /Select language/ }).and(page.locator(':visible')).click()
      await page.locator(`header button[lang="${language}"]`).and(page.locator(':visible')).click()
      await expect(page).toHaveURL(address)
      await expect(page.locator('html')).toHaveAttribute('lang', language)
      await expect(subject(page)).toHaveValue('gear')
      await expect(branch(page)).toHaveValue('Either branch')
    })
  }

  test('another link on the site chooses again', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await setPrefs(page)
    await page.goto('/contact?subject=Private%20Lessons')
    await expect(subject(page)).toHaveValue('private')
    // The browser's own "back" to an earlier contact link is such a move.
    await page.goto('/contact?subject=Free%20Trial%20Booking')
    await expect(subject(page)).toHaveValue('trial')
    await page.goBack()
    await expect(subject(page)).toHaveValue('private')
  })
})
