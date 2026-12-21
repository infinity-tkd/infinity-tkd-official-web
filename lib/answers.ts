/**
 * Builds the answers the pages show from the search map (data/searchQuestions.ts).
 *
 * Runs on the server: a page asks for the answers it carries and passes them, as plain text, to the small client
 * component that shows them in the visitor's language. The pricing data and the map therefore never travel to the browser.
 */
import {
  QUESTIONS_BY_ID,
  SEARCH_QUESTIONS,
  homePath,
  type AnswerEntry,
  type Lang,
  type Localized,
  type QuestionId,
  type QuestionLink,
} from '@/data/searchQuestions'
import { membership } from '@/data/pricing'
import { englishArticlePath, khmerArticlePath } from '@/lib/khmerAddress'
import { getPublishedKhmerPosts } from '@/lib/khmerPosts'
import { dollars, membershipPrices, type MembershipPrices } from '@/lib/membership'

/**
 * "How much do Taekwondo classes cost in Phnom Penh?" answered from the numbers in content/pricing.json, so a price
 * changed in the content editor changes this answer too, and it can never disagree with the page around it. When the
 * new student offer is switched off, the answer gives the regular prices and no longer promises what the offer includes.
 */
export function costAnswer(prices: MembershipPrices = membershipPrices(membership)): Localized {
  const { registration, monthly, classesPerWeek, prepay } = prices
  const start = dollars(registration.now)
  const month = dollars(monthly.now)

  const enDeals = prepay.map(({ paidMonths, freeMonths }, index) => `${index ? 'pay for' : 'Pay for'} ${paidMonths} months ${index ? 'to' : 'and'} get ${freeMonths} free`)
  const kmDeals = prepay.map(({ paidMonths, freeMonths }) => `បង់ ${paidMonths} ខែ ថែម ${freeMonths} ខែ`)
  const enClasses = `with ${classesPerWeek} classes a week`
  const kmClasses = `ដោយរៀន ${classesPerWeek} ដងក្នុងមួយសប្តាហ៍`
  const en = [...(enDeals.length ? [`${enDeals.join(', or ')}.`] : []), 'Your first class is free, so try before registering.']
  const km = [...(kmDeals.length ? [`${kmDeals.join(' ឬ')}។`] : []), 'ថ្នាក់រៀនដំបូងរបស់អ្នកមិនគិតថ្លៃទេ ដូច្នេះអ្នកអាចសាកល្បងមុនពេលចុះឈ្មោះ។']

  if (registration.was && monthly.was) {
    return {
      en: `New students join Infinity Taekwondo in Phnom Penh for ${start} instead of ${dollars(registration.was)}, with a white uniform and the first month of training included. From the second month, membership is ${month} a month for life instead of ${dollars(monthly.was)}, ${enClasses}. ${en.join(' ')}`,
      km: `សិស្សថ្មីចូលរៀននៅ អុីនហ្វីនីធី តេក្វាន់ដូ ក្នុងរាជធានីភ្នំពេញត្រឹម ${start} ជំនួសឱ្យ ${dollars(registration.was)} រួមបញ្ចូលឯកសណ្ឋានពណ៌ស និងការហ្វឹកហាត់ខែដំបូង។ ចាប់ពីខែទីពីរ ថ្លៃសមាជិកភាពគឺ ${month} ក្នុងមួយខែ ពេញមួយជីវិត ជំនួសឱ្យ ${dollars(monthly.was)} ${kmClasses}។ ${km.join(' ')}`,
    }
  }
  return {
    en: `Registration at Infinity Taekwondo in Phnom Penh costs ${start}, paid once, and membership is ${month} a month, ${enClasses}. ${en.join(' ')}`,
    km: `ថ្លៃចុះឈ្មោះនៅ អុីនហ្វីនីធី តេក្វាន់ដូ ក្នុងរាជធានីភ្នំពេញគឺ ${start} បង់តែម្តង ហើយថ្លៃសមាជិកភាពគឺ ${month} ក្នុងមួយខែ ${kmClasses}។ ${km.join(' ')}`,
  }
}

/** The direct answer to a question, or undefined when it is an article (its first paragraph is the answer). */
export function answerOf(id: QuestionId): Localized | undefined {
  const { answer } = QUESTIONS_BY_ID[id]
  if (answer === 'computed') return id === 'class-cost' ? costAnswer() : undefined
  return answer
}

/** What an answer box shows. Throws for a question with no answer of its own, so a wrong id is caught at build time. */
export function getAnswerEntry(id: QuestionId): AnswerEntry {
  const question = QUESTIONS_BY_ID[id]
  const answer = answerOf(id)
  if (!answer) throw new Error(`"${id}" has no answer in data/searchQuestions.ts (an article keeps its answer in the post)`)
  return { id, question: question.question, answer, updated: question.updated, more: question.more ?? [] }
}

/** Every answer that lives on a page, in the order of the map (the page's own questions and answers). */
export function answersHomedOn(path: string): AnswerEntry[] {
  return SEARCH_QUESTIONS.filter((question) => homePath(question) === path && answerOf(question.id)).map((question) => getAnswerEntry(question.id))
}

/** Articles that have a published Khmer version: the English article's address, and the Khmer title. */
export type KhmerTitles = ReadonlyMap<string, string>

const publishedKhmerTitles = (): KhmerTitles =>
  new Map(getPublishedKhmerPosts().map((post) => [englishArticlePath(post.slug), post.title]))

/**
 * The languages the page that answers a question can be read in today. A blog article is readable in Khmer once its
 * Khmer version is published (content/blog-km, lib/khmerPosts.ts), whatever the table of questions asks for.
 */
export function readableIn(id: QuestionId, khmer: KhmerTitles = publishedKhmerTitles()): Lang[] {
  const { delivery, home } = QUESTIONS_BY_ID[id]
  const hasKhmer = delivery === 'article' ? khmer.has(home) : Boolean(answerOf(id)?.km)
  return hasKhmer ? ['en', 'km'] : ['en']
}

/** The link to a question's one answer, given which articles have a Khmer version. */
export function linkTo(id: QuestionId, khmer: KhmerTitles): QuestionLink {
  const { question, home, delivery } = QUESTIONS_BY_ID[id]
  // A Khmer label on a link to an English page would promise something the page cannot keep.
  if (!readableIn(id, khmer).includes('km')) return { id, question: { en: question.en }, href: home }
  if (delivery !== 'article') return { id, question, href: home }
  // An article's Khmer version has an address of its own, so a Khmer reader is sent there.
  return {
    id,
    question: { en: question.en, km: question.km ?? khmer.get(home) },
    href: home,
    hrefKm: khmerArticlePath(home.slice(englishArticlePath('').length)),
  }
}

export function questionLink(id: QuestionId): QuestionLink {
  return linkTo(id, publishedKhmerTitles())
}

/** The questions a visitor may want next, as links to their one answer. */
export function relatedLinks(id: QuestionId): QuestionLink[] {
  return QUESTIONS_BY_ID[id].related.map(questionLink)
}
