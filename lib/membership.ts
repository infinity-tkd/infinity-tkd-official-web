/**
 * The prices to show, worked out from content/pricing.json (data/pricing.ts). Pure functions: the pages, the price
 * answer, the search data and the tests all use the same sums.
 */
import type { Membership } from '@/data/pricing'

/** What a new student pays now. `was` is the regular price to cross out, only while the offer is open. */
export interface PriceNow {
  now: number
  was?: number
}

export interface PrepayPrice {
  paidMonths: number
  freeMonths: number
  totalMonths: number
  /** Paid at once: the paid months at the student's monthly price. */
  total: number
  /** `total` spread over every month of training, free ones included. */
  perMonth: number
  /** What the free months would have cost. */
  saved: number
}

/** Plain numbers, so a server page can hand them to a client component. */
export interface MembershipPrices {
  offerOpen: boolean
  registration: PriceNow
  monthly: PriceNow
  classesPerWeek: number
  prepay: PrepayPrice[]
}

/** What one class costs on the monthly price, in whole dollars: twelve payments spread over the year's classes. */
export function pricePerClass({ monthly, classesPerWeek }: Pick<MembershipPrices, 'monthly' | 'classesPerWeek'>): number {
  return Math.round((monthly.now * 12) / (52 * classesPerWeek))
}

export function membershipPrices({ offerOpen, registration, monthly, classesPerWeek, prepay }: Membership): MembershipPrices {
  const price = ({ regular, offer }: Membership['monthly']): PriceNow => (offerOpen ? { now: offer, was: regular } : { now: regular })
  const month = price(monthly)
  return {
    offerOpen,
    registration: price(registration),
    monthly: month,
    classesPerWeek,
    prepay: prepay.map(({ paidMonths, freeMonths }) => {
      const totalMonths = paidMonths + freeMonths
      const total = paidMonths * month.now
      return { paidMonths, freeMonths, totalMonths, total, perMonth: total / totalMonths, saved: freeMonths * month.now }
    }),
  }
}

/** 45 as "$45", 38.571 as "$38.57". */
export const dollars = (amount: number) => `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`

/** "Train for {monthly} a month" with { monthly: '$45' }. A name with no value is left as it is, so a typo shows up in the tests. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole))
