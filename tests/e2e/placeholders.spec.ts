import { expect, test } from '@playwright/test'
import { setPrefs, trackErrors } from './helpers'

/**
 * Sample statistics, staff profiles, testimonials and results were taken off the site (tests/unit/placeholders.test.ts
 * guards the content). These tests check what a visitor sees: a part with nothing real in it is left out, never shown
 * empty or broken, and nothing on the page points at a part that is not there. They hold whether the content is empty
 * or filled in later through the content editor.
 */
const SAMPLE_PEOPLE = ['Sokha Rith', 'Dara Chan', 'Vannak Heng', 'Hul ThaiPhirun', 'Rithy Panha', 'ChanDara', 'Vichea Sothea', 'Kim Heng']

test.describe('home page', () => {
  test('has none of the sample people or numbers, and no empty number tile', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/')

    const text = await page.locator('body').innerText()
    for (const name of SAMPLE_PEOPLE) expect(text, name).not.toContain(name)

    // The strip of numbers is either left out, or every number in it is filled in.
    const numbers = page.locator('#brand-stats dd')
    for (const number of await numbers.all()) expect((await number.innerText()).trim().length, 'a number tile is empty').toBeGreaterThan(0)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('the arrow under the headline lands on a part of the page that exists', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/')
    const arrow = page.getByRole('link', { name: /scroll to the dojang overview/i })
    const target = await arrow.getAttribute('href')
    expect(target, 'the arrow has a target').toMatch(/^#[\w-]+$/)
    await expect(page.locator(target as string), 'the target is on the page').toHaveCount(1)
    await arrow.click()
    await expect(page).toHaveURL(new RegExp(`${target}$`))
  })

  test('lists the verified SEA Games bronze medals as its recent results, linking to the full list', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/')
    const section = page.locator('section', { has: page.getByRole('heading', { name: 'Recent Victories' }) })
    await expect(section.getByRole('heading', { level: 3, name: 'SEA Games' }).first()).toBeVisible()
    await expect(section.getByText('Keo Moni').first()).toBeVisible()
    await expect(section.getByRole('link', { name: /View Full Trophy Wall/ })).toHaveAttribute('href', '/achievements')
  })
})

test.describe('/about', () => {
  test('never offers a leadership tab with nobody in it', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/about')
    const tab = page.getByRole('tab', { name: 'Leadership Faculty' })
    if ((await tab.count()) === 0) return // nobody listed: the tab is left out
    await tab.click()
    expect(await page.locator('main button[aria-haspopup="dialog"]').count(), 'people under the tab').toBeGreaterThan(0)
  })
})

test.describe('/achievements', () => {
  test('lists the founders’ bronze medals from the 2023 SEA Games and says no more than that', async ({ page }) => {
    const errors = trackErrors(page)
    await setPrefs(page)
    await page.goto('/achievements')
    const cards = page.locator('main [role="button"]')
    await expect(cards.first()).toBeVisible()
    const text = await page.locator('main').innerText()
    expect(text).toContain('SEA Games')
    expect(text).toContain('Keo Moni')
    for (const name of SAMPLE_PEOPLE) expect(text, name).not.toContain(name)
    // No headline number without a record behind it: the tiles are left out while there are none.
    expect(text).not.toMatch(/\b(200|145|80|350)\+/)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('a result opens a dialog that shows the medal and the people, and closes with Escape', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/achievements')
    await page.locator('main [role="button"]').first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('SEA Games')
    await expect(dialog).toContainText('Bronze')
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })
})
