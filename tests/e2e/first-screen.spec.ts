import { expect, test } from '@playwright/test'
import { contentObject, setPrefs, trackErrors } from './helpers'
import type { Membership } from '../../data/pricing'
import { dollars, membershipPrices } from '../../lib/membership'

/**
 * The first screen says what a visitor needs to start (a free class, and what starting costs), and the prices are one
 * tap away everywhere. The price is read from content/pricing.json, so a price change in the editor keeps these green.
 */
const saved = contentObject('pricing')
const price = (key: 'registration' | 'monthly') => ({ regular: saved[key].regularPrice, offer: saved[key].offerPrice })
const prices = membershipPrices({ ...saved, registration: price('registration'), monthly: price('monthly') } as Membership)
const start = dollars(prices.registration.now)
const FREE_TRIAL = '/contact?subject=Free%20Trial%20Booking'

for (const [size, viewport] of Object.entries({ 'a small phone': { width: 375, height: 667 }, 'a phone': { width: 390, height: 844 }, 'a laptop': { width: 1280, height: 720 } })) {
  test(`the first screen shows the slogan, the free class and the price on ${size}`, async ({ page }) => {
    const errors = trackErrors(page)
    await page.setViewportSize(viewport)
    await setPrefs(page)
    await page.goto('/')
    await expect(page.getByText('A little courage. Infinite possibilities.').first()).toBeInViewport()
    const trial = page.locator('main').getByRole('link', { name: 'Try a free class' }).first()
    await expect(trial).toBeInViewport({ ratio: 1 })
    await expect(trial).toHaveAttribute('href', FREE_TRIAL)
    const offer = page.locator('main').getByRole('link', { name: prices.offerOpen ? `Start for ${start}` : 'See prices', exact: true }).first()
    await expect(offer).toBeInViewport({ ratio: 1 })
    await expect(offer).toHaveAttribute('href', '/pricing')
    expect(errors).toEqual([])
  })
}

test('the prices are in the header, one click away', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await setPrefs(page)
  await page.goto('/')
  const link = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Prices', exact: true })
  await link.click()
  await expect(page).toHaveURL(/\/pricing$/)
  await expect(link).toHaveAttribute('aria-current', 'page')
})

test('the prices are in the phone’s bottom bar and at the top of the phone menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await setPrefs(page)
  await page.goto('/academy')
  await page.locator('header button[aria-controls="mobile-menu"]').click()
  await expect(page.locator('#mobile-menu').getByRole('link', { name: 'Prices', exact: true })).toBeInViewport()
  await page.keyboard.press('Escape')
  const tab = page.locator('nav').getByRole('link', { name: 'Prices', exact: true }).last()
  await expect(tab).toBeInViewport()
  await tab.click()
  await expect(page).toHaveURL(/\/pricing$/)
})

test('no menu title is lit on the contact page, which belongs to none of them', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await setPrefs(page)
  await page.goto('/contact')
  await expect(page.getByRole('navigation', { name: 'Primary' }).locator('.text-brand-red')).toHaveCount(0)
})
