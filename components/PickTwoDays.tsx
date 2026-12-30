'use client'

import * as React from 'react'
import { ArrowRight } from 'lucide-react'
import { ClassTime } from '@/components/ui/ClassTime'
import Link from '@/components/ui/SiteLink'
import { useLanguage } from '@/context/LanguageContext'
import { BRANCH_WORDS, dojangBranches } from '@/data/locations'
import { fill } from '@/lib/membership'
import { useLocalized } from '@/lib/useWords'
import { cn } from '@/lib/utils'

const headquarters = dojangBranches.find((branch) => branch.isHeadquarters) ?? dojangBranches[0]

/** The pairs of days the timetable runs in, with the times at each branch on those days (data/locations.ts). */
const PAIRS = headquarters.scheduleGroups.flatMap(({ days }) =>
  days?.length === 2
    ? [
        {
          days,
          times: dojangBranches.flatMap((branch) =>
            branch.scheduleGroups
              .filter((group) => group.days?.join() === days.join())
              .map((group) => ({ branchId: branch.id, slots: group.slots }))
          ),
        },
      ]
    : []
)

/**
 * "2 classes a week" in plain words: the timetable runs in pairs of days, so a student picks one pair. Shows nothing if
 * the timetable is ever changed to something other than pairs (tests/unit/twoDays.test.ts).
 */
export function PickTwoDays({
  headingLevel: Heading = 'h3',
  summary = false,
  className,
}: {
  headingLevel?: 'h2' | 'h3' | 'h4'
  /** Only the days and the dojangs, with a link to the timetable instead of every class time. */
  summary?: boolean
  className?: string
}) {
  const { t, localizeList } = useLanguage()
  const branches = useLocalized(dojangBranches, BRANCH_WORDS)
  if (PAIRS.length === 0) return null

  const branchName = (id: string) => (branches.find((branch) => branch.id === id)?.name ?? '').split(' (')[0]

  return (
    <div className={className}>
      <Heading className="text-lg font-black uppercase tracking-tight text-zinc-900 sm:text-xl dark:text-white">{t.schedule.pairsTitle}</Heading>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {fill(t.schedule.pairsText, { classes: PAIRS[0].days.length })}
      </p>
      {summary ? (
        <>
          {/* One list on a phone, a card for each pair beside each other from `sm` on. */}
          <ul
            className={cn(
              'mt-4 grid grid-cols-1 border-zinc-200 max-sm:divide-y max-sm:divide-zinc-200 max-sm:rounded-xl max-sm:border max-sm:bg-white sm:gap-3 lg:gap-6 dark:border-zinc-800 max-sm:dark:divide-zinc-800 max-sm:dark:bg-zinc-950',
              PAIRS.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
            )}
          >
            {PAIRS.map(({ days, times }) => (
              <li key={days.join()} className="px-4 py-2 sm:rounded-xl sm:border sm:border-zinc-200 sm:bg-white sm:p-5 sm:dark:border-zinc-800 sm:dark:bg-zinc-950">
                <p className="text-sm font-bold sm:text-base text-zinc-900 dark:text-white">{days.map((day) => t.schedule.days[day]).join(' + ')}</p>
                <p className="text-[13px] leading-snug text-zinc-600 sm:mt-1 sm:leading-relaxed dark:text-zinc-400">{times.map(({ branchId }) => branchName(branchId)).join(', ')}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/academy#timetable"
            className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-brand-red dark:text-white dark:decoration-zinc-700"
          >
            {t.academy.tabSchedule} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </>
      ) : (
        <ul className={cn('mt-5 grid grid-cols-1 gap-3 lg:gap-6', PAIRS.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3')}>
          {PAIRS.map(({ days, times }) => (
            <li key={days.join()} className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-base font-bold text-zinc-900 dark:text-white">{days.map((day) => t.schedule.days[day]).join(' + ')}</p>
              {times.map(({ branchId, slots }) => (
                <div key={branchId} className="mt-3">
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">{branchName(branchId)}</p>
                  <ul className="mt-1 space-y-0.5 text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {slots.map((slot) => (
                      <li key={slot}>
                        <ClassTime slot={slot} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
