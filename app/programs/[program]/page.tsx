import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProgramPageClient } from '@/components/programs/ProgramPageClient'
import { studentAgeDivisions } from '@/data/ageDivisions'
import { englishOnly } from '@/data/contentWords'
import { membership } from '@/data/pricing'
import { PROGRAMS, PROGRAM_IDS, programPath, type ProgramId } from '@/data/programs'
import { getAnswerEntry, questionLink } from '@/lib/answers'
import { membershipPrices } from '@/lib/membership'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd, buildCourseJsonLd, buildFaqJsonLd, jsonLdString } from '@/lib/structuredData'

// Only the programs in data/programs.ts exist: any other address is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return PROGRAM_IDS.map((program) => ({ program }))
}

const isProgramId = (value: string): value is ProgramId => (PROGRAM_IDS as readonly string[]).includes(value)

export async function generateMetadata({ params }: { params: Promise<{ program: string }> }): Promise<Metadata> {
  const { program: slug } = await params
  if (!isProgramId(slug)) return { title: 'Program not found' }
  const { seo } = PROGRAMS[slug]
  return pageMetadata({
    title: seo.title,
    description: seo.description,
    path: programPath(slug),
    keywords: seo.keywords,
  })
}

export default async function ProgramPage({ params }: { params: Promise<{ program: string }> }) {
  const { program: slug } = await params
  if (!isProgramId(slug)) notFound()

  const program = PROGRAMS[slug]
  const path = programPath(slug)
  const answer = program.answerId ? getAnswerEntry(program.answerId) : undefined
  const divisions = studentAgeDivisions.filter((division) => program.divisionIds.includes(division.id))

  const jsonLd = [
    buildCourseJsonLd({ ...program.course, path }),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Academy', path: '/academy' },
      { name: program.seo.crumb, path },
    ]),
    // Only the question and answer the page shows in its answer box, word for word.
    ...(answer ? [buildFaqJsonLd([{ question: answer.question.en, answer: answer.answer.en }], path)] : []),
  ]

  return (
    <>
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
      ))}
      <ProgramPageClient
        program={program}
        divisions={englishOnly(divisions)}
        answer={answer}
        questionLinks={program.questions.map(questionLink)}
        prices={membershipPrices(membership)}
      />
    </>
  )
}
