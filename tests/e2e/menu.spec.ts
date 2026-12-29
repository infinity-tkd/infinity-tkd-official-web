import { expect, test } from '@playwright/test'
import { contentList, setPrefs, trackErrors } from './helpers'

/**
 * The menu and footer link to Coaches & Students only when the page has a coach or a student to show (the rule that
 * also lists it in the sitemap: isThinCommunity in lib/indexing.ts). Until then no link may lead to a page that says
 * "Profiles coming soon". These tests follow the content: they hold now, and after the first profile is published.
 */
const linked = contentList('coaches', 'coaches').length + contentList('students', 'spotlights').length > 0
/** With coaches but no student yet, the links say "Coaches". */
const NAME = contentList('students', 'spotlights').length > 0 ? 'Coaches & Students' : 'Coaches'

const DESKTOP = { width: 1280, height: 800 }
const PHONE = { width: 390, height: 844 }

test.describe(linked ? 'menu with Coaches & Students (it has profiles)' : 'menu without Coaches & Students (nobody to show yet)', () => {
  test('the desktop menu', async ({ page }) => {
    const errors = trackErrors(page)
    await page.setViewportSize(DESKTOP)
    await setPrefs(page)
    await page.goto('/')
    const primary = page.getByRole('navigation', { name: 'Primary' })

    if (linked) {
      await expect(primary.getByRole('link', { name: NAME, exact: true })).toHaveAttribute('href', '/community')
    } else {
      await expect(primary.getByRole('link', { name: 'Coaches & Students' })).toHaveCount(0)
      const group = primary.getByRole('link', { name: 'Achievements', exact: true })
      await expect(group, 'the group that held it is called Achievements').toHaveAttribute('href', '/achievements')
      await group.hover()
      await expect(primary.getByRole('link', { name: /Achievements & Medals/ })).toBeVisible()
      await expect(primary.locator('a[href="/join-team"]'), 'the coaching careers page is in the same group').toBeVisible()
    }
    await expect(primary.locator('a[href="/community"]'), 'links to /community in the open menu').toHaveCount(linked ? 1 : 0)
    // The other groups are untouched.
    for (const name of ['Academy', 'Library', 'About']) await expect(primary.getByRole('link', { name, exact: true })).toBeVisible()
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('the phone menu', async ({ page }) => {
    await page.setViewportSize(PHONE)
    await setPrefs(page)
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const drawer = page.getByRole('navigation', { name: 'Mobile', exact: true }) // not the bottom bar, "Mobile navigation"
    await expect(drawer).toBeVisible()
    await expect(drawer.locator('a[href="/community"]')).toHaveCount(linked ? 1 : 0)
    // Achievements and the coaching careers page stay one tap away either way.
    await expect(drawer.locator('a[href="/achievements"]')).toHaveCount(1)
    await expect(drawer.locator('a[href="/join-team"]')).toHaveCount(1)
  })

  test('the footer', async ({ page }) => {
    await page.setViewportSize(DESKTOP)
    await setPrefs(page)
    await page.goto('/')
    const footer = page.locator('footer')
    await expect(footer.locator('a[href="/community"]')).toHaveCount(linked ? 1 : 0)
    await expect(footer.locator('a[href="/achievements"]')).toHaveCount(1)
    await expect(footer.locator('a[href="/join-team"]')).toHaveCount(1)
  })

  test('the Achievements page is highlighted in the menu while you are on it', async ({ page }) => {
    test.skip(linked, 'the group is called Coaches & Students when it has profiles')
    await page.setViewportSize(DESKTOP)
    await setPrefs(page)
    await page.goto('/achievements')
    const group = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Achievements', exact: true })
    await expect(group).toHaveClass(/text-brand-red/)
  })

  test('the error page does not offer a page with nobody on it', async ({ page }) => {
    test.skip(linked, 'a page with profiles may be offered')
    await setPrefs(page)
    await page.goto('/error/404')
    await expect(page.locator('main a[href="/about"]').first(), 'the page offers its other quick links').toBeVisible()
    await expect(page.locator('main a[href="/community"]')).toHaveCount(0)
  })
})
