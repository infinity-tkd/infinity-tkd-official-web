import { expect, test } from '@playwright/test'

/**
 * What a library lesson owes a reader who came from a search: the answer first, a real photo where we have one, a next
 * thing to read, and the way to a free class before the list of other lessons.
 */

const SCORING = '/library/competition-rules/world-kyorugi-scoring-system-points'
const SIDE_KICK = '/library/kicking-fundamentals/side-kick-yop-chagi'
const NO_PHOTO = '/library/kicking-fundamentals/front-kick-ap-chagi'

test('the scoring lesson answers in its first lines, in every language', async ({ page }) => {
  await page.goto(SCORING)
  const answers = { en: 'worth 1 point', km: '១ ពិន្ទុ', zh: '得 1 分', ko: '1점' }
  for (const [language, words] of Object.entries(answers)) {
    await page.evaluate((code) => localStorage.setItem('infinity_tkd_lang', code), language)
    await page.goto(SCORING)
    await expect(page.locator('main p').filter({ hasText: words }).first(), language).toBeVisible()
  }
})

test('a photo from outside names its author, and our own needs no credit', async ({ page }) => {
  await page.goto(SCORING)
  const outside = page.locator('main img[alt*="sparring at the 2008 Olympic Games"]')
  await outside.scrollIntoViewIfNeeded()
  await expect(outside).toBeVisible()
  await expect.poll(() => outside.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(300)
  await expect(page.locator('main').getByText('Luketkd')).toBeVisible()

  await page.goto(SIDE_KICK)
  const own = page.locator('main img[alt*="holds a high side kick"]')
  await own.scrollIntoViewIfNeeded()
  await expect.poll(() => own.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(300)
})

test('a technique without a photo keeps its Korean name, never a photo of something else', async ({ page }) => {
  await page.goto(NO_PHOTO)
  await expect(page.locator('main img[src*="photos"]')).toHaveCount(0)
  await expect(page.locator('main').getByText('앞차기').first()).toBeVisible()
})

test('a lesson leads on to an article, then to a free class, then to other lessons', async ({ page }) => {
  await page.goto(SCORING)
  const next = page.locator('main a[href="/blog/poomsae-vs-kyorugi"]')
  const freeClass = page.locator('main a[href="/free-class"]').last()
  const other = page.locator('main a[href^="/library/competition-rules/"]').last()
  await expect(next).toHaveCount(1)
  const tops = []
  for (const link of [next, freeClass, other]) tops.push(await link.evaluate((el) => el.getBoundingClientRect().top + window.scrollY))
  expect(tops[0]).toBeLessThan(tops[1])
  expect(tops[1]).toBeLessThan(tops[2])
})

test('the lessons about sparring say that we have no sparring programme, and what we teach', async ({ page }) => {
  await page.goto(SIDE_KICK)
  await expect(page.locator('main').getByText('Ready to explore Side Kick')).toBeVisible()

  const words = { en: 'no sparring programme', km: 'គ្មានកម្មវិធីប្រយុទ្ធ', zh: '没有对打课程', ko: '겨루기 수업은 없습니다' }
  for (const path of [SCORING, '/library/competition-rules/world-kyorugi-gamjeom-penalties-ivr']) {
    for (const [language, text] of Object.entries(words)) {
      await page.evaluate((code) => localStorage.setItem('infinity_tkd_lang', code), language)
      await page.goto(path)
      await expect(page.locator('main').getByText(text), `${path} in ${language}`).toBeVisible()
      await expect(page.locator('main a[href$="/free-class"]').last(), `${path} in ${language}`).toBeVisible()
      if (language === 'en') await expect(page.locator('main').getByText('Ready to explore')).toHaveCount(0)
    }
    await page.evaluate(() => localStorage.setItem('infinity_tkd_lang', 'en'))
  }
})

test('the cards of other lessons ask for no big photo', async ({ page }) => {
  await page.goto('/library/kicking-fundamentals')
  await expect(page.locator('main img[src*="high-kick-between-the-seats"]')).toHaveCount(0)
})

test('nothing says a coach checked an article until the coach has', async ({ request }) => {
  for (const slug of ['poomsae-vs-kyorugi', 'taekwondo-belt-system-explained', 'how-long-to-get-black-belt']) {
    const html = await (await request.get(`/blog/${slug}`)).text()
    expect(html, slug).not.toContain('Checked by Coach')
    expect(html, slug).not.toContain('reviewedBy')
  }
})
