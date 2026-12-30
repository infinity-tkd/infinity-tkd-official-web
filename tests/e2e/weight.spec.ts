import { gzipSync } from 'node:zlib'
import { expect, test } from '@playwright/test'
import { setPrefs } from './helpers'

/**
 * Keeps the pages light. Most of our visitors come from an ad, on a phone, and every script is downloaded and worked
 * through before the page answers a finger. About 142 KB of each page is Next.js and React; the rest is ours.
 *
 * A page is over its limit? Look first for something it imports but does not show at once (a dialog, a tool, the words of
 * another language: lib/words.ts) and load that later. Raise a limit only on purpose, and say why in the commit.
 */
const LIMITS_KB: Record<string, number> = {
  '/': 230,
  '/academy': 240,
  '/about': 232,
  '/free-class': 219,
  '/pricing': 212,
  '/programs/kids-taekwondo': 215,
  '/locations': 217,
  '/library': 220,
  '/blog': 212,
  '/blog/is-taekwondo-safe-for-kids': 211,
}
/** Names of languages, months and the school's Khmer name are on every page. Whole texts of a language are not. */
const OTHER_LANGUAGES_LIMIT = 3_000

for (const [path, limit] of Object.entries(LIMITS_KB)) {
  test(`${path} sends at most ${limit} KB of scripts, and no texts of other languages`, async ({ request }) => {
    const html = await (await request.get(path)).text()
    // `noModule` is for browsers of before 2018; all others leave it out.
    const files = [...html.matchAll(/<script\b[^>]*>/g)].map((m) => m[0]).filter((tag) => !/nomodule/i.test(tag)).map((tag) => /src="([^"]+\.js)[^"]*"/.exec(tag)?.[1])
    const scripts = await Promise.all([...new Set(files)].filter((src): src is string => Boolean(src)).map(async (src) => (await request.get(src)).text()))
    expect(scripts.length).toBeGreaterThan(5)
    const kilobytes = scripts.reduce((sum, code) => sum + gzipSync(code).length, 0) / 1024
    expect(kilobytes, `${kilobytes.toFixed(1)} KB of scripts on ${path}`).toBeLessThanOrEqual(limit)
    const letters = scripts.join('').match(/[\u1780-\u17ff\u4e00-\u9fff\uac00-\ud7af]/g)?.length ?? 0
    expect(letters, `letters of other languages in the scripts of ${path}`).toBeLessThanOrEqual(OTHER_LANGUAGES_LIMIT)
  })
}

test('the logo runs without keeping a phone busy', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chrome tells how much work it does')
  await page.setViewportSize({ width: 390, height: 844 })
  await setPrefs(page)
  await page.goto('/')
  const running = () => page.evaluate(() => document.querySelector('.hero-mark')!.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && a.effect!.getTiming().iterations === Infinity).length)
  await expect.poll(running).toBeGreaterThan(50)
  // Everything that opens with the page has opened.
  await page.waitForTimeout(2_500)

  // Only what a browser can move without drawing it again.
  const moved = await page.evaluate(() => [
    ...new Set(
      document
        .querySelector('.hero-mark')!
        .getAnimations({ subtree: true })
        .filter((a) => a.effect!.getTiming().iterations === Infinity)
        .flatMap((a) => (a.effect as KeyframeEffect).getKeyframes().flatMap((k) => Object.keys(k)))
    ),
  ])
  expect(moved.filter((name) => !['offset', 'computedOffset', 'easing', 'composite'].includes(name)).sort()).toEqual(['opacity', 'transform'])

  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Performance.enable')
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  const read = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  // Other programs on the same computer make a reading longer, never shorter, so the calmest of three counts.
  const busy: number[] = []
  while (busy.length < 3 && !(Math.min(...busy) < 10)) {
    const before = await read()
    await page.waitForTimeout(3_000)
    const after = await read()
    const spent = (name: string) => after[name] - before[name]
    // Drawn again on every frame it would be about 180 times in three seconds, and 70 to 95% busy.
    expect(spent('RecalcStyleCount')).toBeLessThan(20)
    expect(spent('LayoutCount')).toBeLessThan(10)
    busy.push((spent('TaskDuration') / spent('Timestamp')) * 100)
  }
  expect(Math.min(...busy), '% of the time busy').toBeLessThan(10)
})

test('the first photo is asked for before the scripts', async ({ request }) => {
  const html = await (await request.get('/')).text()
  const preload = /<link[^>]*rel="preload"[^>]*as="image"[^>]*>/i.exec(html)?.[0] ?? ''
  expect(preload).toMatch(/high-kick-at-sunset/)
  expect(preload).toMatch(/fetchpriority="high"/i)
})