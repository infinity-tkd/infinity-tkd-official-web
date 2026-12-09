import { expect, test } from '@playwright/test'
import { contentList, setPrefs, trackErrors } from './helpers'

/**
 * Students are shown as short entries: a first name or initials, a photo, a belt and a short note. Never a
 * surname, an age, a "training since" year or a story. (This tests what the pages print, whoever is in the content.)
 *
 * The content starts with no coaches, students or promotions (sample ones were taken off the site, see
 * tests/unit/placeholders.test.ts). Each test about what they look like runs once there are some, and the test about
 * the empty page runs while there are none.
 */
const NO_PERSONAL_DETAILS = [/\bAge\s*\d/i, /\baged?\s+\d/i, /Training since/i, /Enrolled \d{4}/i, /Read Story/i, /Student Record/i, /Verified Honors/i, /Transformation & Dedication/i]

const spotlights = contentList('students', 'spotlights').length
const promotions = contentList('students', 'promotions').length
const coaches = contentList('coaches', 'coaches').length
const medalists = contentList('achievements', 'records').filter((record) => Array.isArray(record.competitors) && record.competitors.length > 0).length

test.describe('/community: student spotlights', () => {
  test.skip(spotlights === 0, 'no student spotlight is published yet')

  test('are cards with a name, a belt and a short note, and nothing more about the person', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/community')
    await expect(page.getByRole('heading', { level: 2, name: /Student Spotlights/ })).toBeVisible()

    const cards = page.locator('article')
    expect(await cards.count(), 'student cards').toBeGreaterThan(0)
    for (const card of await cards.all()) {
      const name = (await card.getByRole('heading', { level: 3 }).innerText()).trim()
      expect(name.length, 'a name is shown').toBeGreaterThan(0)
      expect(await card.locator('p').count(), `${name}: a short note`).toBe(1)
      expect(await card.locator('img').count(), `${name}: a photo`).toBe(1)
    }

    const text = await page.locator('body').innerText()
    for (const pattern of NO_PERSONAL_DETAILS) expect(text, String(pattern)).not.toMatch(pattern)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('have nothing more to open: a click shows no dialog', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/community')
    await page.locator('article').first().click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('can be searched, and a search with no match shows an empty state that Reset clears', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/community')
    const total = await page.locator('article').count()
    await page.getByLabel('Search students').fill('zzzzzzzz')
    await expect(page.getByText('No Athletes Found')).toBeVisible()
    await expect(page.locator('article')).toHaveCount(0)
    await page.getByRole('button', { name: /Reset Filters/i }).last().click()
    await expect(page.locator('article')).toHaveCount(total)
  })

  // One test (so one fresh page) per language: a page keeps the language it was first given.
  for (const lang of ['km', 'zh', 'ko'] as const) {
    test(`are in ${lang} too, with no age or story either`, async ({ page }) => {
      await setPrefs(page, { lang })
      await page.goto('/community')
      await expect(page.locator('article').first()).toBeVisible()
      const text = await page.locator('body').innerText()
      for (const pattern of NO_PERSONAL_DETAILS) expect(text, `${lang} ${pattern}`).not.toMatch(pattern)
    })
  }
})

test.describe('/community: belt promotions', () => {
  test.skip(promotions === 0, 'no belt promotion is published yet')

  test('list the new belt, the forms and the examiner, and show no age or story either', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/community')
    await expect(page.getByText(/Examined by:/).first()).toBeVisible()
    expect(await page.getByText(/^Form:/).count(), 'forms shown').toBeGreaterThan(0)
    const text = await page.locator('body').innerText()
    for (const pattern of NO_PERSONAL_DETAILS) expect(text, String(pattern)).not.toMatch(pattern)
  })
})

test.describe('/community: with nobody to show yet', () => {
  test.skip(coaches + spotlights + promotions > 0, 'the page has profiles to show')

  test('says the profiles are coming and offers the next steps, with no tabs, search or stock photos', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/community')
    await expect(page.getByRole('heading', { level: 2, name: 'Profiles coming soon' })).toBeVisible()
    await expect(page.locator('main').getByRole('link', { name: 'About', exact: true })).toHaveAttribute('href', '/about')
    await expect(page.locator('main').getByRole('link', { name: /Book Free Trial/i })).toHaveAttribute('href', /\/contact\?subject=Free%20Trial/)

    // Nothing to filter or switch between, and no person's picture of any kind.
    await expect(page.getByLabel(/Search (coaches|students)/)).toHaveCount(0)
    await expect(page.locator('main button', { hasText: /\(\d+\)/ })).toHaveCount(0)
    await expect(page.locator('main img')).toHaveCount(0)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('is not offered to search engines: noindex and left out of the sitemap', async ({ page, request, baseURL }) => {
    await page.goto('/community')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    const sitemap = await (await request.get(`${baseURL}/sitemap.xml`)).text()
    expect(sitemap).not.toMatch(/\/community<\/loc>/)
  })

  // One test (so one fresh page) per language: a page keeps the language it was first given.
  const TITLES = { km: 'ប្រវត្តិរូបនឹងមកដល់ឆាប់ៗនេះ', zh: '资料即将上线', ko: '곧 공개됩니다' } as const
  for (const lang of ['km', 'zh', 'ko'] as const) {
    test(`says the same in ${lang}`, async ({ page }) => {
      await setPrefs(page, { lang })
      await page.goto('/community')
      await expect(page.getByRole('heading', { level: 2, name: TITLES[lang] })).toBeVisible()
    })
  }
})

test.describe('/achievements: medalists', () => {
  test.skip(medalists === 0, 'no student medalist is published yet')

  test('show a name, belt, medal and result, and the profile shows no age', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/achievements')
    await page.getByRole('button', { name: /Student Medalists/ }).click()
    const first = page.locator('[role="button"]', { hasText: /Gold|Silver|Bronze|Special Honor|Finalist/ }).first()
    await first.scrollIntoViewIfNeeded()
    await first.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    const text = await dialog.innerText()
    for (const pattern of NO_PERSONAL_DETAILS) expect(text, String(pattern)).not.toMatch(pattern)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })
})

test.describe('/achievements: with no student medalists yet', () => {
  test.skip(medalists > 0, 'the page has student medalists to show')

  test('has no student-medalists switch, because there is nothing to switch to', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/achievements')
    await expect(page.getByRole('button', { name: /Student Medalists/ })).toHaveCount(0)
    await expect(page.locator('main [role="button"]').first()).toBeVisible()
  })
})
