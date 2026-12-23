import { expect, test } from '@playwright/test'
import { ROUTES } from './helpers'

// What a search engine or an AI assistant gets when it runs no scripts: the HTML exactly as the server sends it.
// A site-wide loading screen once stood in for every page this way, with the real content in a hidden block that
// only a script revealed.
test.use({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } })

test.describe('without JavaScript', () => {
  for (const path of ROUTES) {
    test(`${path} shows its heading`, async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      // React puts a part with a loading box in a hidden block at the end of the page, and only a script brings it back.
      // Six Library sections and the eight Taegeuk lessons once sent most of their words that way.
      await expect(page.locator('div[hidden][id^="S:"]')).toHaveCount(0)
    })
  }

  // Several library sections are drawn by scripts; each still has to link to every lesson it holds.
  for (const hub of ROUTES.filter((route) => /^\/library\/[^/]+$/.test(route))) {
    test(`${hub} links to every lesson in it`, async ({ page }) => {
      await page.goto(hub)
      const linked = await page.locator('a[href^="/library/"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')))
      expect(ROUTES.filter((route) => route.startsWith(`${hub}/`) && !linked.includes(route))).toEqual([])
    })
  }
})
