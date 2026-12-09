import { pageMetadata } from '@/lib/seo'
import { getAnswerEntry } from '@/lib/answers'
import { buildFaqJsonLd, jsonLdString } from '@/lib/structuredData'
import { pricingFaqs } from '@/data/pricing'

export const metadata = pageMetadata({
  title: 'Taekwondo Class Prices in Phnom Penh',
  description:
    'Infinity Taekwondo membership prices in Phnom Penh: monthly and annual plans, family discounts and a free trial class for kids, teens and adults.',
  path: '/pricing',
  keywords: ['Taekwondo prices Phnom Penh', 'Taekwondo membership', 'Taekwondo class fees Cambodia', 'kids martial arts prices'],
})

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  // The price answer shown at the top of the page comes first, then the questions in the list further down: every
  // question and answer here is written on the page, word for word.
  const classCost = getAnswerEntry('class-cost')
  const faqSchema = buildFaqJsonLd(
    [{ question: classCost.question.en, answer: classCost.answer.en }, ...pricingFaqs.map((faq) => ({ question: faq.q, answer: faq.a }))],
    '/pricing'
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema) }} />
      {children}
    </>
  )
}
