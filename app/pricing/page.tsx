import { PricingPageClient } from '@/components/pricing/PricingPageClient'
import { getAnswerEntry } from '@/lib/answers'

// Server component: it works out the "How much do classes cost?" answer from the plans (lib/answers.ts), so the answer can
// never disagree with the prices on the page, and hands it to the interactive page. The page's title, description and
// FAQ markup are in layout.tsx.
export default function PricingPage() {
  return <PricingPageClient answer={getAnswerEntry('class-cost')} />
}
