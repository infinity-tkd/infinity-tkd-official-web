'use client'

import * as React from 'react'
import { ClassTime } from '@/components/ui/ClassTime'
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
export function PickTwoDays({ headingLevel: Heading = 'h3', className }: { headingLevel?: 'h2' | 'h3' | 'h4'; className?: string }) {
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
    </div>
  )
}
