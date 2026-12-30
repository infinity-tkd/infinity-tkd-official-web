'use client'

import * as React from 'react'
import { ArrowRight, Check, Clock } from 'lucide-react'
import Link from '@/components/ui/SiteLink'
import { FreeClassForm } from '@/components/free-class/FreeClassForm'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { PageHero } from '@/components/ui/PageHero'
import { useLanguage } from '@/context/LanguageContext'
import { DOJANG_VISIT } from '@/data/dojangVisit'
import { FREE_CLASS_COPY } from '@/data/freeClassCopy'
import { PHOTO_WORDS, sitePhoto } from '@/data/sitePhotos'
import type { ClosedDay } from '@/lib/closedDays'
import { fill } from '@/lib/membership'
import { useWords } from '@/lib/useWords'
import { dojangBranches } from '@/data/locations'

const headingClass = 'text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white'
const textLinkClass =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white'

/** A white belt laid in the shape of our logo: a 3D picture made for this page (not a photo, and its description says so). */
const BELT = '/photos/white-belt-infinity.jpg'

interface FreeClassPageProps {
  /** The holidays and other days without classes that are still to come (content/closed-days.json). */
  closed: ClosedDay[]
  /** The article about a first class: its Khmer version on the Khmer address, once that is published. */
  firstClassHref: string
  /** From content/pricing.json, so that this page and the prices never disagree. */
  classesPerWeek: number
}

/**
 * Where every "free class" button leads. The form comes first; beside it (below it on a phone) is what a beginner wants
 * to know before saying yes: what will happen, how long it takes, and that nothing has to be decided that day.
 */
export function FreeClassPage({ closed, firstClassHref, classesPerWeek }: FreeClassPageProps) {
  const { language } = useLanguage()
  const copy = useWords(FREE_CLASS_COPY)
  const visit = useWords(DOJANG_VISIT)
  const alts = useWords(PHOTO_WORDS)
  const belt = sitePhoto(BELT)
  const words = { classes: classesPerWeek, phone: dojangBranches[0].phone }

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} description={copy.intro}>
        <ul className="flex flex-col items-start gap-2 text-sm font-semibold text-zinc-800 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 dark:text-zinc-200">
          {copy.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" /> {fact}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          <section aria-labelledby="your-booking" className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-5 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
            <h2 id="your-booking" className={`${headingClass} mb-6`}>
              {copy.formTitle}
            </h2>
            <FreeClassForm closed={closed} />
          </section>

          <section aria-labelledby="first-class">
            {belt && (
              <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-900">
                <OptimizedImage src={BELT} alt={alts[BELT] ?? belt.alt} fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
              </div>
            )}
            <h2 id="first-class" className={headingClass}>
              {copy.stepsTitle}
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" /> {copy.stepsNote}
            </p>
            <ol className="mt-6">
              {copy.steps.map((step, index) => (
                <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                  {/* The line that joins the steps, like one belt running through the class. */}
                  {index < copy.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-8 w-0.5 bg-zinc-200 dark:bg-zinc-800" />}
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-white text-[13px] font-bold text-zinc-900 dark:border-zinc-700 dark:bg-black dark:text-white">
                    {index + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-[15px] font-bold leading-snug text-zinc-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href={firstClassHref} className={`${textLinkClass} mt-4`}>
              {copy.moreAboutClass} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </Link>
          </section>
        </div>

        <section aria-labelledby="before-you-come" className="mt-16 sm:mt-20">
          <h2 id="before-you-come" className={headingClass}>
            {visit.firstTitle}
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {visit.first.map((note) => (
              <div key={note.title} className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <dt className="text-[15px] font-bold text-zinc-900 dark:text-white">{note.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{fill(note.text, words)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  )
}
