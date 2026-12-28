import { expect, test, type Page, type Route } from '@playwright/test'
import { km } from '../../data/translations/km'
import { setPrefs } from './helpers'

interface FormUnderTest {
  name: string
  path: string
  endpoint: string
  /** Fills every required field with valid values. */
  fill: (page: Page) => Promise<void>
  /** The field that, when filled, must hold a real email address. */
  email: string
  /** A required field that must keep what the visitor typed when sending fails. */
  kept: [selector: string, value: RegExp]
}

const FORMS: FormUnderTest[] = [
  {
    name: 'contact',
    path: '/contact',
    endpoint: '/api/contact',
    email: '#contact-email',
    kept: ['#contact-reach', /012 345 678/],
    fill: async (page) => {
      await page.locator('#contact-name').fill('Test Student')
      await page.locator('#contact-reach').fill('012 345 678')
      await page.locator('#contact-message').fill('Hello, I would like to book a free trial class.')
    },
  },
  {
    name: 'join the team',
    path: '/join-team',
    endpoint: '/api/join-team',
    email: '#join-email',
    kept: ['#join-email', /@/],
    fill: async (page) => {
      await page.locator('#join-name').fill('Master Test')
      await page.locator('#join-phone').fill('+855 12 345 678')
      await page.locator('#join-email').fill('coach@example.com')
      await page.locator('#join-why').fill('Fifteen years of coaching poomsae and kyorugi at club and national level.')
    },
  },
  {
    name: 'incubator',
    path: '/incubator',
    endpoint: '/api/incubator',
    email: '#incubator-email',
    kept: ['#incubator-email', /@/],
    fill: async (page) => {
      await page.locator('#incubator-name').fill('Test Student')
      await page.locator('#incubator-belt').fill('Green Belt')
      await page.locator('#incubator-phone').fill('+855 12 345 678')
      await page.locator('#incubator-email').fill('student@example.com')
      await page.locator('#incubator-summary').fill('A free beginner class for the children in my school.')
    },
  },
]

/** Intercepts the form's API endpoint, counting the calls that reach it. */
async function mockApi(page: Page, endpoint: string, respond: (route: Route) => Promise<void>) {
  const state = { calls: 0 }
  await page.route(`**${endpoint}`, async (route) => {
    state.calls++
    await respond(route)
  })
  return state
}

const submitButton = (page: Page) => page.locator('form button[type="submit"]')
// The form's own error message (Next also keeps an empty route announcer with role=alert on every page).
const formAlert = (page: Page) => page.locator('form [role="alert"]')

test.use({ viewport: { width: 1280, height: 800 } })

for (const form of FORMS) {
  test.describe(`${form.name} form`, () => {
    test.beforeEach(async ({ page }) => {
      await setPrefs(page)
      await page.goto(form.path)
    })

    test('an empty form is blocked before anything is sent', async ({ page }) => {
      const api = await mockApi(page, form.endpoint, (route) => route.fulfill({ json: { success: true } }))
      await submitButton(page).click()
      await page.waitForTimeout(400)
      expect(api.calls).toBe(0)
      await expect(page.locator('input:invalid, textarea:invalid').first()).toBeVisible()
    })

    test('a malformed email is blocked before anything is sent', async ({ page }) => {
      const api = await mockApi(page, form.endpoint, (route) => route.fulfill({ json: { success: true } }))
      await form.fill(page)
      await page.locator(form.email).fill('not-an-email')
      await submitButton(page).click()
      await page.waitForTimeout(400)
      expect(api.calls).toBe(0)
      await expect(page.locator(`${form.email}:invalid`)).toHaveCount(1)
    })

    test('a successful send shows the confirmation, and it stays', async ({ page }) => {
      const api = await mockApi(page, form.endpoint, (route) => route.fulfill({ json: { success: true, message: 'Sent.' } }))
      await form.fill(page)
      await page.clock.install()
      await submitButton(page).click()
      const confirmation = page.locator('main [role="status"]').filter({ hasText: /thank you|we have/i })
      await expect(confirmation).toBeFocused()
      await expect(submitButton(page)).toBeHidden()
      expect(api.calls).toBe(1)
      // It used to be replaced by an empty form after 4 or 5 seconds.
      await page.clock.runFor(60_000)
      await expect(confirmation).toBeVisible()
      await expect(submitButton(page)).toBeHidden()
    })

    test('a server error is explained and the form stays usable', async ({ page }) => {
      await mockApi(page, form.endpoint, (route) =>
        route.fulfill({ status: 502, json: { error: 'We could not deliver your message right now. Please reach us on WhatsApp or by phone instead.' } })
      )
      await form.fill(page)
      await submitButton(page).click()
      await expect(formAlert(page)).toBeVisible()
      await expect(submitButton(page)).toBeEnabled()
      await expect(page.locator(form.kept[0])).toHaveValue(form.kept[1])
    })

    test('what went wrong is said right above the button, in view', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 760 })
      await mockApi(page, form.endpoint, (route) => route.fulfill({ status: 502, json: { error: 'Delivery failed.' } }))
      await form.fill(page)
      await submitButton(page).click()
      await expect(formAlert(page)).toBeInViewport()
      const [alert, button] = await Promise.all([formAlert(page).boundingBox(), submitButton(page).boundingBox()])
      expect(alert!.y + alert!.height).toBeLessThanOrEqual(button!.y)
      expect(button!.y - alert!.y - alert!.height).toBeLessThan(120)
    })

    test('a network failure is explained and the form stays usable', async ({ page }) => {
      await mockApi(page, form.endpoint, (route) => route.abort('failed'))
      await form.fill(page)
      await submitButton(page).click()
      await expect(formAlert(page)).toBeVisible()
      await expect(submitButton(page)).toBeEnabled()
    })

    test('a double click sends only once', async ({ page }) => {
      const api = await mockApi(page, form.endpoint, async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 700))
        await route.fulfill({ json: { success: true } })
      })
      await form.fill(page)
      await submitButton(page).dblclick()
      await page.waitForTimeout(1200)
      expect(api.calls).toBe(1)
    })
  })
}

test.describe('an error message follows the language', () => {
  for (const form of FORMS) {
    test(`that arrives after it (${form.name})`, async ({ page }) => {
      await mockApi(page, form.endpoint, (route) => route.fulfill({ status: 502, json: { error: 'Delivery failed.' } }))
      await setPrefs(page, { lang: 'km' })
      // On a slow connection the page is still English when the visitor presses Send.
      let arrive = () => {}
      const arrived = new Promise<void>((resolve) => {
        arrive = resolve
      })
      await page.route('**/_next/static/**/*.js*', async (route) => {
        const response = await route.fetch()
        const body = await response.text()
        if (body.includes(km.contact.errors.reach)) await arrived
        await route.fulfill({ response, body })
      })
      await page.goto(form.path)
      await form.fill(page)
      await submitButton(page).click()
      await expect(formAlert(page)).toHaveText('Delivery failed.')
      arrive()
      await expect(page.locator('html')).toHaveAttribute('lang', 'km')
      await expect(formAlert(page)).toHaveText(/\p{Script=Khmer}/u)
      // Pages fetched in the background may still be on their way.
      await page.unrouteAll({ behavior: 'ignoreErrors' })
    })
  }

  test('that the visitor chooses while it is shown (contact)', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/contact')
    await FORMS[0].fill(page)
    await page.locator('#contact-reach').fill('123')
    await submitButton(page).click()
    await expect(formAlert(page)).toContainText('Please give a phone number')
    const visible = page.locator(':visible')
    await page.locator('header').getByRole('button', { name: /select language/i }).and(visible).click()
    await page.locator('header button[lang="ko"]').and(visible).click()
    await expect(formAlert(page)).toHaveText(/\p{Script=Hangul}/u)
  })
})

test.describe('contact form: how we reach the visitor', () => {
  const send = async (page: Page, lang: string, path: string, fill: () => Promise<void>) => {
    let sent: Record<string, string> | undefined
    await page.route('**/api/contact', async (route) => {
      sent = route.request().postDataJSON()
      await route.fulfill({ json: { success: true } })
    })
    await setPrefs(page, { lang })
    await page.goto(path)
    // The page is English until the saved language has arrived. Send is pressed after that.
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.locator('html')).not.toHaveAttribute('data-language-arriving')
    await fill()
    await submitButton(page).click()
    return () => sent
  }

  test('a Telegram name is enough: no email needed, and the academy always gets the subject in English', async ({ page }) => {
    const sent = await send(page, 'km', '/contact?subject=Free%20Trial%20Booking', async () => {
      await page.locator('#contact-name').fill('សុខា')
      await page.locator('#contact-reach').fill('@sokha_dara')
      // The page's Khmer arrives a moment after the page; on a busy computer the test was faster.
      await expect(page.locator('#contact-message')).toHaveValue(/\p{Script=Khmer}/u)
    })
    await expect(submitButton(page)).toBeHidden()
    expect(sent()).toMatchObject({ reach: '@sokha_dara', email: '', subject: 'Free trial class' })
    // The ready-made message is in the visitor's language.
    expect(sent()?.message).toContain('ថ្នាក់សាកល្បងឥតគិតថ្លៃ')
  })

  test('something that is neither a phone number nor a Telegram name is explained in the visitor’s language', async ({ page }) => {
    const sent = await send(page, 'km', '/contact', async () => {
      await page.locator('#contact-name').fill('សុខា')
      await page.locator('#contact-reach').fill('123')
      await page.locator('#contact-message').fill('សួស្តី')
    })
    await expect(formAlert(page)).toContainText('លេខទូរស័ព្ទ ឬឈ្មោះ Telegram')
    expect(sent()).toBeUndefined()
  })

  test('the ready-made message follows the language, but never replaces what the visitor wrote', async ({ page }) => {
    await setPrefs(page)
    await page.goto('/contact?subject=Free%20Trial%20Booking')
    const message = page.locator('#contact-message')
    await expect(message).toHaveValue(/book a free trial class/)
    const choose = async (language: string) => {
      const visible = page.locator(':visible')
      await page.locator('header').getByRole('button', { name: /Select language/ }).and(visible).click()
      await page.locator(`header button[lang="${language}"]`).and(visible).click()
    }
    // Khmer has an address of its own; what the link asked for goes along.
    await choose('km')
    await expect(page).toHaveURL('/km/contact?subject=Free%20Trial%20Booking')
    await expect(message).toHaveValue(/ថ្នាក់សាកល្បងឥតគិតថ្លៃ/)
    await page.locator('#contact-name').fill('Sok Dara')
    await message.fill('My own words')
    await choose('en')
    await expect(page).toHaveURL('/contact?subject=Free%20Trial%20Booking')
    await expect(message).toHaveValue('My own words')
    await expect(page.locator('#contact-name')).toHaveValue('Sok Dara')

    // Only for that one move: the next visit to the page starts empty.
    await page.locator('footer a[href="/faq"]').first().click()
    await expect(page).toHaveURL('/faq')
    await page.goBack()
    await expect(page).toHaveURL('/contact?subject=Free%20Trial%20Booking')
    await expect(message).toHaveValue(/book a free trial class/)
    await expect(page.locator('#contact-name')).toHaveValue('')
  })
})

test('a message that cannot be sent can go by WhatsApp or Telegram, already typed', async ({ page }) => {
  const contact = FORMS[0]
  await setPrefs(page)
  await page.goto(contact.path)
  await mockApi(page, contact.endpoint, (route) => route.fulfill({ status: 502, json: { error: 'Delivery failed.' } }))
  await contact.fill(page)
  await expect(page.locator('main form a[href*="wa.me"]')).toHaveCount(0)
  await submitButton(page).click()
  for (const host of ['wa.me', 't.me']) {
    const link = page.locator(`main form a[href*="${host}"]`)
    await expect(link).toBeVisible()
    expect(new URL((await link.getAttribute('href'))!).searchParams.get('text')).toBe('Hello, I would like to book a free trial class.\nTest Student')
  }
})
