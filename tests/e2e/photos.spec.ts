/**
 * Photos are sharp on every screen: the browser asks for a file with at least as many dots as the photo is drawn with.
 *
 * With `object-cover` a photo can be drawn much wider than its frame. When `sizes` names the frame's width, the browser
 * fetches a file that is too small and stretches it: on computers the first screen's photo had only 66 to 83% of the dots
 * it needed (2026-12-28). No photo is downloaded here, only the address that the browser picks is read.
 */
import { expect, test } from '@playwright/test'
import { ALL_PHOTOS } from '@/data/articlePhotos'

const SCREENS = [
  { name: 'phone', width: 390, height: 844, deviceScaleFactor: 3 },
  { name: 'tablet', width: 820, height: 1180, deviceScaleFactor: 2 },
  { name: 'laptop', width: 1366, height: 768, deviceScaleFactor: 1 },
  { name: 'laptop at 125%', width: 1536, height: 864, deviceScaleFactor: 1.25 },
  { name: 'MacBook', width: 1440, height: 900, deviceScaleFactor: 2 },
  { name: 'big screen', width: 1920, height: 1080, deviceScaleFactor: 1 },
]
const PAGES = ['/', '/about', '/academy', '/free-class', '/locations', '/programs/adult-taekwondo', '/programs/teen-taekwondo', '/locations/olympic-stadium', '/blog', '/blog/how-to-kick-higher']

for (const { name, width, height, deviceScaleFactor } of SCREENS) {
  test(`photos have enough dots on a ${name}`, async ({ browser }) => {
    test.setTimeout(90_000)
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor, serviceWorkers: 'block' })
    const page = await context.newPage()
    await page.route(/_next\/image/, (route) =>
      route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"/>' })
    )
    const soft: string[] = []
    let seen = 0
    for (const path of PAGES) {
      await page.goto(path, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('h1').first()).toBeVisible()
      // Photos further down load when you come near them; ask for all of them now.
      await page.evaluate(() => Array.from(document.images, (image) => (image.loading = 'eager')))
      const photos = await page.evaluate(async () => {
        const own = Array.from(document.images).filter((image) => decodeURIComponent(image.srcset).includes('/photos/'))
        await Promise.all(own.map((image) => image.decode().catch(() => undefined)))
        return own.map((image) => {
          const frame = image.getBoundingClientRect()
          return { address: image.currentSrc, width: frame.width, height: frame.height, fit: getComputedStyle(image).objectFit }
        })
      })
      for (const photo of photos) {
        if (photo.width < 100) continue
        const query = new URL(photo.address).searchParams
        const src = query.get('url') ?? ''
        const file = ALL_PHOTOS[src]
        expect(file, `${path}: ${src} is not listed in data/sitePhotos.ts`).toBeTruthy()
        const drawn = photo.fit === 'cover' ? Math.max(photo.width, (photo.height * file.width) / file.height) : photo.width
        // A photo cannot have more dots than its own file.
        const needed = Math.min(drawn * deviceScaleFactor, file.width)
        const asked = Math.min(Number(query.get('w')), file.width)
        seen += 1
        if (asked < needed * 0.95) soft.push(`${path}: ${src} needs ${Math.round(needed)}, asked for ${asked}`)
      }
    }
    await context.close()
    expect(seen).toBeGreaterThan(10)
    expect(soft).toEqual([])
  })
}

/**
 * A lazy photo is only asked for after the page is laid out. On the first screen of a phone that is too late: the About
 * page showed its founders 1.4 seconds later than its text (2026-12-29, simulated mid-range phone).
 */
test('a photo on the first screen of a phone is asked for at once', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })
  const page = await context.newPage()
  const late: string[] = []
  for (const path of [...PAGES, '/pricing', '/library', '/km/about', '/km/programs/teen-taekwondo']) {
    await page.goto(path, { waitUntil: 'load' })
    const waiting = await page.evaluate(() =>
      Array.from(document.images)
        .filter((image) => {
          const frame = image.getBoundingClientRect()
          return image.loading === 'lazy' && frame.top < innerHeight && frame.bottom > 0 && frame.width * frame.height > 40_000
        })
        .map((image) => image.getAttribute('src') ?? '')
    )
    late.push(...waiting.map((src) => `${path}: ${decodeURIComponent(src)}`))
  }
  await context.close()
  expect(late).toEqual([])
})

/**
 * A photo between the paragraphs used to take no space until it had arrived, and the words below it jumped down by a
 * whole screen (2026-12-29).
 */
test('an article keeps the space for its photos, and names the photographer of one that is not ours', async ({ page }) => {
  await page.route(/_next\/image/, (route) => route.abort())
  for (const path of ['/blog/how-long-to-get-black-belt', '/blog/how-to-kick-higher', '/blog/behind-the-demo']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    const flat = await page.locator('article p > img, article figure img').evaluateAll((images) => images.filter((image) => image.getBoundingClientRect().height < 150).map((image) => image.getAttribute('alt')))
    expect(flat, path).toEqual([])
  }
  const outside = page.locator('article figure', { has: page.locator('img[srcset*="kukkiwon-team-stage"]') })
  await expect(outside.getByText(/^Photo: /)).toBeVisible()
})