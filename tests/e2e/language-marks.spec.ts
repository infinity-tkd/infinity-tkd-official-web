import { expect, test } from '@playwright/test'
import { setPrefs, trackErrors } from './helpers'

/**
 * Some text exists only in English (the new lesson for Chinese and Korean visitors, the age ranges and class lengths
 * in the content editor's data for Khmer visitors). It is shown as it is, and it has to say so with lang="en", so a
 * screen reader uses an English voice for it instead of reading it as Chinese, Korean or Khmer.
 */
const LESSON = '/library/history/what-is-taekwondo'
const KHMER_LETTERS = /\p{Script=Khmer}/u

test.describe('English passages are marked as English', () => {
  for (const lang of ['zh', 'ko']) {
    test(`the lesson text and the "Related questions" label, for a ${lang} visitor`, async ({ page }) => {
      const errors = trackErrors(page)
      await setPrefs(page, { lang })
      await page.goto(LESSON)

      const firstPart = page.locator('section[aria-labelledby$="-section-0"]')
      await expect(firstPart).toBeVisible()
      await expect(firstPart.locator('xpath=..')).toHaveAttribute('lang', 'en')
      await expect(page.getByRole('heading', { name: 'Related questions' })).toHaveAttribute('lang', 'en')
      expect(errors).toEqual([])
    })
  }

  for (const lang of ['en', 'km']) {
    test(`nothing is marked on the same lesson for a ${lang} visitor: the page is already written in that language`, async ({ page }) => {
      await setPrefs(page, { lang })
      await page.goto(LESSON)

      const firstPart = page.locator('section[aria-labelledby$="-section-0"]')
      await expect(firstPart).toBeVisible()
      expect(await firstPart.locator('xpath=..').getAttribute('lang')).toBeNull()
      expect(await page.locator('nav h2').first().getAttribute('lang')).toBeNull()
    })
  }

  test('the Khmer kids page marks an age range or class length that has no Khmer in it as English', async ({ page }) => {
    await setPrefs(page, { lang: 'km' })
    await page.goto('/programs/kids-taekwondo')

    const groups = page.locator('#age-groups ~ ul > li')
    // The page is in English for a moment, until the Khmer text has loaded.
    await expect(groups.first()).toContainText(KHMER_LETTERS)
    const count = await groups.count()
    expect(count).toBeGreaterThan(0)

    for (let index = 0; index < count; index++) {
      const group = groups.nth(index)
      for (const part of [group.locator('p').nth(1), group.locator('p > span > span')]) {
        const text = (await part.textContent()) ?? ''
        const lang = await part.getAttribute('lang')
        // Text with no Khmer letters in it is English on a Khmer page and says so; Khmer text needs no mark.
        expect(lang, `"${text.trim()}"`).toBe(KHMER_LETTERS.test(text) ? null : 'en')
      }
    }
  })

  test('the English kids page marks nothing', async ({ page }) => {
    await setPrefs(page, { lang: 'en' })
    await page.goto('/programs/kids-taekwondo')

    const groups = page.locator('#age-groups ~ ul > li')
    await expect(groups.first()).toBeVisible()
    await expect(groups.locator('[lang]')).toHaveCount(0)
  })
})
