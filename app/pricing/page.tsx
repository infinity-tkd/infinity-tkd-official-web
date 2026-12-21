import { PricingPageClient } from '@/components/pricing/PricingPageClient'
import { membership, pricingFaqs } from '@/data/pricing'
import { getAnswerEntry } from '@/lib/answers'
import { membershipPrices } from '@/lib/membership'

// Server component: it works out the prices and the "How much do classes cost?" answer from content/pricing.json, so the
// answer can never disagree with the prices on the page, and hands them to the interactive page. The page's title,
// description and search data are in layout.tsx.
export default function PricingPage() {
  return <PricingPageClient prices={membershipPrices(membership)} faqs={pricingFaqs} answer={getAnswerEntry('class-cost')} />
}
