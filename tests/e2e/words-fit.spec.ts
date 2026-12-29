import { expect, test } from '@playwright/test'

/**
 * Words must stay inside their own box. The layout tests look at the edge of the screen; a long word can also
 * stick out of a card or a button in the middle of the page. 360 px is the width of many Android phones.
 */
const PAGES = [
  '/library/competition-rules',
  '/library/history/historiography-traditionalism-vs-revisionism',
  '/library/history/ancient-korean-martial-origins-subak-taekkyeon',
  '/library/kicking-fundamentals',
  '/library/kicking-advanced',
  '/blog/taekwondo-technology-2026',
  '/locations/olympic-stadium',
]

for (const path of PAGES) {
  for (const width of [320, 360, 390]) {
    test(`headings and buttons hold their words @${width}px › ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      const spilling = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main h4, main button')]
          .filter((el) => el.offsetWidth > 1 && !el.closest('.sr-only, [aria-hidden="true"]'))
          .filter((el) => !/auto|scroll/.test(getComputedStyle(el).overflowX))
          .flatMap((el) => {
            const range = document.createRange()
            range.selectNodeContents(el)
            const words = range.getBoundingClientRect()
            const box = el.getBoundingClientRect()
            const over = Math.round(Math.max(words.right - box.right, box.left - words.left))
            return words.width > 0 && over > 1 ? [`${el.textContent?.trim().slice(0, 60)} (${over}px)`] : []
          })
      )
      expect(spilling).toEqual([])
    })
  }
}