import { expect, test, type Page } from '@playwright/test'
import { setPrefs } from './helpers'

/**
 * The header, menus, tab bar, footer and floating button on every kind of device: a finger on a phone or an iPad
 * (an iPad held sideways is as wide as a laptop, so the desktop header has to work with a finger too), and a mouse or
 * the keyboard on a computer. layout.spec.ts checks that nothing is cut off; these check how it behaves.
 */
const PHONE = { width: 390, height: 844 }
const FOLD = { width: 280, height: 653 } // the cover screen of a Galaxy Fold
const TABLET = { width: 768, height: 1024 }
const TABLET_SIDEWAYS = { width: 1024, height: 768 } // as wide as a laptop, used with a finger
const LAPTOP = { width: 1280, height: 800 }

// No smooth scrolling and no animation delays: the checks read where things end up.
test.use({ reducedMotion: 'reduce' })

/** Scrolls with the wheel in small steps, like a real scroll, then waits for the header to settle. */
async function wheel(page: Page, dy: number) {
  const { width, height } = page.viewportSize()!
  await page.mouse.move(width / 2, height / 2)
  for (let step = 0; step < Math.ceil(Math.abs(dy) / 100); step++) {
    await page.mouse.wheel(0, Math.sign(dy) * 100)
    await page.waitForTimeout(40)
  }
  await page.waitForTimeout(500)
}

const bottomOfPage = (page: Page) => page.evaluate(() => window.scrollTo({ top: 1e9, behavior: 'instant' }))

/* ----------------------------------------------------------------------------------------- a finger */
test.describe('with a finger', () => {
  for (const [name, size] of [
    ['phone', PHONE],
    ['tablet', TABLET],
    ['tablet held sideways', TABLET_SIDEWAYS],
  ] as const) {
    test.describe(name, () => {
      test.use({ viewport: size, hasTouch: true, isMobile: true })

      test('everything in the header, tab bar and footer is at least 44px', async ({ page }) => {
        await setPrefs(page)
        await page.goto('/')
        const small = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('header a, header button, nav[aria-label="Mobile navigation"] a, footer a, footer button')]
            .filter((element) => element.getClientRects().length > 0)
            .map((element) => {
              const box = element.getBoundingClientRect()
              const label = (element.getAttribute('aria-label') || element.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)
              return { label, width: Math.round(box.width), height: Math.round(box.height) }
            })
            .filter((target) => target.width < 44 || target.height < 44)
        )
        expect(small, `too small for a finger: ${JSON.stringify(small)}`).toEqual([])
      })

      test('the drawer links are at least 44px tall', async ({ page }) => {
        test.skip(size.width >= 1024, 'a screen this wide has the desktop header, not the drawer')
        await setPrefs(page)
        await page.goto('/')
        await page.getByRole('button', { name: 'Open menu' }).tap()
        await expect(page.locator('#mobile-menu')).toBeVisible()
        const small = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('#mobile-menu a')]
            .map((element) => ({ label: (element.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), height: Math.round(element.getBoundingClientRect().height) }))
            .filter((target) => target.height < 44)
        )
        expect(small, `too short for a finger: ${JSON.stringify(small)}`).toEqual([])
      })

      test('a tap leaves no button looking hovered', async ({ page }) => {
        await setPrefs(page)
        await page.goto('/')
        const language = page.locator('header').getByRole('button', { name: /Select language/ }).and(page.locator(':visible'))
        const look = () => language.evaluate((element) => {
          const style = getComputedStyle(element)
          return `${style.backgroundColor} ${style.borderTopColor}`
        })
        const before = await look()
        await language.tap()
        await expect(language).toHaveAttribute('aria-expanded', 'true')
        await page.touchscreen.tap(6, size.height / 2) // the page's left margin: nothing there to follow
        await expect(language).toHaveAttribute('aria-expanded', 'false')
        await page.waitForTimeout(500)
        expect(await look(), 'the button looks the way it did before the taps').toBe(before)
      })
    })
  }

  test.describe('tablet held sideways: the desktop header', () => {
    test.use({ viewport: TABLET_SIDEWAYS, hasTouch: true, isMobile: true })

    test('a first tap opens a menu, a second follows the link, a tap elsewhere closes it', async ({ page }) => {
      await setPrefs(page)
      await page.goto('/')
      const academy = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Academy', exact: true })
      await academy.tap()
      await expect(academy, 'the first tap opens the menu').toHaveAttribute('aria-expanded', 'true')
      await expect(page).toHaveURL(/\/$/)
      await page.touchscreen.tap(8, 400)
      await expect(academy, 'a tap on the page closes it').toHaveAttribute('aria-expanded', 'false')
      await academy.tap()
      await expect(academy).toHaveAttribute('aria-expanded', 'true')
      await academy.tap()
      await expect(page, 'the second tap on the title follows the link').toHaveURL(/\/academy$/)
    })

    test('a tap still opens the menu when the browser sends no hover event (Safari on an iPad)', async ({ page }) => {
      await setPrefs(page)
      await page.goto('/')
      const academy = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Academy', exact: true })
      // Safari sends no emulated hover when its last "mouse" spot was already this title, e.g. after a tap on an empty
      // part of the page: only the touch events and the click arrive.
      const tapWithoutHover = () =>
        academy.evaluate((link: HTMLElement) => {
          link.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }))
          link.click()
        })
      await tapWithoutHover()
      await expect(academy, 'the first tap opens the menu').toHaveAttribute('aria-expanded', 'true')
      await expect(page).toHaveURL(/\/$/)
      await tapWithoutHover()
      await expect(page, 'the second tap follows the link').toHaveURL(/\/academy$/)
    })

    test('a tap made while the page is still getting ready opens the menu and leaves it open', async ({ page }) => {
      await setPrefs(page)
      // Next writes to the history while React puts the finished page in place, and the header's start-up code runs a
      // moment later. A tap in between used to open the menu and lose it again.
      await page.addInitScript(() => {
        const write = history.replaceState
        history.replaceState = function (...args) {
          history.replaceState = write
          queueMicrotask(() => {
            const link = document.querySelector<HTMLElement>('nav[aria-label="Primary"] a[href="/academy"]')
            link?.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }))
            link?.click()
            document.documentElement.dataset.tapped = String(Boolean(link))
          })
          return write.apply(this, args)
        }
      })
      await page.goto('/')
      await expect(page.locator('html')).toHaveAttribute('data-tapped', 'true')
      await page.waitForTimeout(500)
      const academy = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Academy', exact: true })
      await expect(academy).toHaveAttribute('aria-expanded', 'true')
      await expect(page).toHaveURL(/\/$/)
    })

    test('the language list closes when the page is tapped', async ({ page }) => {
      await setPrefs(page)
      await page.goto('/')
      const language = page.locator('header').getByRole('button', { name: /Select language/ }).and(page.locator(':visible'))
      await language.tap()
      await expect(language).toHaveAttribute('aria-expanded', 'true')
      await page.touchscreen.tap(8, 400)
      await expect(language).toHaveAttribute('aria-expanded', 'false')
    })
  })

  test.describe('phone', () => {
    test.use({ viewport: PHONE, hasTouch: true, isMobile: true })

    test('the five tab labels share one baseline', async ({ page }) => {
      await setPrefs(page)
      await page.goto('/')
      const tops = await page.evaluate(() =>
        [...document.querySelectorAll('nav[aria-label="Mobile navigation"] a')].map((tab) => Math.round(tab.lastElementChild!.getBoundingClientRect().top))
      )
      expect(tops).toHaveLength(5)
      expect(new Set(tops).size, `label tops: ${tops.join(', ')}`).toBe(1)
    })

    test('keyboard focus cannot reach the page behind the open drawer', async ({ page }) => {
      await setPrefs(page)
      await page.goto('/')
      await page.getByRole('button', { name: 'Open menu' }).tap()
      await expect(page.locator('#mobile-menu')).toBeVisible()
      await expect(page.locator('main'), 'the page behind is switched off').toHaveAttribute('inert', '')
      for (let step = 0; step < 40; step++) {
        await page.keyboard.press('Tab')
        const behind = await page.evaluate(() => !!document.activeElement?.closest('main, footer, nav[aria-label="Mobile navigation"]'))
        expect(behind, `Tab ${step + 1} moved focus into the page behind the drawer`).toBe(false)
      }
      await page.keyboard.press('Escape')
      await expect(page.locator('#mobile-menu')).toBeHidden()
      await expect(page.locator('main'), 'the page is switched back on').not.toHaveAttribute('inert', '')
    })

    test('the header and tab bar come back when keyboard focus reaches them', async ({ page }) => {
      await setPrefs(page)
      await page.goto('/pricing')
      await wheel(page, 900)
      const moved = (page: Page) => page.evaluate(() => getComputedStyle(document.querySelector('header')!).transform !== 'none' && new DOMMatrix(getComputedStyle(document.querySelector('header')!).transform).m42 < -1)
      expect(await moved(page), 'the header is tucked away after scrolling down').toBe(true)
      await page.evaluate(() => document.querySelector<HTMLElement>('header a[aria-label="Infinity Taekwondo Home"]')!.focus())
      await expect.poll(() => moved(page), { message: 'focus on a header control brings the header back' }).toBe(false)
    })

    test('the browser toolbar colour follows the theme chosen on the page', async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'light' })
      await setPrefs(page, { theme: 'light' })
      await page.goto('/')
      const colours = () => page.evaluate(() => [...document.querySelectorAll('meta[name="theme-color"]')].map((tag) => tag.getAttribute('content')))
      await page.getByRole('button', { name: 'Switch to dark theme' }).tap()
      await expect.poll(colours).toEqual(['#000000', '#000000'])
      await page.getByRole('button', { name: 'Switch to light theme' }).tap()
      await expect.poll(colours).toEqual(['#ffffff', '#ffffff'])
    })
  })

  test.describe('the narrowest screen (a Galaxy Fold, folded)', () => {
    test.use({ viewport: FOLD, hasTouch: true, isMobile: true })

    test('the header and the tab bar fit without touching or cutting words short', async ({ page }) => {
      await setPrefs(page)
      await page.goto('/')
      const fit = await page.evaluate(() => {
        const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
        const logo = box('header a[aria-label="Infinity Taekwondo Home"]')
        const language = [...document.querySelectorAll('header button[aria-expanded]')].find((button) => button.getClientRects().length)!.getBoundingClientRect()
        const cut = [...document.querySelectorAll<HTMLElement>('nav[aria-label="Mobile navigation"] a span:last-child')]
          .filter((label) => label.scrollWidth > label.clientWidth)
          .map((label) => label.textContent)
        return { gap: Math.round(language.left - logo.right), cut }
      })
      expect(fit.gap, 'space between the logo and the language button').toBeGreaterThanOrEqual(4)
      expect(fit.cut, 'tab labels that end in "..."').toEqual([])
    })
  })
})

/* ------------------------------------------------------------------------- a mouse and the keyboard */
test.describe('with a mouse and the keyboard', () => {
  test.use({ viewport: LAPTOP })

  // The Library panel is wide and starts below the header: the pointer has to cross a gap to reach it, and a diagonal to
  // the link at its far end clips the next title ("Achievements") on the way. Neither may close or swap the menu.
  for (const [where, link] of [
    ['a card at the near end', (page: Page) => page.locator('header a[href^="/library/"]').first()],
    ['the "View all" link at the far end', (page: Page) => page.getByRole('link', { name: /view all \d+ disciplines/i })],
  ] as const) {
    test(`the Library menu stays open on a mouse path from its title to ${where}`, async ({ page }) => {
      await setPrefs(page)
      await page.goto('/')
      const library = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Library', exact: true })
      const title = (await library.boundingBox())!
      await page.mouse.move(title.x + title.width / 2, title.y + title.height / 2, { steps: 6 })
      const panel = page.getByText('Techniques, step by step')
      await expect(panel).toBeVisible()
      const target = (await link(page).boundingBox())!
      await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, { steps: 40 })
      await page.waitForTimeout(300)
      await expect(panel, 'still open after the path').toBeVisible()
      await page.mouse.move(LAPTOP.width / 2, LAPTOP.height - 20, { steps: 8 })
      await expect(panel, 'closes once the mouse has left').toBeHidden()
    })
  }

  test('resting the mouse on the next title swaps the open menu to it', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/')
    const titles = page.getByRole('navigation', { name: 'Primary' })
    const library = titles.getByRole('link', { name: 'Library', exact: true })
    // This title is "Achievements", "Coaches" or "Coaches & Students", depending on what the site has to show (config/navigation.ts).
    const from = (await library.boundingBox())!
    const next = titles.getByRole('link', { name: /^(Achievements|Coaches|Coaches & Students)$/ })
    const to = (await next.boundingBox())!
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2, { steps: 6 })
    await expect(library).toHaveAttribute('aria-expanded', 'true')
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 })
    await expect(next, 'the menu follows the pointer once it rests on a title').toHaveAttribute('aria-expanded', 'true')
    await expect(library).toHaveAttribute('aria-expanded', 'false')
  })

  test('Escape from inside a menu puts focus back on its title', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/')
    const academy = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Academy', exact: true })
    await academy.focus()
    await expect(academy).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Tab') // into the panel
    expect(await page.evaluate(() => !!document.activeElement?.closest('header [class*="animate-fade-in-up"]'))).toBe(true)
    await page.keyboard.press('Escape')
    await expect(academy).toHaveAttribute('aria-expanded', 'false')
    await expect(academy, 'focus is back on the title, not lost to the page').toBeFocused()
  })

  test('tabbing backwards up a long page never leaves a link behind the header', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/pricing')
    await bottomOfPage(page)
    await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('main a, main button, footer a')].filter((element) => element.getClientRects().length).at(-1)?.focus())
    const hidden: string[] = []
    for (let step = 0; step < 60; step++) {
      await page.keyboard.press('Shift+Tab')
      const look = () => page.evaluate(() => {
        const element = document.activeElement
        // The skip link is meant to appear over the header (it is fixed), like the header's own controls.
        if (!element || element === document.body || element.closest('header') || getComputedStyle(element).position === 'fixed') return null
        const box = element.getBoundingClientRect()
        const headerBottom = document.querySelector('header')!.getBoundingClientRect().bottom
        return {
          top: Math.round(box.top),
          // How much of it shows below the header, and how much it needs (all of a link, 40px of a big area).
          shown: Math.min(box.bottom, window.innerHeight) - Math.max(box.top, headerBottom),
          needed: Math.min(box.height, 40),
          label: (element.getAttribute('aria-label') || element.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24),
        }
      })
      let state = await look()
      // Safari glides to it, so give the page a moment to arrive.
      for (let wait = 0; wait < 8 && state && state.shown < state.needed; wait++) {
        await page.waitForTimeout(100)
        state = await look()
      }
      // Browsers differ in how far they scroll to a big element (the pricing table's scroll area): Firefox leaves it
      // where it is when part of it shows. A small element must be fully clear of the header.
      if (state && state.shown < state.needed) hidden.push(`${state.label} at ${state.top}px`)
    }
    expect(hidden, 'focused links hidden behind the header').toEqual([])
  })
})

/* --------------------------------------------------------------------------------------- scrolling */
test.describe('bars that stay under the header while you read', () => {
  for (const path of ['/academy', '/about', '/library/poomsae']) {
    for (const [name, size, touch] of [
      ['phone', PHONE, true],
      ['tablet', TABLET, true],
      ['laptop', LAPTOP, false],
    ] as const) {
      test(`${path} on a ${name}`, async ({ browser }) => {
        const context = await browser.newContext({ viewport: size, hasTouch: touch, isMobile: touch, reducedMotion: 'reduce' })
        const page = await context.newPage()
        await setPrefs(page)
        await page.goto(path)
        const probe = () =>
          page.evaluate(() => {
            const bar = document.querySelector('main .sticky-under-header')!
            return { barTop: Math.round(bar.getBoundingClientRect().top), headerBottom: Math.round(document.querySelector('header')!.getBoundingClientRect().bottom) }
          })
        await wheel(page, 1300)
        const down = await probe()
        // Stuck: on screen, and touching the header, or the top edge while the header is tucked away (phones, tablets).
        expect(down.barTop, 'the bar did not scroll away with the page').toBeGreaterThanOrEqual(-1)
        expect(down.barTop, 'no strip of page between the header and the bar').toBeLessThanOrEqual(Math.max(0, down.headerBottom) + 1)
        await wheel(page, -150)
        const up = await probe()
        expect(Math.abs(up.barTop - (up.headerBottom - 1)), `bar top ${up.barTop}px, header bottom ${up.headerBottom}px`).toBeLessThanOrEqual(2)
        await context.close()
      })
    }
  }
})

test.describe('the back-to-top button and the footer', () => {
  for (const width of [390, 768, 1024, 1280]) {
    test(`do not overlap at the end of the page, ${width}px wide`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await setPrefs(page)
      await page.goto('/')
      await bottomOfPage(page)
      const button = page.getByRole('button', { name: 'Back to top of page' })
      await expect(button).toHaveCSS('opacity', '1')
      const covered = await page.evaluate(() => {
        const cover = document.querySelector('button[aria-label="Back to top of page"]')!.getBoundingClientRect()
        const hits: string[] = []
        const walker = document.createTreeWalker(document.querySelector('footer')!, NodeFilter.SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (!node.textContent?.trim()) continue
          const range = document.createRange()
          range.selectNodeContents(node)
          for (const box of range.getClientRects()) {
            const overlaps = box.left < cover.right && box.right > cover.left && box.top < cover.bottom && box.bottom > cover.top
            if (overlaps) hits.push(node.textContent.trim().slice(0, 40))
          }
        }
        return hits
      })
      expect(covered, 'footer text under the button').toEqual([])
    })
  }
})

/* --------------------------------------------------------------------------------------- the rest */
test.describe('the header in the tightest desktop widths', () => {
  test.use({ viewport: TABLET_SIDEWAYS })

  for (const lang of ['km', 'en']) {
    test(`keeps its parts apart at 1024px in ${lang === 'km' ? 'Khmer (the longest titles)' : 'English'}`, async ({ page }) => {
      await setPrefs(page, { lang })
      await page.goto('/')
      const gaps = await page.evaluate(() => {
        const visible = (element: Element) => element.getClientRects().length > 0
        const logo = document.querySelector('header a[aria-label="Infinity Taekwondo Home"]')!.getBoundingClientRect()
        const titles = [...document.querySelectorAll('nav[aria-label="Primary"] > a, nav[aria-label="Primary"] > div > a')].filter(visible).map((title) => title.getBoundingClientRect())
        const language = [...document.querySelectorAll('header button[aria-expanded]')].find(visible)!.getBoundingClientRect()
        return { logoToFirstTitle: Math.round(titles[0].left - logo.right), lastTitleToLanguage: Math.round(language.left - titles.at(-1)!.right) }
      })
      expect(gaps.logoToFirstTitle, 'logo to first menu title').toBeGreaterThanOrEqual(8)
      expect(gaps.lastTitleToLanguage, 'last menu title to the language button').toBeGreaterThanOrEqual(8)
    })
  }
})

test.describe('Windows high-contrast mode', () => {
  test.use({ viewport: PHONE })

  test('the menu button still shows its three lines', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' })
    await setPrefs(page)
    await page.goto('/')
    const icon = page.getByRole('button', { name: 'Open menu' }).locator('svg')
    await expect(icon, 'drawn with strokes, which keep the text colour; filled boxes are repainted to nothing').toBeVisible()
    expect(await icon.locator('path').evaluate((path) => getComputedStyle(path).stroke), 'the lines have a colour').not.toBe('none')
  })
})
