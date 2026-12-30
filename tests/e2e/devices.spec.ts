import { expect, test, type Page } from '@playwright/test'

/**
 * The same site on a phone held upright or sideways, a tablet, and a computer with a mouse or only a keyboard:
 * the words being read stay in view when the screen turns, bars leave room, fingers can hit every choice, and arrow
 * keys work in menus and groups of buttons.
 */

const PHONE = { width: 390, height: 844 }
const PHONE_SIDEWAYS = { width: 844, height: 390 }
const TABLET = { width: 820, height: 1180 }
const TABLET_SIDEWAYS = { width: 1180, height: 820 }

/** Scrolls to a heading, gives the page a moment to notice, turns the screen and says whether the text is still in view. */
async function turnWhileReading(page: Page, words: string, sideways: { width: number; height: number }) {
  const text = page.getByRole('heading', { name: words })
  // Nobody has read a third of a page before its script has started, but a busy computer can.
  await page.waitForFunction(() => Object.keys(document.querySelector('header') ?? {}).some((key) => key.startsWith('__react')))
  await text.evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.36, behavior: 'instant' })
  })
  await page.waitForTimeout(400)
  await page.setViewportSize(sideways)
  await expect(text).toBeInViewport({ timeout: 3000 })
  // Still there once everything has settled, and not hidden under the header.
  await page.waitForTimeout(1300)
  await expect(text).toBeInViewport()
}

test.describe('turning the screen', () => {
  test.describe('phone', () => {
    test.use({ viewport: PHONE, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })

    test('an article stays at the line being read, both ways', async ({ page }) => {
      await page.goto('/blog/what-is-taekwondo')
      await turnWhileReading(page, 'Manners are part of it', PHONE_SIDEWAYS)
      await page.setViewportSize(PHONE)
      await expect(page.getByRole('heading', { name: 'Manners are part of it' })).toBeInViewport({ timeout: 3000 })
    })

    test('the top of a page stays the top', async ({ page }) => {
      await page.goto('/pricing')
      await page.setViewportSize(PHONE_SIDEWAYS)
      await page.waitForTimeout(1300)
      expect(await page.evaluate(() => window.scrollY)).toBe(0)
    })

    test('a half-filled form keeps its words and its place', async ({ page }) => {
      await page.goto('/contact')
      const message = page.locator('main form textarea').first()
      await message.scrollIntoViewIfNeeded()
      await message.fill('My child is six years old.')
      await page.waitForTimeout(400)
      await page.setViewportSize(PHONE_SIDEWAYS)
      await expect(message).toBeInViewport({ timeout: 3000 })
      await expect(message).toHaveValue('My child is six years old.')
      await expect(message).toBeFocused()
    })

    test('the visitor can scroll away right after turning', async ({ page }) => {
      await page.goto('/blog/what-is-taekwondo')
      await page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }))
      await page.waitForTimeout(400)
      await page.setViewportSize(PHONE_SIDEWAYS)
      await page.touchscreen.tap(420, 200)
      await page.evaluate(() => window.scrollTo({ top: 100, behavior: 'instant' }))
      await page.waitForTimeout(1300)
      expect(await page.evaluate(() => window.scrollY)).toBe(100)
    })

    test('held sideways, the two bars leave most of the screen for the page', async ({ page }) => {
      await page.goto('/pricing')
      await page.setViewportSize(PHONE_SIDEWAYS)
      const header = await page.locator('header').first().boundingBox()
      const tabs = await page.getByRole('navigation', { name: 'Mobile navigation' }).boundingBox()
      expect(header!.height + tabs!.height).toBeLessThanOrEqual(PHONE_SIDEWAYS.height * 0.26)
    })
  })

  test.describe('tablet', () => {
    test.use({ viewport: TABLET, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })

    test('a long article stays at the same heading', async ({ page }) => {
      await page.goto('/blog/how-long-to-get-black-belt')
      const heading = (await page.locator('main article h2').nth(2).textContent())!.trim()
      await turnWhileReading(page, heading, TABLET_SIDEWAYS)
    })
  })
})

test.describe('finger', () => {
  test.use({ viewport: PHONE, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })

  for (const path of ['/library/kicking-fundamentals', '/library/hosinsul', '/library/history', '/library/poomsae', '/academy', '/belt-journey', '/about']) {
    test(`every choice on ${path} is at least 44px`, async ({ page }) => {
      await page.goto(path)
      const choices = page.locator('main button[aria-pressed]')
      await expect(choices.first()).toBeAttached()
      const small = await choices.evaluateAll((buttons) =>
        buttons
          .map((button) => ({ name: button.textContent?.trim(), box: button.getBoundingClientRect() }))
          .filter(({ box }) => box.width > 0 && (box.height < 43.5 || box.width < 43.5))
          .map(({ name, box }) => `${name} ${Math.round(box.width)}x${Math.round(box.height)}`)
      )
      expect(small).toEqual([])
    })
  }

  test('the back-to-top button never covers a form', async ({ page }) => {
    await page.goto('/contact')
    const top = page.getByRole('button', { name: 'Back to top of page' })
    const send = page.locator('main form button[type="submit"]').first()
    await send.evaluate((button) => {
      window.scrollTo({ top: button.getBoundingClientRect().top + window.scrollY - window.innerHeight + 150, behavior: 'instant' })
    })
    await expect(top).toHaveCSS('opacity', '0')
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
    await expect(top).toHaveCSS('opacity', '1')
  })
})

test.describe('keyboard', () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })

  test('the first Tab shows the link to the main content, above the header', async ({ page }) => {
    await page.goto('/pricing')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to main content' })
    await expect(skip).toBeFocused()
    const onTop = await skip.evaluate((link) => {
      const box = link.getBoundingClientRect()
      return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2) === link
    })
    expect(onTop).toBe(true)
  })

  test('arrow keys walk through the header menus', async ({ page }) => {
    await page.goto('/pricing')
    const menu = page.getByRole('navigation', { name: 'Primary' })
    const academy = menu.locator('> div > a').first()
    await academy.focus()
    await page.keyboard.press('ArrowDown')
    const links = menu.locator('ul a')
    await expect(links.first()).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(links.nth(1)).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press('ArrowUp')
    await expect(academy).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(academy).not.toBeFocused()
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
    await page.keyboard.press('Escape')
    await expect(links).toHaveCount(0)
  })

  test('arrow keys walk through the languages', async ({ page }) => {
    await page.goto('/pricing')
    const open = page.locator('header button[aria-expanded][aria-label*="anguage"], header button[aria-haspopup]').first()
    await open.focus()
    await page.keyboard.press('ArrowDown')
    const languages = page.locator('header button[aria-pressed]')
    await expect(languages.first()).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(languages.nth(1)).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(languages).toHaveCount(0)
  })

  test('left and right move between filters, up and down keep scrolling the page', async ({ page }) => {
    await page.goto('/academy')
    const filters = page.locator('main button[aria-pressed]')
    // On a busy computer the page may not listen to keys yet: try the first one again until it does.
    await expect(async () => {
      await filters.first().focus()
      await page.keyboard.press('ArrowRight')
      await expect(filters.nth(1)).toBeFocused({ timeout: 500 })
    }).toPass({ timeout: 8000 })
    await expect(filters.nth(1)).toHaveAttribute('aria-pressed', 'false')
    await page.keyboard.press('Enter')
    await expect(filters.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('ArrowLeft')
    await expect(filters.first()).toBeFocused()
    await page.keyboard.press('ArrowLeft')
    await expect(filters.first()).not.toBeFocused()
    const before = await page.evaluate(() => window.scrollY)
    await page.keyboard.press('ArrowDown')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before)
  })
})

test('with a mouse, a row that goes on sideways has a bar to drag', async ({ page, browserName }) => {
  test.skip(browserName === 'firefox', 'the test build of Firefox hides every scrollbar, on any page')
  await page.setViewportSize({ width: 600, height: 800 })
  await page.goto('/library/poomsae')
  const row = page.locator('main .scrollbar-hide').first()
  await expect(row).toBeVisible()
  expect(await row.evaluate((element) => getComputedStyle(element).scrollbarWidth)).toBe('thin')
})
test.describe('what each visitor came for', () => {
  test.use({ viewport: PHONE, isMobile: true, hasTouch: true })

  test('an adult beginner sees the price, the class times and both dojangs on one page', async ({ page }) => {
    await page.goto('/programs/adult-taekwondo')
    const main = page.locator('main')
    await expect(main.getByRole('link', { name: /^Start for \$\d+$/ })).toHaveAttribute('href', '/pricing')
    const where = page.getByRole('region', { name: 'Where to train' })
    await expect(where.getByText('Tuesday to Friday')).toBeVisible()
    await expect(where.getByText('6:00 PM – 8:00 PM').first()).toBeVisible()
    // The classes for children only are not offered to an adult.
    await expect(where.getByText(/Kids/)).toHaveCount(0)
    await expect(where.getByRole('link', { name: /Kouk Khleang/ })).toHaveAttribute('href', '/locations/kouk-khleang-sen-sok')
  })

  test('a parent sees which classes are for children', async ({ page }) => {
    await page.goto('/programs/kids-taekwondo')
    await expect(page.getByRole('region', { name: 'Where to train' }).getByRole('heading', { name: 'Classes for children only' })).toBeVisible()
  })

  test('a student finds the student app in the menu', async ({ page }) => {
    await page.goto('/')
    await page.locator('header button[aria-controls="mobile-menu"]').tap()
    const signIn = page.locator('#mobile-menu').getByRole('link', { name: 'Already a student? Sign in' })
    await signIn.scrollIntoViewIfNeeded()
    await expect(signIn).toHaveAttribute('href', 'https://student.infinitytkd.asia')
  })
})
const DIALOG = '[role="dialog"][aria-modal="true"]'

test.describe('windows that open over the page', () => {
  test.describe('phone', () => {
    test.use({ viewport: PHONE, isMobile: true, hasTouch: true })
    const WINDOWS: [string, RegExp[], RegExp][] = [
      ['/academy', [], /see the course|view syllabus/i],
      // Its cards used to be painted over the window: it opened inside a box that fades in.
      ['/library', [/^Show all/i], /taegeuk/i],
      ['/library/history', [/9 schools/i], /kwan/i],
      ['/library/poomsae', [], /taegeuk/i],
      ['/library/hosinsul', [/^techniques/i], /release|snapping/i],
      ['/achievements', [], /sea games/i],
    ]
    for (const [path, steps, opener] of WINDOWS) {
      test(`${path}: covers the page, fits a finger, turns with the phone, closes with Escape`, async ({ page }) => {
        await page.goto(path)
        const main = page.locator('main')
        const button = main.locator('button, [role="button"]').filter({ hasText: opener }).last()
        const dialog = page.locator(DIALOG)
        // Again if the page's script had not started yet. "Show all" is gone once it has done its work.
        await expect(async () => {
          for (const step of steps) {
            const control = main.getByRole('button', { name: step }).first()
            if (await control.isVisible()) await control.click({ timeout: 2000 })
          }
          await button.click({ timeout: 2000 })
          await expect(dialog).toBeVisible({ timeout: 1000 })
        }).toPass({ timeout: 20_000 })

        for (const size of [PHONE, PHONE_SIDEWAYS]) {
          await page.setViewportSize(size)
          await page.waitForTimeout(400)
          const found = await dialog.evaluate((el) => {
            const cover = el.getBoundingClientRect()
            const over: string[] = []
            // Whatever is painted at these points has to belong to the window.
            for (const x of [0.15, 0.5, 0.85]) {
              for (const y of [0.03, 0.3, 0.5, 0.7, 0.97]) {
                const top = document.elementFromPoint(innerWidth * x, innerHeight * y)
                if (top && !el.contains(top)) over.push(`${x},${y}: ${top.tagName} ${top.className}`.slice(0, 90))
              }
            }
            const small = [...el.querySelectorAll<HTMLElement>('button, a[href]')]
              .map((e) => ({ name: (e.getAttribute('aria-label') || e.textContent || '').trim(), box: e.getBoundingClientRect() }))
              .filter(({ box }) => box.width > 0 && box.height < 43.5)
              .map(({ name, box }) => `${name} ${Math.round(box.height)}px`)
            const close = [...el.querySelectorAll('button')].find((e) => /close/i.test(e.getAttribute('aria-label') ?? ''))?.getBoundingClientRect()
            return { full: cover.top <= 0 && cover.bottom >= innerHeight - 1, over, small, closeOnScreen: Boolean(close && close.top >= 0 && close.bottom <= innerHeight) }
          })
          expect(found, `${size.width}x${size.height}`).toEqual({ full: true, over: [], small: [], closeOnScreen: true })
        }

        await page.keyboard.press('Escape')
        await expect(dialog).toHaveCount(0)
      })
    }
  })

  test('a form opened from a Dan card leads on to the next form of its series', async ({ page }) => {
    await page.goto('/library/poomsae')
    const dialog = page.locator(DIALOG)
    await expect(async () => {
      await page.locator('main button').filter({ hasText: /black belt forms/i }).first().click({ timeout: 2000 })
      await page.locator('main button').filter({ hasText: 'See the details' }).first().click({ timeout: 2000 })
      await expect(dialog).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 20_000 })
    await expect(dialog.getByText(/^[1-9]\d*\/\d+$/)).toBeVisible()
    const title = await dialog.locator('#poomsae-modal-title').innerText()
    await dialog.getByRole('button', { name: 'Next Form' }).click()
    await expect(dialog.locator('#poomsae-modal-title')).not.toHaveText(title)
  })
})