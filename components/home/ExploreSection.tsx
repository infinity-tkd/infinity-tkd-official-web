'use client'

import * as React from 'react'
import { ArrowRight, BookOpen, Medal, Milestone, Newspaper } from 'lucide-react'
import Link from '@/components/ui/SiteLink'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { TrophyRecord } from '@/data/achievements'
import { RECORD_WORDS } from '@/data/contentWords'
import { HOME_LINKS_COPY } from '@/data/homeLinksCopy'
import { useMedalName } from '@/lib/useMedalName'
import { useLocalized, useWords } from '@/lib/useWords'

interface ExploreSectionProps {
  /** The colours of the eight belts (data/belts.ts). */
  belts: { id: string; hex: string; borderHex: string }[]
  /** The first results in content/achievements.json, in English; the card is left out while there is none to show. */
  results: Pick<TrophyRecord, 'id' | 'tournament' | 'year' | 'medal' | 'athleteOrTeam'>[]
}

/**
 * The end of the home page: one card for each page that a visitor may want to read next. The belts, the medals and the
 * articles each had a long section of their own here, which made the page sixteen screens long on a phone.
 */
export function ExploreSection({ belts, results }: ExploreSectionProps) {
  const copy = useWords(HOME_LINKS_COPY)
  const medalName = useMedalName()
  const records = useLocalized(results, RECORD_WORDS)

  const cards = [
    { href: '/belt-journey', icon: Milestone, title: copy.belts.title, text: <>{copy.belts.text}</>, showsBelts: true },
    ...(records.length > 0
      ? [
          {
            href: '/achievements',
            icon: Medal,
            title: copy.medals.title,
            text: (
              <>
                {records.map((record) => (
                  <span key={record.id} className="block">
                    {record.tournament} {record.year}, {medalName(record.medal)}: {record.athleteOrTeam}
                  </span>
                ))}
              </>
            ),
            showsBelts: false,
          },
        ]
      : []),
    { href: '/library', icon: BookOpen, title: copy.library.title, text: <>{copy.library.text}</>, showsBelts: false },
    { href: '/blog', icon: Newspaper, title: copy.articles.title, text: <>{copy.articles.text}</>, showsBelts: false },
  ]

  return (
    <section aria-labelledby="explore" className="border-t border-zinc-200 bg-zinc-50 py-14 sm:py-20 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader id="explore" align="left" size="md" title={copy.title} accent={copy.accent} />

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
          {cards.map(({ href, icon: Icon, title, text, showsBelts }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 transition-colors touch-press hover:border-zinc-400 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-600"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-zinc-400" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug text-zinc-900 dark:text-white">{title}</span>
                  {showsBelts && (
                    <span className="mt-2.5 flex max-w-xs gap-1" aria-hidden="true">
                      {belts.map((belt) => (
                        <span key={belt.id} className="h-2 flex-1 rounded-sm border" style={{ backgroundColor: belt.hex, borderColor: belt.borderHex }} />
                      ))}
                    </span>
                  )}
                  <span className="mt-1.5 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{text}</span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
