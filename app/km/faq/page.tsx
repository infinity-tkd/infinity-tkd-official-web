import { FaqPageClient } from '@/components/faq/FaqPageClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { SEARCH_QUESTIONS, homePath } from '@/data/searchQuestions'
import { answersHomedOn, questionLink } from '@/lib/answers'
import { khmerBreadcrumb, khmerFaq, khmerMetadata } from '@/lib/khmerPages'

/** /faq in Khmer. */

export const metadata = khmerMetadata('/faq')

const answers = answersHomedOn('/faq')
const otherQuestions = SEARCH_QUESTIONS.filter((question) => homePath(question) !== '/faq').map((question) => questionLink(question.id))

export default function KhmerFaqPage() {
  return (
    <>
      <JsonLd data={[khmerFaq(answers, '/faq'), khmerBreadcrumb('/faq')]} />
      <FaqPageClient answers={answers} otherQuestions={otherQuestions} />
    </>
  )
}
