import { FaqPageClient } from '@/components/faq/FaqPageClient'
import { SEARCH_QUESTIONS, homePath } from '@/data/searchQuestions'
import { answersHomedOn, questionLink } from '@/lib/answers'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd, buildFaqJsonLd, jsonLdString } from '@/lib/structuredData'

export const metadata = pageMetadata({
  title: 'Taekwondo FAQ for Parents and Beginners',
  description:
    'Answers to common Taekwondo questions in Phnom Penh: the age a child can start, safety for children and booking a free trial, with links to every guide.',
  path: '/faq',
  keywords: ['Taekwondo FAQ', 'Taekwondo questions Phnom Penh', 'what age can a child start Taekwondo', 'is Taekwondo safe for kids'],
})

/** The questions whose one home is this page, and a link to every other question the site answers. */
const answers = answersHomedOn('/faq')
const otherQuestions = SEARCH_QUESTIONS.filter((question) => homePath(question) !== '/faq').map((question) => questionLink(question.id))

const jsonLd = [
  // Only the questions and answers written on the page, word for word.
  buildFaqJsonLd(
    answers.map((answer) => ({ question: answer.question.en, answer: answer.answer.en })),
    '/faq'
  ),
  buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ]),
]

export default function FaqPage() {
  return (
    <>
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
      ))}
      <FaqPageClient answers={answers} otherQuestions={otherQuestions} />
    </>
  )
}
