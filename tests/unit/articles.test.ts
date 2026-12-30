/**
 * Every article of the blog plan (2026-12-23, six more on 2026-12-29, eighteen more on 2026-12-30) keeps the promises the plan was written under: it answers its question
 * first, names its sources, is dated with a real day, and does not repeat another article.
 *
 * The rules are for the articles listed here, not for posts the owner writes later in the editor.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { findMarkdownLinks, readPost } from '@/lib/blogParse'
import { plainText } from '@/lib/blogFaq'
import { sourcesOf } from '@/lib/blogSources'
import { splitBlocks } from '@/lib/blogBlocks'
import { splitForInvitation } from '@/lib/blogInvitation'
import { ALL_PHOTOS } from '@/data/articlePhotos'
import { libraryCategoriesMeta, libraryItems } from '@/data/library'
import { BRANCH_PAGES } from '@/data/branchPages'
import { PROGRAM_IDS, programPath } from '@/data/programs'
import { membership } from '@/data/pricing'
import { PILLARS } from '@/data/searchQuestions'

const PLAN = [
  // Taekwondo Education
  'what-is-taekwondo', 'how-long-to-get-black-belt', 'kukkiwon-certificate-cambodia', 'taekwondo-vs-karate-for-kids', 'poom-vs-dan',
  'kukkiwon-vs-world-taekwondo', 'taekwondo-kun-khmer-bokator', 'taekwondo-korean-terms', 'what-is-freestyle-poomsae', 'taekwondo-tenets-for-kids',
  'wt-vs-itf-taekwondo', 'board-breaking-kyukpa', 'taekwondo-belt-system-explained', 'poomsae-vs-kyorugi',
  'kukkiwon-black-belt-test', 'how-to-tie-a-taekwondo-belt',
  'is-taekwondo-good-for-self-defence', 'how-fast-is-a-taekwondo-kick', 'why-we-shout-kihap',
  // Personal Development
  'taekwondo-discipline', 'taekwondo-confidence', 'taekwondo-etiquette', 'taekwondo-self-control', 'goal-setting-with-belts',
  'taekwondo-focus-school', 'leadership-in-the-dojang', 'failing-a-belt-test', 'white-belt-who-never-gave-up', 'taekwondo-way-of-life',
  'talent-in-taekwondo', 'staying-humble-after-you-win', 'taekwondo-philosophy-books', 'sport-and-computer-careers',
  // Children and Family
  'is-taekwondo-good-for-kids', 'best-age-to-start-taekwondo', 'choose-taekwondo-school-phnom-penh', 'is-taekwondo-safe-for-kids', 'taekwondo-for-shy-kids',
  'after-school-activities-phnom-penh', 'parent-guide-belt-test', 'what-to-bring-to-taekwondo', 'taekwondo-and-bullying', 'family-taekwondo',
  'kids-activities-phnom-penh', 'what-to-expect-at-your-first-taekwondo-class', 'taekwondo-for-girls-and-women', 'when-your-child-wants-to-quit',
  'taekwondo-cost-one-year',
  'does-taekwondo-make-you-taller', 'taekwondo-for-a-child-with-adhd', 'taekwondo-for-autistic-children', 'what-to-eat-before-taekwondo',
  // Training and Performance
  'starting-taekwondo-as-an-adult', 'taekwondo-stretching-routine', 'practice-poomsae-at-home', 'training-in-hot-weather', 'how-to-kick-higher',
  'first-poomsae-competition', 'taekwondo-workout-at-home', 'taekwondo-for-fitness', 'preventing-taekwondo-injuries', 'tricking-for-beginners',
  'freestyle-poomsae-music', 'teach-yourself-taekwondo-at-home', 'taekwondo-for-weight-loss', 'smartwatch-heart-rate-taekwondo',
  'dobok-buying-guide', 'do-you-need-taekwondo-shoes',
  // Brand and Community
  'why-we-founded-infinity-taekwondo', 'inside-grading-day', 'behind-the-demo', 'which-dojang', 'taekwondo-in-cambodia',
  'bow-and-sampeah',
]

const articles = PLAN.map((slug) => {
  const file = `content/blog/${slug}.md`
  if (!existsSync(file)) return { slug, post: undefined, raw: '' }
  const raw = readFileSync(file, 'utf8')
  const result = readPost(slug, raw)
  return { slug, post: result.ok ? result.post : undefined, raw, reason: result.ok ? undefined : result.reason }
})

const written = articles.flatMap(({ slug, post, raw }) => (post ? [{ slug, post, raw }] : []))
const words = (text: string) => text.trim().split(/\s+/).length
/** Everything that is wrong, by article, so one run shows it all. */
const problems = (find: (article: (typeof written)[number]) => string | string[] | false | undefined) =>
  written.flatMap((article) => [find(article) || []].flat().map((problem) => `${article.slug}: ${problem}`))

const libraryPages = new Set([
  ...libraryItems.map((item) => `/library/${item.category}/${item.slug}`),
  ...libraryCategoriesMeta.map((category) => `/library/${category.id}`),
])

function isPage(href: string): boolean {
  const address = href.split('#')[0].split('?')[0]
  if (address === '' || address === '/') return true
  if (address.startsWith('/blog/')) return existsSync(`content/blog/${address.slice('/blog/'.length)}.md`)
  if (address.startsWith('/library/')) return libraryPages.has(address)
  if (address.startsWith('/programs/')) return PROGRAM_IDS.some((id) => programPath(id) === address)
  if (address.startsWith('/locations/')) return (Object.values(BRANCH_PAGES) as string[]).includes(address)
  return existsSync(`app${address}/page.tsx`)
}

describe('the articles of the blog plan', () => {
  it('are all written and readable', () => {
    assert.deepEqual(articles.filter(({ post }) => !post).map(({ slug, reason }) => `${slug}: ${reason ?? 'no file'}`), [])
    assert.equal(new Set(PLAN).size, PLAN.length)
  })

  it('are published by the academy and dated with a real day: the site has existed since 6 November 2026, and no date is in the future', () => {
    // One day of room: Phnom Penh is ahead of the clock of a build server.
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)
    assert.deepEqual(
      problems(({ post }) => [
        ...(post.date < '2026-11-06' || post.date > tomorrow ? [`date ${post.date}`] : []),
        ...(post.updated && (post.updated < post.date || post.updated > tomorrow) ? [`updated ${post.updated}`] : []),
        ...(post.author !== 'Infinity Taekwondo' ? [`author ${post.author}`] : []),
      ]),
      []
    )
  })

  it('answer their question in the first paragraph, in 35 to 70 words', () => {
    assert.deepEqual(
      problems(({ post }) => {
        const first = post.content.split(/\n\s*\n/).map((block) => block.trim()).find(Boolean) ?? ''
        if (/^(#|\{%|!\[|>|[-*] |\d+\. |\|)/.test(first)) return 'opens with something other than text'
        const count = words(plainText(first))
        return (count < 35 || count > 70) && `the opening is ${count} words`
      }),
      []
    )
  })

  it('have a description of 110 to 165 characters and a title for Google that fits', () => {
    assert.deepEqual(
      problems(({ post }) => [
        ...(post.description.length < 110 || post.description.length > 165 ? [`description is ${post.description.length} characters`] : []),
        ...((post.seoTitle ?? post.title).length > 65 ? [`title is ${(post.seoTitle ?? post.title).length} characters`] : []),
      ]),
      []
    )
    for (const key of ['title', 'description'] as const) assert.equal(new Set(written.map(({ post }) => post[key])).size, written.length, `two articles share a ${key}`)
  })

  it('name at least two outside sources, and list every outside page they link to', () => {
    assert.deepEqual(
      problems(({ post }) => {
        const listed = new Set(sourcesOf(post.content).map((source) => source.url))
        const linked = findMarkdownLinks(post.content).map((link) => link.address).filter((address) => address.startsWith('http'))
        return [
          ...(listed.size < 2 ? [`${listed.size} source(s)`] : []),
          ...[...new Set(linked)].filter((address) => !listed.has(address)).map((address) => `linked but not under Sources: ${address}`),
        ]
      }),
      []
    )
  })

  it('link to at least three pages of this site, all of them real', () => {
    assert.deepEqual(
      problems(({ slug, post }) => {
        const inside = findMarkdownLinks(post.content).map((link) => link.address).filter((address) => address.startsWith('/') && !(address in ALL_PHOTOS))
        return [
          ...(new Set(inside).size < 3 ? [`${new Set(inside).size} inside link(s)`] : []),
          ...inside.filter((address) => !isPage(address)).map((address) => `no page at ${address}`),
          ...(inside.includes(`/blog/${slug}`) ? ['links to itself'] : []),
        ]
      }),
      []
    )
  })

  it('each answer a search keyword of the plan', () => {
    const homes = new Set(PILLARS.flatMap((pillar) => pillar.clusters.flatMap((cluster) => cluster.home ?? [])))
    assert.deepEqual(problems(({ slug }) => !homes.has(`/blog/${slug}`) && 'no keyword leads here'), [])
  })

  it('are linked from another article, so no article is a dead end nobody can find', () => {
    const linked = new Set(written.flatMap(({ slug, post }) => [...findMarkdownLinks(post.content).map((link) => link.address.split('#')[0]), ...post.related.map((to) => `/blog/${to}`)].filter((to) => to !== `/blog/${slug}`)))
    assert.deepEqual(problems(({ slug }) => !linked.has(`/blog/${slug}`) && 'no other article links here'), [])
  })

  it('are written plainly: no long dashes, no stock phrases', () => {
    const stock =
      /\b(delve|tapestry|testament to|pivotal|crucial|showcas(e|es|ing)|underscor(e|es|ing)|robust|game[- ]changer|unlock(s|ing)? (your|their|the)|elevate your|embark|in today's|whether you're a|look no further|dive in|let's (dive|explore)|holistic|seamless(ly)?|not just|not only|more than just|isn't just|it's not about|at its core|the real question|in conclusion)\b/i
    const verb = /\bfoster(s|ing)?\b/ // lower case only: Foster is also a family name in the sources
    assert.deepEqual(
      problems(({ post }) => {
        const text = [post.title, post.description, plainText(post.content.replace(/https?:\/\/[^)\s]+/g, ''))].join('\n')
        return [...(/[—–]/.test(text) ? [`a long dash: ${/.{0,40}[—–].{0,30}/.exec(text)?.[0]}`] : []), ...(stock.test(text) ? [`"${stock.exec(text)?.[0]}"`] : []), ...(verb.test(text) ? ['"foster"'] : [])]
      }),
      []
    )
  })

  it('each show a picture of their own, one the site has a description and a credit for', () => {
    assert.deepEqual(problems(({ post }) => (!post.cover ? 'no picture' : !(post.cover.src in ALL_PHOTOS) && `${post.cover.src} is not in data/sitePhotos.ts`)), [])
    const covers = written.map(({ post }) => post.cover?.src)
    assert.equal(new Set(covers).size, covers.length, 'two articles share a picture')
  })

  it('offer the free class once on the way, not only at the end', () => {
    assert.deepEqual(
      problems(({ post }) => {
        const [before, after] = splitForInvitation(post.content)
        if (before + after !== post.content) return 'the text changed'
        if (!after) return !/\]\(\/free-class\)/.test(post.content) && 'no way to the free class before the end'
        return [
          ...(!after.startsWith('## ') || after.startsWith('## Sources') ? [`cut at "${after.slice(0, 30)}"`] : []),
          ...(splitBlocks(before).problems.length || splitBlocks(after).problems.length ? ['cut inside a block'] : []),
        ]
      }),
      []
    )
  })

  it('name the prices of today: the article about a year and the school guide follow content/pricing.json', () => {
    const { registration, monthly, prepay } = membership
    const [offer, regular] = (['offer', 'regular'] as const).map((price) => ({ join: registration[price], month: monthly[price], year: registration[price] + 11 * monthly[price] }))
    const longest = prepay.reduce((best, deal) => (deal.paidMonths > best.paidMonths ? deal : best))
    const ahead = offer.join + longest.paidMonths * offer.month
    const text = (slug: string) => written.find((article) => article.slug === slug)?.post.content ?? ''
    const year = text('taekwondo-cost-one-year')
    for (const { join, month, year: total } of [offer, regular]) {
      for (const part of [`$${join}`, `11 × $${month} = $${11 * month}`, `**$${total}**`, `$${12 * month}`]) assert.ok(year.includes(part), `the year's cost does not say ${part}`)
    }
    assert.ok(year.includes(`$${ahead} for ${1 + longest.paidMonths + longest.freeMonths} months`), `paying ahead: $${ahead}`)
    assert.ok(text('choose-taekwondo-school-phnom-penh').includes(`${offer.year} dollars`), 'the school guide has an old total')

    // The same sums in Khmer, with Khmer digits in the sentences.
    const khmer = readFileSync('content/blog-km/taekwondo-cost-one-year.md', 'utf8')
    const digits = (amount: number) => String(amount).replace(/\d/g, (digit) => '០១២៣៤៥៦៧៨៩'[Number(digit)])
    for (const { join, month, year: total } of [offer, regular]) {
      for (const part of [`$${join}`, `11 × $${month} = $${11 * month}`, `**$${total}**`, `$${12 * month}`, `${digits(total)} ដុល្លារ`]) assert.ok(khmer.includes(part), `the year's cost in Khmer does not say ${part}`)
    }
    for (const amount of [offer.join, offer.month, ahead]) assert.ok(khmer.includes(`${digits(amount)} ដុល្លារ`), `the year's cost in Khmer does not say ${digits(amount)}`)
  })

  it('claim nothing the owner has not confirmed', () => {
    const claims = /\b(\d+\+? (happy )?(students|members) (train|trust)|award[- ]winning|best (school|academy|dojang) in|certified instructors?|our students (say|tell)|\d{1,3} ?% of our|leading (academy|school)|number one)\b/i
    assert.deepEqual(problems(({ post }) => claims.test(plainText(post.content)) && `"${claims.exec(plainText(post.content))?.[0]}"`), [])
  })

  it('never repeat a sentence of another article', () => {
    const seen = new Map<string, string>()
    const repeats: string[] = []
    for (const { slug, post } of written) {
      const body = post.content.split(/^## Sources$/m)[0]
      const sentences = plainText(body.replace(/\{%[^%]*%\}/g, ' ')).split(/(?<=[.!?])\s+/).map((sentence) => sentence.trim().toLowerCase()).filter((sentence) => words(sentence) >= 8)
      for (const sentence of new Set(sentences)) {
        if (seen.has(sentence)) repeats.push(`${slug} and ${seen.get(sentence)}: "${sentence}"`)
        else seen.set(sentence, slug)
      }
    }
    assert.deepEqual(repeats, [])
  })
})