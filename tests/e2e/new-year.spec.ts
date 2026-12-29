import { expect, test } from '@playwright/test'
import { setPrefs } from './helpers'

/**
 * The pages are built once and then read for weeks. When a page draws something from today's date (the year in the
 * footer), the first drawing in the browser must still match the page as sent. Otherwise React throws an error and draws
 * the whole page again, on every page, from 1 January until the next build.
 */
const nextYear = new Date().getFullYear() + 1

for (const path of ['/', '/km', '/pricing', '/free-class', '/blog', '/locations/kouk-khleang-sen-sok']) {
  test(`the year changes without an error on ${path}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await setPrefs(page)
    await page.clock.setFixedTime(new Date(`${nextYear}-01-02T05:00:00Z`))
    await page.goto(path)
    await expect(page.locator('footer')).toContainText(`© ${nextYear}`)
    expect(errors).toEqual([])
  })
}
