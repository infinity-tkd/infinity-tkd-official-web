import { expect, test, type Page } from '@playwright/test'
import { DOJANG_VISIT } from '../../data/dojangVisit'
import khmer from '@/data/words/dojangVisit.km'
import { setPrefs, trackErrors } from './helpers'

// What the academy learns about where people come from (docs/measuring-results.md), and the fuller dojang pages.

/** Fills in the contact form and returns what the page sends. Nothing reaches the academy. */
async function sendContactForm(page: Page) {
  let sent: Record<string, unknown> = {}
  await page.route('**/api/contact', async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { success: true } })
  })
  await page.locator('#contact-name').fill('Test Student')
  await page.locator('#contact-reach').fill('012 345 678')
  await page.locator('#contact-message').fill('Hello, I would like to book a free trial class.')
  await page.locator('form button[type="submit"]').click()
  await expect.poll(() => sent.name).toBe('Test Student')
  return sent
}

test.describe('where a message came from', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('an advertisement is remembered from the first page to the booking form', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/pricing?utm_source=ig&utm_medium=paid&utm_campaign=kids_january&fbclid=PersonalClick123')
    await page.locator('main a[href="/free-class"]').first().click()
    await expect(page).toHaveURL(/\/free-class/)
    let sent: Record<string, unknown> = {}
    await page.route('**/api/contact', async (route) => {
      sent = route.request().postDataJSON()
      await route.fulfill({ json: { success: true } })
    })
    await page.locator('form [data-field="age"][value="7-11"]').check()
    await page.locator('#free-class-name').fill('Test Student')
    await page.locator('#free-class-reach').fill('012 345 678')
    await page.locator('#free-class-heard').selectOption('Friend or family')
    await page.locator('form button[type="submit"]').click()
    await expect.poll(() => sent.name).toBe('Test Student')
    expect(sent.cameFrom).toBe('Instagram, paid, kids january')
    expect(sent.heard).toBe('Friend or family')
    expect(JSON.stringify(sent)).not.toContain('PersonalClick123')
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('nothing about the visit is written to the visitor\'s device', async ({ page, context }) => {
    await setPrefs(page)
    await page.goto('/?utm_source=fb&utm_campaign=secret_word&fbclid=PersonalClick123')
    await page.waitForTimeout(500)
    const stored = await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }))
    expect(stored).not.toMatch(/secret_word|secret word|PersonalClick/)
    expect(JSON.stringify(await context.cookies())).not.toMatch(/secret|PersonalClick/)
  })

  test('the question is optional, and an ordinary visit sends nothing extra', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/contact')
    const sent = await sendContactForm(page)
    expect(sent.heard).toBe('')
    expect(sent.cameFrom).toBe('')
  })

  test('the answer stays when the visitor changes to Khmer', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/contact?utm_source=fb')
    await page.locator('#contact-heard').selectOption('TikTok')
    await page.locator('header').getByRole('button', { name: /Select language/ }).and(page.locator(':visible')).click()
    await page.locator('header button[lang="km"]').click()
    await expect(page).toHaveURL(/\/km\/contact/)
    await expect(page.locator('#contact-heard')).toHaveValue('TikTok')
    const sent = await sendContactForm(page)
    expect(sent.cameFrom).toBe('Facebook')
  })

  test('the counter is not asked for outside the live website', async ({ page }) => {
    const asked: string[] = []
    page.on('request', (request) => request.url().includes('/_vercel/') && asked.push(request.url()))
    await page.goto('/')
    await page.waitForTimeout(800)
    expect(asked).toEqual([])
  })
})

test.describe('the dojang pages before a first visit', () => {
  const pages = [
    { path: '/locations/kouk-khleang-sen-sok', id: 'kouk-khleang-branch' },
    { path: '/locations/olympic-stadium', id: 'olympic-branch' },
  ] as const

  for (const { path, id } of pages) {
    for (const [language, address] of [['en', path], ['km', `/km${path}`]] as const) {
      test(`${address} answers the questions in its first HTML`, async ({ request }) => {
        const html = await (await request.get(address)).text()
        const copy = language === 'km' ? khmer : DOJANG_VISIT.en
        for (const note of [...copy.notes[id], ...copy.first]) expect(html, note.title).toContain(note.title)
        expect(html).not.toMatch(/\{(classes|phone)\}/)
        const article = '/blog/what-to-expect-at-your-first-taekwondo-class'
        expect(html).toContain(`href="${language === 'km' ? '/km' : ''}${article}"`)
      })
    }
  }

  test('each dojang page shows our own photo of that place', async ({ page }) => {
    await setPrefs(page)
    for (const [path, place] of [
      ['/locations/olympic-stadium', /National Olympic Stadium/],
      ['/locations/kouk-khleang-sen-sok', /Kouk Khleang/],
    ] as const) {
      await page.goto(path)
      const figure = page.locator('main figure')
      await expect(figure.getByRole('img')).toHaveAttribute('alt', place)
      // Our own photos need no licence line.
      await expect(figure.locator('figcaption')).toHaveCount(0)
    }
  })
})
