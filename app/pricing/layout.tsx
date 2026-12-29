import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'
import { getAnswerEntry } from '@/lib/answers'
import { dollars, membershipPrices } from '@/lib/membership'
import { buildFaqJsonLd, buildMembershipJsonLd, jsonLdString } from '@/lib/structuredData'
import { membership, pricingFaqs } from '@/data/pricing'

const prices = membershipPrices(membership)
const start = dollars(prices.registration.now)
const month = dollars(prices.monthly.now)

export const metadata = pageMetadata({
  title: 'Taekwondo Class Prices in Phnom Penh',
  description: prices.offerOpen
    ? `New Infinity Taekwondo students in Phnom Penh start for ${start}, with a white uniform and the first month included, then pay ${month} a month for life.`
    : `Infinity Taekwondo prices in Phnom Penh: ${start} registration, then ${month} a month, with free months when you pay ahead. Your first class is free.`,
  path: '/pricing',
  keywords: ['Taekwondo prices Phnom Penh', 'Taekwondo membership', 'Taekwondo class fees Cambodia', 'kids martial arts prices'],
})

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  // The price answer comes first, then the questions in the list under it: every question and answer here is written on
  // the page, word for word. The offers carry the same prices the page shows.
  const classCost = getAnswerEntry('class-cost')
  const faqSchema = buildFaqJsonLd(
    [{ question: classCost.question.en, answer: classCost.answer.en }, ...pricingFaqs.map((faq) => ({ question: faq.q, answer: faq.a }))],
    '/pricing'
  )

  return (
    <>
      <JsonLd data={[pageTrail('/pricing')]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildMembershipJsonLd(prices)) }} />
      {children}
    </>
  )
}
