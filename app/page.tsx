import type { Metadata } from 'next'
import { HomeContent } from '@/components/home/HomeContent'
import { JsonLd } from '@/components/seo/JsonLd'
import { getAnswerEntry } from '@/lib/answers'
import { pageLanguages } from '@/lib/khmerAddress'
import { buildFaqJsonLd } from '@/lib/structuredData'

// The homepage's own title and address. Its sections are in components/home/HomeContent.tsx.
export const metadata: Metadata = {
  // What people search for, then the brand. Link previews keep their own title (set in app/layout.tsx).
  title: { absolute: 'Taekwondo in Phnom Penh | Infinity Taekwondo' },
  alternates: { canonical: '/', languages: pageLanguages('/') },
}

export default function HomePage() {
  // The one place on the site that answers "Where can I learn Taekwondo in Phnom Penh?" (data/searchQuestions.ts).
  const learnAnswer = getAnswerEntry('learn-in-phnom-penh')

  return (
    <>
      <JsonLd data={[buildFaqJsonLd([{ question: learnAnswer.question.en, answer: learnAnswer.answer.en }], '/')]} />
      <HomeContent />
    </>
  )
}
