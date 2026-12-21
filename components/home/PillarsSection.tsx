'use client'

import type { ComponentType } from 'react'
import { KickArt, ScoreArt, TrigramArt } from '@/components/home/PillarArt'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useLanguage } from '@/context/LanguageContext'
import type { Translations } from '@/data/translations'

interface Pillar {
  id: string
  Art: ComponentType
  title: (t: Translations) => string
  subtitle: (t: Translations) => string
  description: (t: Translations) => string
}

const PILLARS: Pillar[] = [
  { id: 'taekwondo', Art: TrigramArt, title: (t) => t.pillars.p1Title, subtitle: (t) => t.pillars.p1Subtitle, description: (t) => t.pillars.p1Desc },
  { id: 'science', Art: KickArt, title: (t) => t.pillars.p2Title, subtitle: (t) => t.pillars.p2Subtitle, description: (t) => t.pillars.p2Desc },
  { id: 'performance', Art: ScoreArt, title: (t) => t.pillars.p3Title, subtitle: (t) => t.pillars.p3Subtitle, description: (t) => t.pillars.p3Desc },
]

/** The three pillars: Taekwondo, Taekwondo science and elite athlete performance (dark cards in both themes). */
export function PillarsSection() {
  const { t } = useLanguage()

  return (
    <section
      id="pillars"
      className="scroll-mt-2 border-y border-zinc-200 bg-zinc-50 py-16 sm:py-20 lg:py-24 dark:border-zinc-900 dark:bg-zinc-950"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.pillars.badge}
          title={t.pillars.title1}
          accent={t.pillars.title2}
          description={t.pillars.subtitle}
          className="mb-12 sm:mb-16"
        />

        <ul className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {PILLARS.map(({ id, Art, title, subtitle, description }) => (
            <li
              key={id}
              className="dark flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 text-white"
            >
              <div className="h-52 border-b border-zinc-800 bg-black/30 p-5 sm:h-60 md:h-48 lg:h-60 lg:p-6">
                <Art />
              </div>
              <div className="p-5 sm:p-6 lg:p-7">
                <h3 className="text-xl font-black uppercase leading-tight tracking-tight lg:text-2xl">{title(t)}</h3>
                <p className="mt-1.5 text-sm font-semibold text-zinc-300">{subtitle(t)}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{description(t)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}