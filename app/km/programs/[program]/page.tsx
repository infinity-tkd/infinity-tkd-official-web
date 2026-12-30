import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProgramPageClient } from '@/components/programs/ProgramPageClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { studentAgeDivisions } from '@/data/ageDivisions'
import { englishOnly } from '@/data/contentWords'
import { membership } from '@/data/pricing'
import { PROGRAMS, PROGRAM_IDS, programPath, type ProgramId } from '@/data/programs'
import { getAnswerEntry, questionLink } from '@/lib/answers'
import { hasKhmerPage } from '@/lib/khmerAddress'
import { khmerBreadcrumb, khmerFaq, khmerMetadata } from '@/lib/khmerPages'
import { membershipPrices } from '@/lib/membership'

/** The program pages (/programs/kids-taekwondo, ...) in Khmer. Any other address is a 404. */
export const dynamicParams = false

type Props = { params: Promise<{ program: string }> }

/** The program and its English address, for a program with a Khmer page (lib/khmerAddress.ts). */
function findProgram(slug: string) {
  if (!(PROGRAM_IDS as readonly string[]).includes(slug)) return null
  const path = programPath(slug as ProgramId)
  return hasKhmerPage(path) ? { program: PROGRAMS[slug as ProgramId], path } : null
}

export function generateStaticParams() {
  return PROGRAM_IDS.filter((id) => findProgram(id)).map((program) => ({ program }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = findProgram((await params).program)
  return found ? khmerMetadata(found.path) : { title: 'Program not found' }
}

export default async function KhmerProgramPage({ params }: Props) {
  const found = findProgram((await params).program)
  if (!found) notFound()

  const { program, path } = found
  const answer = program.answerId ? getAnswerEntry(program.answerId) : undefined
  return (
    <>
      <JsonLd data={[khmerBreadcrumb(path), ...(answer ? [khmerFaq([answer], path)] : [])]} />
      <ProgramPageClient
        program={program}
        divisions={englishOnly(studentAgeDivisions.filter((division) => program.divisionIds.includes(division.id)))}
        answer={answer}
        questionLinks={program.questions.map(questionLink)}
        prices={membershipPrices(membership)}
      />
    </>
  )
}
