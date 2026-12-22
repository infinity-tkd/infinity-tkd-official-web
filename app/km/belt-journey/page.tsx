import { BeltJourneyPageContent } from '@/components/belts/BeltJourneyPageContent'
import { JsonLd } from '@/components/seo/JsonLd'
import { answersHomedOn } from '@/lib/answers'
import { getBeltFormLinks } from '@/lib/beltForms'
import { khmerBreadcrumb, khmerFaq, khmerMetadata } from '@/lib/khmerPages'

/** /belt-journey in Khmer. */

export const metadata = khmerMetadata('/belt-journey')

const answers = answersHomedOn('/belt-journey')

export default function KhmerBeltJourneyPage() {
  return (
    <>
      <JsonLd data={[khmerFaq(answers, '/belt-journey'), khmerBreadcrumb('/belt-journey')]} />
      <BeltJourneyPageContent forms={getBeltFormLinks()} answers={answers} />
    </>
  )
}
