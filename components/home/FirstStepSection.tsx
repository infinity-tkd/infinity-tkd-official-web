'use client'

import * as React from 'react'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/SiteLink'
import { buttonStyles } from '@/components/ui/Button'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FREE_TRIAL_HREF } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { FIRST_STEP_COPY } from '@/data/firstStepCopy'
import { PHOTO_WORDS, sitePhoto } from '@/data/sitePhotos'
import { useWords } from '@/lib/useWords'

/** A long staircase and someone at the top of it: the distance is real, and it starts with one step. */
const PHOTO = '/photos/black-belt-at-the-top-of-the-stairs.jpg'

/**
 * The slogan says "a little courage"; this section makes that courage little. It names the worries that keep a parent
 * or a beginner from coming, answers each in two sentences, and leads to the booking page.
 */
export function FirstStepSection() {
  const { language } = useLanguage()
  const copy = useWords(FIRST_STEP_COPY)
  const alts = useWords(PHOTO_WORDS)

  return (
    <section aria-labelledby="first-step" className="border-t border-zinc-200 bg-zinc-50 py-14 sm:py-20 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader id="first-step" align="left" size="md" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} description={copy.text} />
          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-200 sm:aspect-[2/1] lg:mt-8 lg:aspect-[4/5] lg:max-h-[46vh] lg:w-full dark:bg-zinc-900">
            <OptimizedImage
              src={PHOTO}
              alt={alts[PHOTO] ?? sitePhoto(PHOTO)?.alt ?? ''}
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover object-[50%_42%] sm:object-[50%_54%]"
            />
          </div>
          <Link href={FREE_TRIAL_HREF} className={buttonStyles({ size: 'lg', className: 'mt-8 hidden lg:inline-flex' })}>
            {copy.book} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div>
          <dl>
            {copy.worries.map((worry) => (
              <div key={worry.href} className="border-t border-zinc-200 py-5 first:border-t-0 first:pt-0 last:pb-0 sm:py-6 dark:border-zinc-800">
                <dt className="text-lg font-bold leading-snug text-zinc-900 sm:text-xl dark:text-white">{worry.question}</dt>
                <dd className="mt-2">
                  <p className="text-[15px] leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">{worry.answer}</p>
                  <Link href={worry.href} className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white">
                    {worry.link} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
          <Link href={FREE_TRIAL_HREF} className={buttonStyles({ size: 'lg', className: 'mt-8 w-full lg:hidden' })}>
            {copy.book} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
