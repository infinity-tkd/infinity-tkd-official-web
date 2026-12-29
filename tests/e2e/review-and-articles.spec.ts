import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { setPrefs, trackErrors } from './helpers'

const reviewLinks: Record<string, { page: string; google: string }> = JSON.parse(readFileSync('data/reviewLinks.json', 'utf8'))

/** The address printed on the review card (QR code) has to work for as long as the card hangs on the wall. */
for (const [code, link] of Object.entries(reviewLinks)) {
  test(`/review/${code} leads to ${link.google ? 'the Google review form' : 'the dojang page until there is a Google link'}`, async ({ request }) => {
    const answer = await request.get(`/review/${code}`, { maxRedirects: 0 })
    expect(answer.status(), 'temporary, so a browser never remembers the old target').toBe(307)
    expect(answer.headers().location).toBe(link.google || link.page)
  })
}

test.describe('an article', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('has one quiet booking line in its middle and the invitation at its end', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/blog/goal-setting-with-belts')
    const line = page.locator('main aside', { hasText: 'Near Phnom Penh?' })
    await expect(line).toHaveCount(1)
    await expect(line.getByRole('link', { name: 'Book a free class' })).toHaveAttribute('href', '/free-class')
    const top = async (name: string) => (await page.getByRole('heading', { level: 2, name }).boundingBox())!.y
    const middle = (await line.boundingBox())!.y
    expect(middle, 'after the start of the article').toBeGreaterThan(await top('Why belts are cut into pieces'))
    expect(middle, 'before its end').toBeLessThan(await top('Sources'))
    expect(errors).toEqual([])
  })

  test('in Khmer has the same line, with the Khmer booking page', async ({ page }) => {
    await page.goto('/km/blog/taekwondo-kun-khmer-bokator')
    await expect(page.locator('main aside a[href="/km/free-class"]').first()).toBeVisible()
  })
})
