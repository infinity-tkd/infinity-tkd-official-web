import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import axe from 'axe-core'
import { expect, test, type Page } from '@playwright/test'
import { faqItemsOf } from '@/lib/blogFaq'
import { readPost } from '@/lib/blogParse'
import { readKhmerText } from '@/lib/khmerPostParse'
import { ROUTES, SITE, setPrefs, trackErrors } from './helpers'

// The Khmer versions of articles (content/blog-km), on the built website. A version that nobody has checked must be
// nowhere on it; a checked one must be a complete page of its own, paired with the English article. Which of the two
// is tested follows from the files, so ticking a version is all it takes for the second half to run for it.

const folder = path.join(process.cwd(), 'content', 'blog-km')
const versions = (existsSync(folder) ? readdirSync(folder) : [])
  .filter((file) => file.endsWith('.md'))
  .sort()
  .map((file) => {
    const slug = file.replace(/\.md$/, '')
    const khmer = readKhmerText(slug, readFileSync(path.join(folder, file), 'utf8'))
    const english = readPost(slug, readFileSync(path.join(process.cwd(), 'content', 'blog', file), 'utf8'))
    if (!khmer.ok || !english.ok) throw new Error(`content/blog-km/${file} or its English post cannot be read`)
    return {
      text: khmer.text,
      published: khmer.text.checked && !english.draft,
      unlisted: english.post.unlisted,
      englishPath: `/blog/${slug}`,
      khmerPath: `/km/blog/${slug}`,
    }
  })

const published = versions.filter((version) => version.published)
const waiting = versions.filter((version) => !version.published)

test('the build has a Khmer page for each checked version, and no other', () => {
  expect(ROUTES.filter((route) => route.startsWith('/km/blog/'))).toEqual(published.map((version) => version.khmerPath))
})

test.describe('a Khmer version nobody has checked yet', () => {
  test.skip(waiting.length === 0, 'every Khmer version has been checked')

  test('is not on the website: no page, no link to it, no line in the sitemap', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text()
    for (const { khmerPath, englishPath } of waiting) {
      expect((await request.get(khmerPath)).status(), khmerPath).toBe(404)
      expect(sitemap, 'the sitemap').not.toContain(khmerPath)
      const english = await request.get(englishPath)
      // The English post may itself still be a draft, and then it has no page either.
      if (english.ok()) expect(await english.text(), `${englishPath} mentions its Khmer version`).not.toContain(khmerPath)
    }
  })
})

/** The hreflang pair: how a search engine learns that two addresses are one article in two languages. */
async function expectLanguagePair(page: Page, englishPath: string, khmerPath: string) {
  for (const [language, address] of [
    ['en', englishPath],
    ['km', khmerPath],
    ['x-default', englishPath],
  ]) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${language}"]`)).toHaveAttribute('href', `${SITE}${address}`)
  }
}

/** The language button in the header; its name starts with the language the menus are in. */
const languageButton = (page: Page) => page.locator('header').getByRole('button', { name: /Select language/ }).and(page.locator(':visible'))
const IN_KHMER = /^\p{Script=Khmer}/u
const IN_ENGLISH = /^English/

for (const { text, unlisted, englishPath, khmerPath } of published) {
  test.describe(`${khmerPath} as a search engine reads it`, () => {
    // A post hidden from the blog list is also kept out of search, in both languages.
    test.skip(unlisted, 'the English post is hidden from search')
    test.use({ javaScriptEnabled: false })

    test('is a Khmer page of its own, paired with the English article', async ({ page }) => {
      await page.goto(khmerPath)
      await expect(page.locator('html')).toHaveAttribute('lang', 'km')
      await expect(page.locator('h1')).toHaveText(text.title)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${khmerPath}`)
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0)
      await expectLanguagePair(page, englishPath, khmerPath)

      const data = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? '')))
      expect(data.find((block) => block['@type'] === 'BlogPosting')?.inLanguage).toBe('km')
      const questions = faqItemsOf(text.content).map((item) => item.question)
      const faq = data.find((block) => block['@type'] === 'FAQPage')
      expect(faq?.mainEntity.map((entry: { name: string }) => entry.name) ?? []).toEqual(questions)
      if (questions.length > 0) expect(faq.inLanguage).toBe('km')

      // "Related questions" never sends a Khmer reader to an article that is only in English.
      const related = page.getByRole('navigation', { name: 'សំណួរពាក់ព័ន្ធ' }).getByRole('link')
      for (const link of await related.all()) await expect(link).not.toHaveAttribute('href', /^\/blog\//)

      await page.goto(englishPath)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      await expectLanguagePair(page, englishPath, khmerPath)
      await expect(page.locator(`main a[href="${khmerPath}"][hreflang="km"]`)).toBeVisible()
    })

    test('has its own line in the sitemap, beside the English one', async ({ request }) => {
      const xml = await (await request.get('/sitemap.xml')).text()
      expect(xml).toContain(`<loc>${SITE}${khmerPath}</loc>`)
      expect(xml).toContain(`<loc>${SITE}${englishPath}</loc>`)
      expect(xml).toContain(`hreflang="km" href="${SITE}${khmerPath}"`)
      expect(xml).toContain(`hreflang="en" href="${SITE}${englishPath}"`)
    })
  })

  test.describe(`reading ${khmerPath}`, () => {
    test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })

    test('the menus follow the article into Khmer, and go back for a visitor who chose English', async ({ page }) => {
      const errors = trackErrors(page)
      await setPrefs(page, { lang: 'en' })
      await page.goto(khmerPath)
      await expect(languageButton(page)).toHaveAttribute('aria-label', IN_KHMER)

      await page.locator('article nav a[href="/blog"]').click()
      await expect(page).toHaveURL('/blog')
      await expect(languageButton(page)).toHaveAttribute('aria-label', IN_ENGLISH)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      expect(errors, errors.join('\n')).toEqual([])
    })

    test('the link and the language menu move between the two addresses', async ({ page }) => {
      test.skip(unlisted, 'a page hidden from search does not name its other language')
      const errors = trackErrors(page)
      await setPrefs(page, { lang: 'km' })
      await page.goto(khmerPath)
      await page.getByRole('link', { name: 'Read this article in English' }).click()
      await expect(page).toHaveURL(englishPath)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')

      await languageButton(page).click()
      await page.locator('header button[lang="km"]').click()
      await expect(page).toHaveURL(khmerPath)
      await expect(page.locator('html')).toHaveAttribute('lang', 'km')

      await languageButton(page).click()
      await page.locator('header button[lang="en"]').click()
      await expect(page).toHaveURL(englishPath)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')

      // A page without a Khmer address changes language where it is.
      await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Blog' }).click()
      await expect(page).toHaveURL('/blog')
      await languageButton(page).click()
      await page.locator('header button[lang="km"]').click()
      await expect(page.locator('html')).toHaveAttribute('lang', 'km')
      await expect(page).toHaveURL('/blog')
      expect(errors, errors.join('\n')).toEqual([])
    })

    for (const theme of ['light', 'dark'] as const) {
      test(`passes the accessibility check (${theme})`, async ({ page }) => {
        await setPrefs(page, { lang: 'km', theme })
        await page.goto(khmerPath)
        await expect(languageButton(page)).toHaveAttribute('aria-label', IN_KHMER)
        await page.evaluate(axe.source)
        const violations = await page.evaluate(async () => {
          const axeApi = (window as unknown as { axe: typeof import('axe-core') }).axe
          const result = await axeApi.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
            resultTypes: ['violations'],
          })
          return result.violations.map((violation) => ({ rule: violation.id, nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(' ')) }))
        })
        expect(violations, JSON.stringify(violations, null, 2)).toEqual([])
      })
    }
  })
}
