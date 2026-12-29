import { expect, test } from '@playwright/test'
import { setPrefs, trackErrors } from './helpers'

test.describe('search on /blog', () => {
  test('finds an article and opens it, with the keyboard only', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/blog')
    const box = page.getByRole('searchbox', { name: 'Search the articles' })
    await box.fill('tie belt')
    const result = page.getByRole('search').getByRole('link', { name: /How to Tie a Taekwondo Belt/ })
    await expect(result).toBeVisible()
    // Enter goes to the first result, also in Safari, where Tab skips links.
    await box.press('Enter')
    await expect(page.getByRole('search').getByRole('link').first()).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/blog\/[a-z-]+$/)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('says so when nothing matches', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/blog')
    await page.getByRole('searchbox', { name: 'Search the articles' }).fill('zzzzzz')
    await expect(page.getByRole('status').filter({ hasText: 'No article found' })).toBeVisible()
    await expect(page.getByRole('search').getByRole('link')).toHaveCount(0)
  })

  test('says so when the list does not load, and tries again with the next letter', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/blog')
    await page.route('**/blog/articles.data', (route) => route.abort())
    const box = page.getByRole('searchbox', { name: 'Search the articles' })
    await box.fill('kick')
    await expect(page.getByText('The search did not load')).toBeVisible()
    await page.unroute('**/blog/articles.data')
    await box.fill('kick higher')
    await expect(page.getByRole('search').getByRole('link', { name: /How to Kick Higher/ })).toBeVisible()
  })

  test('works in Khmer too', async ({ page }) => {
    await setPrefs(page, { lang: 'km' })
    await page.goto('/blog')
    await page.getByRole('searchbox', { name: 'ស្វែងរកអត្ថបទ' }).fill('belt')
    await expect(page.getByRole('search').getByRole('link').first()).toBeVisible()
  })
})
