/**
 * ==============================================================================
 * MEMBERSHIP PRICES
 * ==============================================================================
 * One membership for every student: a registration (which includes the first month and a uniform), then a monthly
 * price, with free months for paying ahead. New students get a better price while the new student offer is open.
 *
 * The numbers live in content/pricing.json, which the content editor (/keystatic) saves; this module checks that file.
 * lib/membership.ts turns them into the prices to show. No price is typed anywhere else on the website
 * (tests/unit/membership.test.ts checks), so a change in the editor changes every page at once.
 * ==============================================================================
 */
import raw from '../content/pricing.json' with { type: 'json' }
import { compact, file, translationsOf, type Node } from '@/lib/content/validate'

/** A price in US dollars, with the price new students get while the offer is open. */
export interface OfferPrice {
  regular: number
  offer: number
}

/** Pay for `paidMonths` at once and train `freeMonths` more. */
export interface PrepayDeal {
  paidMonths: number
  freeMonths: number
}

export interface Membership {
  /** The new student offer is running: new students see the offer prices, with the regular ones crossed out. */
  offerOpen: boolean
  registration: OfferPrice
  monthly: OfferPrice
  /** How many classes a week a membership includes, the same for every age. */
  classesPerWeek: number
  /** Shortest first. */
  prepay: PrepayDeal[]
}

export interface PricingFaq {
  q: string
  a: string
  translations?: Partial<Record<'km' | 'zh' | 'ko', { q?: string; a?: string }>>
}

/** An offer that is not cheaper than the regular price would cross out a lower number and promise a saving there is not. */
function readPrice(node: Node): OfferPrice {
  const price = { regular: node.get('regularPrice').number(), offer: node.get('offerPrice').number() }
  if (price.regular <= 0 || price.offer <= 0) node.fail('prices must be more than 0')
  if (price.offer >= price.regular) node.fail('the new student price must be lower than the regular price')
  return price
}

function readDeal(node: Node): PrepayDeal {
  const deal = { paidMonths: node.get('paidMonths').number(), freeMonths: node.get('freeMonths').number() }
  if (!Number.isInteger(deal.paidMonths) || deal.paidMonths < 2) node.get('paidMonths').fail('must be a whole number of months, 2 or more')
  if (!Number.isInteger(deal.freeMonths) || deal.freeMonths < 1) node.get('freeMonths').fail('must be a whole number of months, 1 or more')
  return deal
}

/** At least 2, because every page writes "classes". */
function readClassesPerWeek(node: Node): number {
  const classes = node.number()
  if (!Number.isInteger(classes) || classes < 2 || classes > 14) node.fail('must be a whole number of classes, from 2 to 14')
  return classes
}

const content = file('content/pricing.json', raw)

export const membership: Membership = {
  offerOpen: content.get('offerOpen').bool(),
  registration: readPrice(content.get('registration')),
  monthly: readPrice(content.get('monthly')),
  classesPerWeek: readClassesPerWeek(content.get('classesPerWeek')),
  prepay: content
    .get('prepay')
    .items()
    .map(readDeal)
    .sort((a, b) => a.paidMonths - b.paidMonths),
}

export const pricingFaqs: PricingFaq[] = content
  .get('faqs')
  .items()
  .map((faq) => {
    const translated = translationsOf(faq.get('translations'), { question: 'text', answer: 'text' })
    return compact({
      q: faq.get('question').text(),
      a: faq.get('answer').text(),
      translations:
        translated &&
        (Object.fromEntries(
          Object.entries(translated).map(([language, text]) => [language, compact({ q: text?.question, a: text?.answer })])
        ) as PricingFaq['translations']),
    })
  })
