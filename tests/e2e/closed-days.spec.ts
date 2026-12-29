import { expect, test } from '@playwright/test'
import { closedDays } from '../../data/closedDays'
import { dojangBranches } from '../../data/locations'
import { addDays, closedAhead, closedNext, todayInPhnomPenh, weekdayOf } from '../../lib/closedDays'
import { branchPagePath } from '../../data/branchPages'
import { setPrefs } from './helpers'

/**
 * A day without classes (content/closed-days.json) is said where people decide: under the dojang's timetable and on the
 * booking form. The tests take the next closed day from the file, so they keep working next year, and rest when no
 * closed day is entered.
 */
const next = closedAhead(closedDays, todayInPhnomPenh())[0]

test.describe('a day without classes', () => {
  test.skip(!next, 'no closed day is entered at the moment')

  const dojang = next && dojangBranches.find((branch) => next.branch === 'all' || branch.id === next.branch)!
  const [, , dayOfMonth] = next ? next.date.split('-').map(Number) : []

  test('the dojang page says it from a month before, and stops the day after', async ({ page }) => {
    await setPrefs(page)
    const notice = page.locator('main li').filter({ hasText: `Closed on ${weekdayOf(next.date)} ${dayOfMonth} ` })
    await page.clock.setFixedTime(new Date(`${addDays(next.date, -2)}T05:00:00Z`))
    await page.goto(branchPagePath(dojang.id))
    await expect(notice).toBeVisible()
    await expect(notice).toContainText(next.reason.en)

    // Holidays are entered for the whole year. Too early to tell, and the notice names no year.
    await page.clock.setFixedTime(new Date(`${addDays(next.date, -40)}T05:00:00Z`))
    await page.reload()
    await expect(notice).toHaveCount(0)

    // The page was built before that day. A visitor who opens it the day after must not read old news.
    await page.clock.setFixedTime(new Date(`${addDays(next.date, 1)}T05:00:00Z`))
    await page.reload()
    await expect(notice).toHaveCount(0)
  })

  test('the booking form says it for that weekday and names the next class', async ({ page }) => {
    const weekday = weekdayOf(next.date)
    // Two days before, so "Friday" means that Friday.
    const twoDaysBefore = addDays(next.date, -2)
    const answer = closedNext(closedDays, weekday, dojang.id, twoDaysBefore)
    test.skip(!answer, 'this dojang has no class on that weekday anyway')

    await setPrefs(page)
    await page.clock.setFixedTime(new Date(`${twoDaysBefore}T05:00:00Z`))
    await page.goto('/free-class')
    const note = page.locator('form p[role="status"]')
    await expect(note).toBeHidden()

    await page.locator(`form [data-field="branch"][value="${dojang.id}"]`).check()
    await page.locator('#free-class-day').selectOption(weekday)
    await expect(note).toBeVisible()
    await expect(note).toContainText(`No class on ${weekday} ${dayOfMonth} `)
    await expect(note).toContainText(`${weekday} ${Number(answer!.next.slice(8))} `)

    await page.locator('#free-class-day').selectOption({ index: 0 })
    await expect(note).toBeHidden()
  })
})