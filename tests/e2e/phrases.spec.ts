import { expect, test, type Page } from '@playwright/test'
import { overflowX, setPrefs, trackErrors } from './helpers'

/**
 * A Chinese or Korean visitor reads the pages about the school in that language only: no English sentence is left in the
 * class finder, on the About page (every tab) or on the pages that explain the classes.
 */
const LETTERS = { zh: /\p{Script=Han}/u, ko: /\p{Script=Hangul}/u } as const

/** Texts on the page with three or more English words and nothing in the reader's language. Names and addresses may stay. */
const englishTexts = (page: Page) =>
  page.evaluate(() => {
    const NAME = /Street|Phnom Penh|Stadium|Khan|Sangkat|Sen Sok|Keo Moni|Chon Sovan|Play-Based Learning Academy|@|https?:/
    const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
    const found: string[] = []
    while (walker.nextNode()) {
      const element = walker.currentNode.parentElement
      const text = (walker.currentNode.textContent ?? '').trim()
      if (!element?.getClientRects().length || element.closest('script, style, [lang="en"]')) continue
      if ((text.match(/[A-Za-z][A-Za-z'’-]+/g) ?? []).length < 3 || /[\u3400-\u9fff\uac00-\ud7af]/.test(text) || NAME.test(text)) continue
      found.push(text)
    }
    return found
  })

for (const lang of ['zh', 'ko'] as const) {
  test.describe(`for a ${lang} visitor`, () => {
    test('the class finder asks and answers in that language', async ({ page }) => {
      const errors = trackErrors(page)
      await setPrefs(page, { lang })
      await page.goto('/')
      await expect(page.locator('html')).toHaveAttribute('lang', lang)

      // The finder's box: the smallest one around its live step text.
      const finder = page.locator('div').filter({ has: page.locator('p[aria-live="polite"]').filter({ hasText: /第 \d 步|3단계 중/ }) }).last()
      await finder.scrollIntoViewIfNeeded()
      const box = await finder.elementHandle()
      const text = async () => (await box!.textContent()) ?? ''
      // Teenager, tricking, beginner: the answer with the longest sentences.
      for (const [step, choice] of [1, 1, 0].entries()) {
        expect(await text()).toContain(lang === 'zh' ? `第 ${step + 1} 步` : `3단계 중 ${step + 1}단계`)
        expect(await englishTexts(page), `step ${step + 1}`).toEqual([])
        const buttons = await box!.$$('button')
        await buttons[choice].click()
      }
      const answer = await text()
      expect(answer).toMatch(LETTERS[lang])
      expect(answer).toContain(lang === 'zh' ? '绿带' : '초록띠')
      expect(await englishTexts(page), 'the answer').toEqual([])
      expect(await overflowX(page)).toBeLessThanOrEqual(0)
      expect(errors).toEqual([])
    })

    test('the About page has no English sentence, in any tab', async ({ page }) => {
      const errors = trackErrors(page)
      await setPrefs(page, { lang })
      await page.goto('/about')
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      const tabs = page.locator('main [role="tablist"]').first().getByRole('tab')
      await expect(tabs.first()).toBeVisible()
      const names = await tabs.allInnerTexts()
      for (let index = 0; index < names.length; index++) {
        await tabs.nth(index).click()
        expect(await englishTexts(page), names[index]).toEqual([])
        expect(await overflowX(page), names[index]).toBeLessThanOrEqual(0)
      }
      expect(errors).toEqual([])
    })

    for (const path of ['/academy', '/locations', '/achievements', '/collaborations']) {
      test(`${path} has no English sentence`, async ({ page }) => {
        await setPrefs(page, { lang })
        const response = await page.goto(path)
        expect(response?.status()).toBe(200)
        await expect(page.locator('html')).toHaveAttribute('lang', lang)
        await expect(page.locator('main h1')).toContainText(LETTERS[lang])
        expect(await englishTexts(page)).toEqual([])
        expect(await overflowX(page)).toBeLessThanOrEqual(0)
      })
    }
  })
}