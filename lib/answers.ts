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
import { pricingPlans, type PricingPlan } from '@/data/pricing'
import { englishArticlePath, khmerArticlePath } from '@/lib/khmerAddress'
import { getPublishedKhmerPosts } from '@/lib/khmerPosts'

const dollars = (amount: number) => `$${amount}`

/**
 * "How much do Taekwondo classes cost in Phnom Penh?" answered from the plans in content/pricing.json, so a price
 * changed in the content editor changes this answer too, and it can never disagree with the plans beside it.
 * Percentages are left out on purpose: the plans do not all give the same percentage off. The sentence about lower
 * family and annual rates is only written when the data shows they ARE lower.
 */
export function costAnswer(plans: PricingPlan[] = pricingPlans): Localized {
  const children = plans.find((plan) => plan.id === 'junior-warriors')
  const allAccess = plans.find((plan) => plan.id === 'pro-athlete')
  const childrenMonthly = children?.monthlyIndividualPrice ?? null
  const allAccessMonthly = allAccess?.monthlyIndividualPrice ?? null

  // The sentence about lower rates is true only if every plan with a monthly price also has cheaper family and annual prices.
  const cheaper = [children, allAccess].every(
    (plan) =>
      !plan ||
      !plan.monthlyIndividualPrice ||
      ((plan.annualIndividualPrice ?? Infinity) < plan.monthlyIndividualPrice &&
        (plan.monthlyFamilyPrice ?? Infinity) < plan.monthlyIndividualPrice)
  )

  const enTail = cheaper
    ? 'Family and annual rates are lower, private coaching is priced individually, and your first class is free.'
    : 'Private coaching is priced individually, and your first class is free.'
  const kmTail = cheaper
    ? 'តម្លៃសម្រាប់គ្រួសារ និងការបង់រយៈពេលមួយឆ្នាំមានតម្លៃទាបជាង ការបង្វឹកឯកជនកំណត់តម្លៃដោយឡែក ហើយថ្នាក់រៀនដំបូងរបស់អ្នកមិនគិតថ្លៃទេ។'
    : 'ការបង្វឹកឯកជនកំណត់តម្លៃដោយឡែក ហើយថ្នាក់រៀនដំបូងរបស់អ្នកមិនគិតថ្លៃទេ។'

  if (childrenMonthly && allAccessMonthly) {
    return {
      en: `Monthly membership at Infinity Taekwondo costs ${dollars(childrenMonthly)} for children's classes and ${dollars(allAccessMonthly)} for teens and adults on the all-access Pro Athlete plan, which includes unlimited classes. ${enTail}`,
      km: `ថ្លៃសមាជិកភាពប្រចាំខែនៅ អុីនហ្វីនីធី តេក្វាន់ដូ គឺ ${dollars(childrenMonthly)} សម្រាប់ថ្នាក់កុមារ និង ${dollars(allAccessMonthly)} សម្រាប់យុវជន និងមនុស្សពេញវ័យលើកញ្ចប់ Pro Athlete ដែលអាចចូលរួមបានគ្រប់ថ្នាក់មិនកំណត់។ ${kmTail}`,
    }
  }
  // A plan was renamed or removed in the content editor: say less rather than guess.
  return {
    en: `Infinity Taekwondo offers monthly and annual memberships for children, teens and adults. ${enTail} The plans on this page show what each one includes.`,
    km: `អុីនហ្វីនីធី តេក្វាន់ដូ មានសមាជិកភាពប្រចាំខែ និងប្រចាំឆ្នាំសម្រាប់កុមារ យុវជន និងមនុស្សពេញវ័យ។ ${kmTail} គម្រោងនៅលើទំព័រនេះបង្ហាញពីអ្វីដែលនីមួយៗរួមបញ្ចូល។`,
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
