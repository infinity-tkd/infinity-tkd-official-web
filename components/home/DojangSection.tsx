'use client'

import Link from '@/components/ui/SiteLink'
import { ArrowRight, Flame } from 'lucide-react'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useLanguage } from '@/context/LanguageContext'

const FLOOR_ROWS = [230, 150, 70]
const FLOOR_STEPS = [60, 115, 170, 225, 280]

/** The 王-shaped floor plan every Taegeuk form is walked on: three lines joined by the centre line. */
function TaegeukFloorArt() {
  return (
    <svg viewBox="0 0 340 300" className="h-12 w-14 shrink-0" aria-hidden="true">
      <path d="M170 262V70M60 230h220M60 150h220M60 70h220" fill="none" strokeWidth="6" className="stroke-zinc-600" />
      {FLOOR_ROWS.map((y) => FLOOR_STEPS.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="9" className="fill-zinc-500" />))}
      {/* Where the form starts and ends. */}
      <circle cx="170" cy="262" r="22" className="fill-brand-red" />
    </svg>
  )
}

export function DojangSection() {
  const { t } = useLanguage()

  const highlights = [
    { title: t.dojang.poomsaeTitle, description: t.dojang.poomsaeDesc },
    { title: t.dojang.trickingTitle, description: t.dojang.trickingDesc },
  ]

  return (
    <section id="dojang" className="scroll-mt-2 bg-white py-16 sm:py-20 lg:py-24 dark:bg-black">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="order-2 md:order-1">
            <SectionHeader
              align="left"
              eyebrow={t.dojang.badge}
              eyebrowIcon={Flame}
              title={t.dojang.title1}
              accent={t.dojang.title2}
              description={t.dojang.desc}
            />

            <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title} className="border-l-2 border-zinc-200 pl-4 dark:border-zinc-800">
                  <dt className="text-base font-bold text-zinc-900 sm:text-lg dark:text-white">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.description}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/academy"
              className="group mt-8 inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red transition-colors hover:text-zinc-900 touch-press dark:hover:text-white"
            >
              <span>{t.dojang.btn}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="order-1 space-y-3 md:order-2">
            <div className="aspect-[5/6] overflow-hidden rounded-2xl bg-zinc-900 sm:aspect-square">
              <PhotoOrPlate
                src="/photos/flying-kick-at-a-board.jpg"
                alt=""
                sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-cover object-[50%_60%]"
              />
            </div>

            {/* The floor pattern of the first form a white belt learns, linked to its step-by-step walkthrough. */}
            <Link
              href="/library/poomsae/taegeuk-1-il-jang"
              className="group dark flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 text-white transition-colors touch-press hover:border-zinc-600"
            >
              <TaegeukFloorArt />
              <span className="min-w-0 flex-1">
                <span lang="ko" className="block text-lg font-black tracking-tight">태극 1장</span>
                <span className="block text-sm text-zinc-400">
                  Taegeuk 1 · {t.beltJourney.hasWalkthrough}
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
