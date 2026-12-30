import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { chartFiles } from '../../data/chartFiles'
import { overflowX, setPrefs, trackErrors } from './helpers'

/** Two pages people pass on: a name in Korean on a black belt, and the free charts. */
const LANGUAGES = ['en', 'km', 'zh', 'ko'] as const

const open = async (page: Page, path: string, lang: (typeof LANGUAGES)[number] = 'en') => {
  await setPrefs(page, { lang })
  await page.goto(path)
  await expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${lang}`))
}

const fields = (page: Page) => {
  const inputs = page.locator('main input[type="text"]')
  return { name: inputs.nth(0), korean: inputs.nth(1) }
}
/** The finished file, shown over the drawing. */
const picture = (page: Page) => page.locator('main figure img')
const sizeOf = (page: Page) => picture(page).evaluate((image: HTMLImageElement) => image.decode().then(() => [image.naturalWidth, image.naturalHeight]))

test.describe('your name in Korean', () => {
  test('a typed name appears in Korean, and the visitor can correct it', async ({ page }) => {
    const errors = trackErrors(page)
    await open(page, '/korean-name')
    await expect(picture(page)).toHaveAttribute('alt', /태권도/)

    const { name, korean } = fields(page)
    await name.fill('Dara')
    await expect(korean).toHaveValue('다라')
    await expect(picture(page)).toHaveAttribute('alt', /Dara.*다라/)
    expect(await sizeOf(page)).toEqual([1080, 1350])

    await korean.fill('달아')
    await expect(name).toHaveValue('Dara')
    await expect(picture(page)).toHaveAttribute('alt', /달아/)

    // Another name starts with our spelling again.
    await name.fill('Mony')
    await expect(korean).not.toHaveValue('달아')
    expect(errors).toEqual([])
  })

  test('a name in Khmer letters gets a friendly hint, and no empty belt', async ({ page }) => {
    await open(page, '/korean-name')
    await fields(page).name.fill('សុខា')
    await expect(page.locator('main [role="alert"]')).toHaveText(/English letters/)
    await expect(picture(page)).toHaveAttribute('alt', /태권도/)
  })

  test('choosing the same size again, or typing nothing new, keeps the picture ready', async ({ page }) => {
    await open(page, '/korean-name')
    const button = page.getByRole('button', { name: 'Save picture' })
    await expect(button).toBeEnabled()
    await page.getByRole('main').getByText('Post', { exact: true }).click()
    await expect(button).toBeEnabled()
    await fields(page).name.fill('សុខា')
    await expect(page.locator('main [role="alert"]')).toBeVisible()
    await expect(button).toBeEnabled()
  })

  test('a name typed before the page is ready is used', async ({ page }) => {
    let arrive = () => {}
    const arrived = new Promise<void>((resolve) => { arrive = resolve })
    await page.route('**/_next/static/**/*.js*', async (route) => {
      await arrived
      await route.continue().catch(() => undefined)
    })
    await setPrefs(page)
    await page.goto('/korean-name', { waitUntil: 'commit' })
    await fields(page).name.fill('Dara')
    arrive()
    await expect(fields(page).korean).toHaveValue('다라')
    await expect(picture(page)).toHaveAttribute('alt', /Dara.*다라/)
  })

  test('the story picture is as tall as a phone', async ({ page }) => {
    await open(page, '/korean-name')
    await fields(page).name.fill('Sokha')
    await page.getByRole('main').getByText('Story', { exact: true }).click()
    await expect(picture(page)).toBeVisible()
    expect(await sizeOf(page)).toEqual([1080, 1920])
  })

  test('the picture is saved under a neutral name', async ({ page }) => {
    await open(page, '/korean-name')
    await fields(page).name.fill('Bopha')
    const button = page.getByRole('button', { name: 'Save picture' })
    await expect(button).toBeEnabled()
    const [download] = await Promise.all([page.waitForEvent('download'), button.click()])
    expect(download.suggestedFilename()).toBe('my-name-in-korean.jpg')
    const bytes = readFileSync(await download.path())
    expect([bytes[0], bytes[1]]).toEqual([0xff, 0xd8])
    expect(bytes.length).toBeLessThan(600_000)
    await expect(page.locator('main [role="status"]')).toHaveText(/downloads/)
  })

  test('sharing hands the picture, and nothing else, to the phone', async ({ page }) => {
    await page.addInitScript(() => {
      const shared: { keys: string[]; files: { name: string; type: string; size: number }[] }[] = []
      Object.assign(window, { shared })
      Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true })
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async (data: ShareData) => void shared.push({ keys: Object.keys(data), files: (data.files ?? []).map(({ name, type, size }) => ({ name, type, size })) }),
      })
    })
    await open(page, '/korean-name')
    await fields(page).name.fill('Vanna')
    const button = page.getByRole('main').getByRole('button', { name: 'Share', exact: true })
    await expect(button).toBeEnabled()
    await button.click()
    const shared = await page.evaluate(() => (window as unknown as { shared: { keys: string[]; files: { name: string; type: string; size: number }[] }[] }).shared)
    expect(shared).toHaveLength(1)
    expect(shared[0].keys).toEqual(['files'])
    expect(shared[0].files[0]).toMatchObject({ name: 'my-name-in-korean.jpg', type: 'image/jpeg' })
    expect(shared[0].files[0].size).toBeGreaterThan(20_000)
  })

  test('the name never leaves the page', async ({ page, context }) => {
    const sent: string[] = []
    page.on('request', (request) => sent.push(`${request.url()} ${request.postData() ?? ''}`))
    await open(page, '/korean-name')
    const { name, korean } = fields(page)
    await name.fill('Zzyvor')
    await name.press('Enter')
    await expect(picture(page)).toHaveAttribute('alt', /Zzyvor/)
    const spelling = await korean.inputValue()
    expect(spelling).not.toBe('')
    const button = page.getByRole('button', { name: 'Save picture' })
    await Promise.all([page.waitForEvent('download'), button.click()])
    // Long enough for the visit counter to report, if it wanted to.
    await page.waitForTimeout(1_000)

    const kept = await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, history.state, document.title]))
    const everywhere = [page.url(), kept, JSON.stringify(await context.cookies()), ...sent.filter((line) => !line.startsWith('blob:'))].join('\n')
    for (const secret of ['Zzyvor', 'zzyvor', spelling, encodeURIComponent(spelling)]) expect(everywhere).not.toContain(secret)
  })

  for (const lang of LANGUAGES) {
    test(`it fits a small phone, a phone lying down and a computer (${lang})`, async ({ page }) => {
      await open(page, '/korean-name', lang)
      await fields(page).name.fill('Chanmonyrath')
      for (const [width, height] of [[320, 640], [844, 390], [1440, 900]]) {
        await page.setViewportSize({ width, height })
        await expect(picture(page)).toBeVisible()
        expect(await overflowX(page), `${width} px`).toBeLessThanOrEqual(0)
      }
    })
  }

  test('the belt font loads here and nowhere else', async ({ page }) => {
    const fonts: string[] = []
    page.on('request', (request) => { if (request.resourceType() === 'font') fonts.push(request.url()) })
    await open(page, '/')
    await page.waitForLoadState('networkidle')
    const elsewhere = new Set(fonts)
    fonts.length = 0
    await page.goto('/korean-name')
    await expect(picture(page)).toBeVisible()
    expect(fonts.filter((url) => !elsewhere.has(url)).length).toBeGreaterThan(0)
  })
})

test.describe('the free charts', () => {
  for (const lang of LANGUAGES) {
    test(`every chart has a preview, a PDF and a picture (${lang})`, async ({ page, request }) => {
      const errors = trackErrors(page)
      await open(page, '/charts', lang)
      const cards = page.locator('main li:has(a[download])')
      await expect(cards).toHaveCount(chartFiles.length)
      for (const [index, file] of chartFiles.entries()) {
        const card = cards.nth(index)
        await card.scrollIntoViewIfNeeded()
        await expect.poll(() => card.locator('img').evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
        await expect(card.locator(`a[download][href="${file.pdf}"]`)).toBeVisible()
        await expect(card.locator(`a[download][href="${file.picture}"]`)).toBeVisible()
        const pdf = await request.get(file.pdf)
        expect(pdf.headers()['content-type']).toContain('application/pdf')
        const body = await pdf.body()
        expect(body.subarray(0, 5).toString()).toBe('%PDF-')
        expect(body.length).toBe(file.pdfSize)
      }
      expect(await overflowX(page)).toBeLessThanOrEqual(0)
      expect(errors).toEqual([])
    })
  }

  test('the Khmer charts stay hidden until a reader has approved them', async ({ page, request }) => {
    await open(page, '/charts', 'km')
    await expect(page.locator('main a[href*="-km."]')).toHaveCount(0)
    expect((await request.get('/charts/taekwondo-belt-order-km.pdf')).status()).toBe(404)
  })
})
