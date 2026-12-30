'use client'

import * as React from 'react'
import Image from 'next/image'
import { ArrowRight, BookOpen, FileText, Medal, Smartphone, Sparkles, TrendingUp } from 'lucide-react'
import { FoldOnPhone } from '@/components/ui/FoldOnPhone'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ACADEMY_APPS } from '@/config/academyApps'
import { useLanguage } from '@/context/LanguageContext'

/** A phone showing a real screen of the student portal (its own demo account: no real student, no real record). */
function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-t-[1.75rem] border-[6px] border-b-0 border-zinc-900 bg-zinc-900 dark:border-zinc-700">
      <Image
        src={src}
        alt={alt}
        width={780}
        height={1688}
        sizes="(min-width: 1024px) 260px, 45vw"
        // Only the top of the screen shows; the panel cuts the rest off.
        className="aspect-[780/1100] h-auto w-full rounded-t-[1.35rem] object-cover object-top"
      />
    </div>
  )
}

/**
 * "What should I practise today?", as the student portal's home page shows it: the same title, the same line about how it
 * picks, and the same kinds of reasons. The three rows are an example. The portal picks with fixed rules (the next belt's
 * syllabus, the coach's grades, how long ago something was practised), not with AI, so the page does not call it AI.
 */
function TodayCard() {
  const { t } = useLanguage()
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-bold text-zinc-900 sm:text-lg dark:text-white">
          <Sparkles className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
          {t.pricing.todayTitle}
        </h3>
        <span className="shrink-0 text-xs text-zinc-500">{t.pricing.exampleLabel}</span>
      </div>
      <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{t.pricing.todayText}</p>
      <ol className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
        {t.pricing.todayItems.map((item, index) => (
          <li key={item.name} className="flex items-center gap-4 py-3 last:pb-0">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-sm font-bold tabular-nums text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              {index + 1}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-zinc-900 dark:text-white">{item.name}</span>
              <span className="block text-sm text-zinc-600 dark:text-zinc-400">{item.reason}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** The student portal: what a member can see and do there, beside its real screens. */
export function StudentAppSection() {
  const { t } = useLanguage()
  const features = [
    { icon: Sparkles, title: t.pricing.planTitle, text: t.pricing.planText },
    { icon: TrendingUp, title: t.pricing.progressTitle, text: t.pricing.progressText },
    { icon: Medal, title: t.pricing.achievementsTitle, text: t.pricing.achievementsText },
    { icon: FileText, title: t.pricing.recordsTitle, text: t.pricing.recordsText },
  ]

  return (
    <section
      aria-labelledby="student-app"
      className="max-md:rounded-b-2xl max-md:border max-md:border-zinc-200 max-md:bg-white max-md:dark:border-zinc-800 max-md:dark:bg-zinc-900/40"
    >
      <FoldOnPhone
        icon={Smartphone}
        title={`${t.pricing.appTitle1} ${t.pricing.appTitle2}`}
        contentClassName="max-md:gap-8 max-md:px-4 max-md:pb-5 md:grid md:grid-cols-1 md:items-center md:gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <div>
          <SectionHeader
            id="student-app"
            align="left"
            size="md"
            title={t.pricing.appTitle1}
            accent={t.pricing.appTitle2}
            description={t.pricing.appText}
            className="max-md:[&>h2]:hidden max-md:[&>p]:mt-0"
          />
          <dl className="mt-6 md:mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <dt className="flex items-center gap-2.5 text-base font-bold text-zinc-900 dark:text-white">
                  <Icon className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  {title}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{text}</dd>
              </div>
            ))}
          </dl>
          <a
            href={ACADEMY_APPS.studentPortal}
            className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-brand-red dark:text-white dark:decoration-zinc-700"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {t.pricing.portalSignIn}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 px-4 pt-4 sm:px-8 sm:pt-8 dark:border-zinc-800 dark:bg-zinc-900/60">
          <TodayCard />
          <div className="mx-auto mt-5 grid max-w-[34rem] grid-cols-2 gap-4 sm:mt-8 sm:gap-6">
            <Phone src="/portal/belt-journey.webp" alt={t.pricing.screenBelt} />
            <Phone src="/portal/learning.webp" alt={t.pricing.screenLearning} />
          </div>
        </div>
      </FoldOnPhone>
    </section>
  )
}
