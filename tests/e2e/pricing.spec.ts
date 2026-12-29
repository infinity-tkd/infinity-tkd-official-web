import { readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, test, type Page } from '@playwright/test'
import { overflowX, setPrefs, trackErrors } from './helpers'
import type { Membership } from '../../data/pricing'
import { dollars, membershipPrices } from '../../lib/membership'

/**
 * The membership page and the offer on the home page. The prices are read from content/pricing.json, so these tests
 * keep passing when the owner changes a price or ends the offer in the content editor.
 */
const saved = JSON.parse(readFileSync(path.join(process.cwd(), 'content', 'pricing.json'), 'utf8'))
const price = ({ regularPrice, offerPrice }: { regularPrice: number; offerPrice: number }) => ({ regular: regularPrice, offer: offerPrice })
const membership: Membership = {
  offerOpen: saved.offerOpen,
  registration: price(saved.registration),
  monthly: price(saved.monthly),
  classesPerWeek: saved.classesPerWeek,
  prepay: saved.prepay,
}
const prices = membershipPrices(membership)
const start = dollars(prices.registration.now)
const month = dollars(prices.monthly.now)

const REGISTER = 'https://join.infinitytkd.asia'
const PORTAL = 'https://student.infinitytkd.asia'
const LANGUAGES = ['en', 'km', 'zh', 'ko'] as const

/** What a visitor reads in the page, without the header and footer. */
const mainText = (page: Page) => page.locator('main').innerText()
const inLanguage = (page: Page, language: string) => expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${language}`))

test.describe('the membership page', () => {
  for (const language of LANGUAGES) {
    test(`says the two prices first, in ${language}, with every number filled in`, async ({ page }) => {
      const errors = trackErrors(page)
      await setPrefs(page, { lang: language })
      await page.goto('/pricing')
      await inLanguage(page, language)

      const title = page.locator('h1')
      await expect(title).toContainText(start)
      await expect(title).toContainText(month)
      const text = await mainText(page)
      expect(text, 'a {name} nobody filled in').not.toMatch(/\{\w+\}/)
      expect(text, 'a price from the old plans').not.toMatch(/\$(85|120|68|96|65|52|90|72)\b/)
      for (const deal of prices.prepay) {
        const card = page.locator(`[data-payment="${deal.paidMonths}"]`)
        await expect(card).toContainText(dollars(deal.total))
        await expect(card).toContainText(String(deal.totalMonths))
        await expect(card).toContainText(dollars(deal.saved))
      }
      expect(errors).toEqual([])
    })
  }

  test('says how many classes a week the price includes, and the Terms say the same', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/pricing')
    // Beside the price, in the payment section, in "Pick your two days" and in the price answer.
    expect((await mainText(page)).split(`${prices.classesPerWeek} classes a week`).length - 1).toBe(4)
    await page.goto('/terms')
    await expect(page.locator('main')).toContainText(`${prices.classesPerWeek} classes a week`)
  })

  test('sends new students to the registration form and members to the student portal', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/pricing')
    const register = page.locator('main').getByRole('link', { name: `Register for ${start}` })
    expect(await register.count()).toBeGreaterThanOrEqual(3)
    for (const link of await register.all()) await expect(link).toHaveAttribute('href', new RegExp(`^${REGISTER}/?$`))
    // On the page itself and in the footer.
    await expect(page.locator('main').getByRole('link', { name: 'Already a student? Sign in' })).toHaveCount(1)
    for (const link of await page.getByRole('link', { name: 'Already a student? Sign in' }).all()) {
      await expect(link).toHaveAttribute('href', new RegExp(`^${PORTAL}/?$`))
    }
    const free = page.locator('main').getByRole('link', { name: 'Book a free class' })
    expect(await free.count()).toBeGreaterThanOrEqual(2)
    for (const link of await free.all()) await expect(link).toHaveAttribute('href', '/free-class')
  })

  test('tells a screen reader which price is the regular one and which one to pay', async ({ page }) => {
    test.skip(!prices.offerOpen, 'no offer is running')
    await setPrefs(page)
    await page.goto('/pricing')
    const pass = page.getByRole('region', { name: 'New student pass' })
    const words = ((await pass.textContent()) ?? '').replace(/\s+/g, ' ')
    expect(words).toContain(`Regular price ${dollars(membership.registration.regular)}, now ${start}`)
    expect(words).toContain(`Regular price ${dollars(membership.monthly.regular)}, now ${month}`)
  })

  test('shows the real student app screens', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/pricing')
    const screens = page.locator('section[aria-labelledby="student-app"] img')
    await expect(screens).toHaveCount(2)
    await screens.first().scrollIntoViewIfNeeded()
    for (const screen of await screens.all()) {
      await expect.poll(() => screen.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
      expect((await screen.getAttribute('alt'))?.length ?? 0).toBeGreaterThan(20)
    }
  })

  test('opens and closes an answer, and a closed one cannot be reached', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/pricing')
    const question = page.getByRole('button', { name: 'Am I locked into a long contract?' })
    const answer = page.getByText("cancelled with 30 days' notice")
    await expect(question).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('#faq-answer-3')).toHaveAttribute('inert', '')
    await question.click()
    await expect(question).toHaveAttribute('aria-expanded', 'true')
    await expect(answer).toBeInViewport()
    await question.click()
    await expect(question).toHaveAttribute('aria-expanded', 'false')
  })

  test('shows every price without JavaScript and without motion', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('/pricing')
    await expect(page.locator('h1')).toContainText(start)
    for (const tile of await page.locator('.month-tile').all()) expect(await tile.evaluate((element) => getComputedStyle(element).opacity)).toBe('1')
    for (const deal of prices.prepay) await expect(page.locator(`[data-payment="${deal.paidMonths}"]`).getByText(dollars(deal.total))).toBeVisible()
    await context.close()
  })

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`fits a ${width}px screen in Khmer and Korean, with the register button near the top`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 })
      for (const language of ['km', 'ko']) {
        await setPrefs(page, { lang: language })
        await page.goto('/pricing')
        await page.evaluate((lang) => localStorage.setItem('infinity_tkd_lang', lang), language)
        await page.reload()
        await inLanguage(page, language)
        expect(await overflowX(page)).toBeLessThanOrEqual(0)
        const register = page.locator('main').locator(`a[href^="${REGISTER}"]`).first()
        const box = await register.boundingBox()
        expect(box && box.y + box.height, `${language}: the register button`).toBeLessThanOrEqual(844)
        // Nothing in the pass or the cards is wider than its box.
        const cut = await page.locator('.pass-top, .pass-stub, [data-payment]').evaluateAll((cards) => cards.filter((card) => card.scrollWidth > card.clientWidth + 1).length)
        expect(cut).toBe(0)
      }
    })
  }
})

test.describe('the offer on the home page', () => {
  test('gives the two prices and leads to the form and the full offer', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/')
    const offer = page.getByRole('region', { name: 'New student offer' })
    if (!prices.offerOpen) {
      await expect(offer).toHaveCount(0)
      return
    }
    await expect(offer).toContainText(start)
    await expect(offer).toContainText(month)
    await expect(offer.getByRole('link', { name: `Register for ${start}` })).toHaveAttribute('href', new RegExp(`^${REGISTER}/?$`))
    await offer.getByRole('link', { name: 'See the offer' }).click()
    await expect(page).toHaveURL(/\/pricing$/)
    await expect(page.locator('h1')).toContainText(start)
  })
})

test.describe('links to the contact form', () => {
  for (const [subject, expected] of [
    ['Free%20Trial%20Booking', 'Free trial class'],
    ['Free%20Trial%20Class%20Booking', 'Free trial class'],
    ['membership', 'Membership and prices'],
    // These two used to be read as a "Pro" membership, because of the letters "pro".
    ['pro-shop', 'Uniforms and gear'],
    ['Student%20Project%20Incubator', 'Student project'],
    ['Something%20else', 'General question'],
  ]) {
    test(`?subject=${subject} chooses "${expected}"`, async ({ page }) => {
      await setPrefs(page)
      await page.goto(`/contact?subject=${subject}`)
      await expect(page.locator('#contact-subject option:checked')).toHaveText(expected)
    })
  }
})
