/**
 * The search map (data/searchQuestions.ts) keeps every question on ONE page, and these tests keep the map honest:
 * no question answered twice, every page it points at real, every answer the right length and from the site's own
 * data, every blog post inside one of the five themes. Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { libraryCategoriesMeta, libraryItems } from '@/data/library'
import { BRANCH_PAGES } from '@/data/branchPages'
import { pricingPlans, pricingFaqs } from '@/data/pricing'
import { readPost, type BlogPost } from '@/lib/blogParse'
import { answerOf, costAnswer, getAnswerEntry, questionLink, readableIn, relatedLinks } from '@/lib/answers'
import {
  COVERED_ELSEWHERE,
  PILLARS,
  QUESTION_IDS,
  QUESTIONS_BY_ID,
  SEARCH_QUESTIONS,
  homePath,
  pillarByCategory,
} from '@/data/searchQuestions'

const KHMER = /[ក-៿]/

// ---- What exists on the site ------------------------------------------------------------------------------------------

const blogPosts = new Map<string, BlogPost>(
  readdirSync('content/blog')
    .filter((file) => file.endsWith('.md'))
    .flatMap((file) => {
      const slug = file.replace(/\.md$/, '')
      const result = readPost(slug, readFileSync(path.join('content/blog', file), 'utf8'))
      // A draft is hidden on the live site, so a question cannot live on one.
      return result.ok && !result.draft ? [[slug, result.post] as const] : []
    })
)
const libraryPages = new Set([
  ...libraryItems.map((item) => `/library/${item.category}/${item.slug}`),
  ...libraryCategoriesMeta.map((category) => `/library/${category.id}`),
])
const branchPages = new Set<string>(Object.values(BRANCH_PAGES))

/** Does the app have a page at this address: a folder for each step, or a [dynamic] folder, down to a page.tsx? */
function hasPage(address: string): boolean {
  const walk = (dir: string, steps: string[]): boolean => {
    if (steps.length === 0) return existsSync(path.join(dir, 'page.tsx'))
    const [step, ...after] = steps
    if (existsSync(path.join(dir, step)) && walk(path.join(dir, step), after)) return true
    return readdirSync(dir, { withFileTypes: true }).some(
      (entry) => entry.isDirectory() && /^\[[^\]]+\]$/.test(entry.name) && walk(path.join(dir, entry.name), after)
    )
  }
  return walk('app', address.split('/').filter(Boolean))
}

/** A real page: a post, a library page, a branch page, or any other page of the app. Query strings and #anchors are ignored. */
function isRealPage(href: string): boolean {
  const address = href.split('#')[0].split('?')[0]
  if (address.startsWith('/blog/') && !address.startsWith('/blog/category/')) return blogPosts.has(address.slice('/blog/'.length))
  if (address.startsWith('/library/')) return libraryPages.has(address)
  if (address.startsWith('/locations/')) return branchPages.has(address)
  return hasPage(address)
}

const words = (text: string) => text.trim().split(/\s+/).length
/** The sentences of a text, lower-cased. One or two words ("Yes.", "No problem.") are an opening, not a repeated answer. */
const sentences = (text: string) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim().toLowerCase())
    .filter((sentence) => sentence.split(/\s+/).length >= 4)

// ---- One home per question --------------------------------------------------------------------------------------------

describe('the search map', () => {
  it('has an entry for every question id, once', () => {
    assert.deepEqual(SEARCH_QUESTIONS.map((question) => question.id), [...QUESTION_IDS])
    assert.equal(new Set(QUESTION_IDS).size, QUESTION_IDS.length)
    for (const id of QUESTION_IDS) assert.equal(QUESTIONS_BY_ID[id].id, id)
  })

  it('gives every question its own address, and no page answers two questions twice', () => {
    const homes = SEARCH_QUESTIONS.map((question) => question.home)
    assert.equal(new Set(homes).size, homes.length, 'two questions share a home')
    // An article is one question's whole page: nothing else may be answered on it.
    for (const question of SEARCH_QUESTIONS.filter((entry) => entry.delivery === 'article')) {
      assert.ok(!question.home.includes('#'), `${question.id}: an article's home has no #anchor`)
      const sharing = SEARCH_QUESTIONS.filter((entry) => entry.id !== question.id && homePath(entry) === question.home)
      assert.deepEqual(sharing.map((entry) => entry.id), [], `${question.id}: its page also answers other questions`)
    }
  })

  it('points every question at a page that exists', () => {
    for (const question of SEARCH_QUESTIONS) {
      assert.match(question.home, /^\/[a-z0-9/#-]*$/, `${question.id}: the home is a plain address from the site root`)
      assert.ok(!question.home.endsWith('/') || question.home === '/', `${question.id}: no trailing slash`)
      assert.ok(isRealPage(question.home), `${question.id}: no page at ${question.home}`)
      for (const link of question.more ?? []) assert.ok(isRealPage(link.href), `${question.id}: no page at ${link.href}`)
    }
  })

  it('names the #anchor after the question, so every other page can link to the same address', () => {
    for (const question of SEARCH_QUESTIONS.filter((entry) => entry.delivery !== 'article')) {
      const anchor = question.home.split('#')[1]
      if (anchor) assert.equal(anchor, question.id, `${question.id}: the #anchor is the question's id`)
    }
  })

  it('offers up to three related questions, never itself, each with its own home', () => {
    for (const question of SEARCH_QUESTIONS) {
      assert.ok(question.related.length >= 1 && question.related.length <= 3, `${question.id}: 1-3 related questions`)
      assert.ok(!question.related.includes(question.id), `${question.id}: relates to itself`)
      assert.equal(new Set(question.related).size, question.related.length, `${question.id}: a related question twice`)
      for (const link of relatedLinks(question.id)) assert.ok(QUESTIONS_BY_ID[link.id], link.id)
    }
  })

  it('is dated with a real day', () => {
    for (const question of SEARCH_QUESTIONS) assert.match(question.updated, /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, question.id)
  })
})

// ---- The answers ------------------------------------------------------------------------------------------------------

describe('the answers', () => {
  const answered = SEARCH_QUESTIONS.filter((question) => question.delivery !== 'article')

  it('are written for every question that is not an article, and an article keeps its answer in the post', () => {
    for (const question of answered) assert.ok(answerOf(question.id), `${question.id}: no answer`)
    for (const question of SEARCH_QUESTIONS.filter((entry) => entry.delivery === 'article')) {
      assert.equal(question.answer, undefined, `${question.id}: the answer is the first paragraph of the post`)
      assert.throws(() => getAnswerEntry(question.id), /has no answer/)
    }
  })

  it('are 30 to 70 words in English: short enough to be quoted whole, long enough to answer', () => {
    for (const question of answered) {
      const answer = answerOf(question.id)
      assert.ok(answer, question.id)
      const count = words(answer.en)
      assert.ok(count >= 30 && count <= 70, `${question.id}: ${count} words`)
    }
  })

  it('are written in Khmer wherever the table asks for Khmer, and read as Khmer', () => {
    for (const question of answered.filter((entry) => entry.wanted.includes('km'))) {
      const answer = answerOf(question.id)
      assert.ok(answer?.km && KHMER.test(answer.km), `${question.id}: the Khmer answer`)
      assert.ok(question.question.km && KHMER.test(question.question.km), `${question.id}: the Khmer question`)
      assert.deepEqual(readableIn(question.id), ['en', 'km'])
    }
    for (const question of answered.filter((entry) => !entry.wanted.includes('km'))) {
      assert.deepEqual(readableIn(question.id), ['en'], `${question.id}: English only, as the table says`)
    }
  })

  it('never repeat a sentence, here or in the questions already on /pricing', () => {
    const seen = new Map<string, string>()
    for (const entry of pricingFaqs) for (const sentence of sentences(entry.a)) seen.set(sentence, '/pricing')
    for (const question of answered) {
      for (const sentence of sentences(answerOf(question.id)?.en ?? '')) {
        assert.ok(!seen.has(sentence), `${question.id} repeats a sentence from ${seen.get(sentence)}: "${sentence}"`)
        seen.set(sentence, question.id)
      }
    }
  })

  it('make none of the claims the owner has not confirmed: ranks, class ratios, staff qualifications, student numbers', () => {
    for (const question of answered) {
      const text = answerOf(question.id)?.en ?? ''
      assert.ok(!/\b(5th|fifth|4th|fourth) dan\b|1:\d|per class|certified instructors|students trained|years of experience/i.test(text), `${question.id}: ${text}`)
    }
  })

  it('give the price from the plans, so a changed price changes the answer', () => {
    const answer = costAnswer(pricingPlans)
    const junior = pricingPlans.find((plan) => plan.id === 'junior-warriors')
    const allAccess = pricingPlans.find((plan) => plan.id === 'pro-athlete')
    assert.ok(junior?.monthlyIndividualPrice && allAccess?.monthlyIndividualPrice, 'the plans the answer reads exist')
    assert.ok(answer.en.includes(`$${junior.monthlyIndividualPrice}`) && answer.en.includes(`$${allAccess.monthlyIndividualPrice}`))
    assert.ok(!answer.en.includes('%'), 'no percentage: the plans do not give the same percentage off')

    const repriced = pricingPlans.map((plan) => (plan.id === 'junior-warriors' ? { ...plan, monthlyIndividualPrice: 99 } : plan))
    assert.ok(costAnswer(repriced).en.includes('$99'))
    assert.ok(!costAnswer(repriced).en.includes(`$${junior.monthlyIndividualPrice}`))
  })

  it('says "lower" only while the family and annual prices really are lower', () => {
    assert.match(costAnswer(pricingPlans).en, /Family and annual rates are lower/)
    const noDiscount = pricingPlans.map((plan) => ({ ...plan, annualIndividualPrice: plan.monthlyIndividualPrice, monthlyFamilyPrice: plan.monthlyIndividualPrice }))
    assert.doesNotMatch(costAnswer(noDiscount).en, /lower/)
  })

  it('say less, and not a made-up price, when a plan is renamed or removed', () => {
    const answer = costAnswer(pricingPlans.filter((plan) => plan.id !== 'pro-athlete'))
    assert.doesNotMatch(answer.en, /\$\d/)
    assert.ok(KHMER.test(answer.km ?? ''))
  })

  it('give a Khmer label to a question only when its page can be read in Khmer', () => {
    for (const question of SEARCH_QUESTIONS) {
      const link = questionLink(question.id)
      assert.equal(Boolean(link.question.km), readableIn(question.id).includes('km'), question.id)
      assert.equal(link.href, question.home)
    }
  })
})

// ---- The posts --------------------------------------------------------------------------------------------------------

describe('the blog posts that answer a question', () => {
  const articles = SEARCH_QUESTIONS.filter((question) => question.delivery === 'article')

  it('exist, and belong to the pillar the map names', () => {
    for (const question of articles) {
      const post = blogPosts.get(question.home.replace('/blog/', ''))
      assert.ok(post, `${question.id}: no post at ${question.home}`)
      assert.ok(question.pillar, `${question.id}: an article belongs to a pillar`)
      const pillar = PILLARS.find((entry) => entry.id === question.pillar)
      assert.equal(post.category, pillar?.name, `${question.id}: the post's category is the pillar's name`)
    }
  })

  it('open with a direct answer of 35 to 70 words, before any heading', () => {
    for (const question of articles) {
      const post = blogPosts.get(question.home.replace('/blog/', ''))
      assert.ok(post, question.id)
      const firstBlock = post.content
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .find((block) => block !== '')
      assert.ok(firstBlock && !/^(#|\{%|!\[|>|[-*] |\d+\. |\|)/.test(firstBlock), `${question.id}: the post opens with text, not a heading or a block`)
      const count = words(firstBlock.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'))
      assert.ok(count >= 35 && count <= 70, `${question.id}: the opening answer is ${count} words`)
    }
  })

  it('have a 110 to 165 character description, the length search results show in full', () => {
    for (const question of articles) {
      const post = blogPosts.get(question.home.replace('/blog/', ''))
      assert.ok(post, question.id)
      assert.ok(post.description.length >= 110 && post.description.length <= 165, `${question.id}: description is ${post.description.length} characters`)
    }
  })
})

// ---- The five themes --------------------------------------------------------------------------------------------------

describe('the five content pillars', () => {
  it('are A to E, each with a name, a plain description and a way on', () => {
    assert.deepEqual(PILLARS.map((pillar) => pillar.id), ['A', 'B', 'C', 'D', 'E'])
    assert.equal(new Set(PILLARS.map((pillar) => pillar.name)).size, 5)
    for (const pillar of PILLARS) {
      assert.ok(pillar.description.length >= 60 && pillar.description.length <= 200, `${pillar.id}: description length`)
      assert.ok(pillar.linksInto.length >= 2, `${pillar.id}: at least two links into the site`)
      assert.ok(pillar.clusters.length >= 3, `${pillar.id}: keyword clusters`)
      for (const link of pillar.linksInto) assert.ok(isRealPage(link.href), `${pillar.id}: no page at ${link.href}`)
    }
  })

  it('send each keyword to one existing page, and a post on a keyword is in that pillar', () => {
    for (const pillar of PILLARS) {
      assert.equal(new Set(pillar.clusters.map((cluster) => cluster.keyword)).size, pillar.clusters.length, `${pillar.id}: a keyword twice`)
      for (const cluster of pillar.clusters) {
        if (cluster.home === null) continue
        assert.ok(isRealPage(cluster.home), `${pillar.id} "${cluster.keyword}": no page at ${cluster.home}`)
        if (cluster.home.startsWith('/blog/')) {
          assert.equal(blogPosts.get(cluster.home.replace('/blog/', ''))?.category, pillar.name, `${pillar.id} "${cluster.keyword}"`)
        }
      }
    }
  })

  it('give no keyword to two pillars', () => {
    const keywords = PILLARS.flatMap((pillar) => pillar.clusters.map((cluster) => cluster.keyword))
    assert.equal(new Set(keywords).size, keywords.length)
  })

  it('hold every blog post: a post outside the five themes would have no pillar to lead on to', () => {
    for (const [slug, post] of blogPosts) assert.ok(pillarByCategory(post.category), `${slug}: category "${post.category}" is not one of the five pillars`)
  })

  it('leave out of the post list the topics that one page already answers', () => {
    for (const covered of COVERED_ELSEWHERE) assert.ok(isRealPage(covered.by), `"${covered.topic}": no page at ${covered.by}`)
    const homes = new Set(SEARCH_QUESTIONS.map((question) => question.home))
    for (const covered of COVERED_ELSEWHERE) {
      assert.ok(homes.has(covered.by) || isRealPage(covered.by), covered.topic)
    }
  })
})
