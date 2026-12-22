import { PricingPageClient } from '@/components/pricing/PricingPageClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { membership, pricingFaqs } from '@/data/pricing'
import { getAnswerEntry } from '@/lib/answers'
import { khmerBreadcrumb, khmerFaq, khmerMetadata } from '@/lib/khmerPages'
import { membershipPrices } from '@/lib/membership'

/** /pricing in Khmer. The prices come from the same file as on the English page (content/pricing.json). */

export const metadata = khmerMetadata('/pricing')

export default function KhmerPricingPage() {
  const answer = getAnswerEntry('class-cost')
  const questions = pricingFaqs.map(({ q, a, translations }) => ({
    question: { en: q, km: translations?.km?.q },
    answer: { en: a, km: translations?.km?.a },
  }))
  return (
    <>
      <JsonLd data={[khmerFaq([answer, ...questions], '/pricing'), khmerBreadcrumb('/pricing')]} />
      <PricingPageClient prices={membershipPrices(membership)} faqs={pricingFaqs} answer={answer} />
    </>
  )
}
