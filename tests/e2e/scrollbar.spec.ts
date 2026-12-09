import { expect, test } from '@playwright/test'
import { setPrefs } from './helpers'

/**
 * A window with a classic scrollbar (Windows, Linux, a Mac with a mouse attached). Playwright hides scrollbars in
 * headless Chrome, so this file starts the browser with them on. It is its own file because the browser's launch
 * options can only be set for a whole file.
 */
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } })

for (const width of [700, 900]) {
  test(`the header does not shift sideways when the menu locks the page, ${width}px wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 })
    await setPrefs(page)
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Open menu' })
    const before = (await button.boundingBox())!
    await button.click()
    await expect(page.locator('#mobile-menu')).toBeVisible()
    const after = (await page.getByRole('button', { name: 'Close menu' }).boundingBox())!
    expect(after.x, 'the menu button stays where it was').toBe(before.x)
  })
}
