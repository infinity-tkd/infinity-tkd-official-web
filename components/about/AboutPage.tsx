'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from '@/components/ui/SiteLink'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  Building2,
  Check,
  Compass,
  Eye,
  Flame,
  Milestone,
  Rocket,
  Shield,
  Target,
  Users,
  Zap,
} from 'lucide-react'
import type { BeltRank } from '@/data/belts'
import { BELT_WORDS } from '@/data/belts'
import type { CoachProfile } from '@/data/coaches'
import { PARTNER_WORDS, collaborationsData } from '@/data/collaborations'
import { PartnerLogo } from '@/components/collaborations/PartnerLogo'
import { TeamCards } from '@/components/team/TeamCards'
import { InfinityLogo, INFINITY_SYMBOL } from '@/components/InfinityLogo'
import { InfinityBrainAnimation } from '@/components/InfinityBrainAnimation'
import { SafeGrid } from '@/components/SafeGrid'
import { PageHero } from '@/components/ui/PageHero'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { buttonStyles } from '@/components/ui/Button'
import { FREE_TRIAL_HREF } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import { PHOTO_WORDS, sitePhoto } from '@/data/sitePhotos'
import type { MilestoneText } from '@/data/words/types'
import { ABOUT_BOOK, PLACES_BOOK } from '@/data/khmer/books'
import { useKhmer, useKhmerWords } from '@/lib/useKhmer'
import { useLocalized, useWords } from '@/lib/useWords'
import { wordPack } from '@/lib/words'

/** Chon Sovan, co-founder. */
const FOUNDER_PHOTO = '/photos/chon-sovan-flying-kick.jpg'

type AboutTab = 'story' | 'mind' | 'quad' | 'values' | 'tenets' | 'journey' | 'faculty'

/** The milestones in the other languages, by year; their English is in the page below. */
const MILESTONE_WORDS = wordPack<Record<string, MilestoneText>>({}, {
  km: () => import('@/data/words/milestones.km'),
  zh: () => import('@/data/words/milestones.zh'),
  ko: () => import('@/data/words/milestones.ko'),
})

const TAB_NAMES = wordPack<Record<AboutTab, string>>(
  {
    journey: 'Our story',
    faculty: 'Our team',
    quad: 'Vision & mission',
    values: '3 values',
    tenets: '5 tenets',
    mind: 'Brain & mind',
    story: 'Our logo',
  },
  {
    km: () => import('@/data/words/aboutTabs.km'),
    zh: () => import('@/data/words/aboutTabs.zh'),
    ko: () => import('@/data/words/aboutTabs.ko'),
  }
)

export interface AboutPageProps {
  /** The belts with the fields the colour guide shows (data/belts.ts), in English. */
  belts: Pick<BeltRank, 'id' | 'name' | 'shortName' | 'koreanName' | 'rankTitle' | 'hex' | 'borderHex' | 'textColor' | 'meaning' | 'philosophy' | 'timeline'>[]
  /** The coaches in the editor (content/coaches.json), in English. */
  team: CoachProfile[]
}

export default function AboutPage({ belts, team }: AboutPageProps) {
  const { t, language } = useLanguage()
  const alts = useWords(PHOTO_WORDS)
  const milestoneWords = useWords(MILESTONE_WORDS)
  const tabNames = useWords(TAB_NAMES)
  const partners = useLocalized(collaborationsData, PARTNER_WORDS)
  const say = useKhmer(ABOUT_BOOK)
  const place = useKhmerWords(PLACES_BOOK)
  const [activeTab, setActiveTab] = React.useState<AboutTab>('journey')
  /** The first view stands still: a fade would hold back what people came to read. Only a change of tab fades in. */
  const [switched, setSwitched] = React.useState(false)
  const [selectedBeltColor, setSelectedBeltColor] = React.useState<string>('red')
  const panelRef = React.useRef<HTMLDivElement>(null)

  // Belt marks come from the shared belt structure (data/belts.ts), so names, colours and
  // timelines always match the belt journey (in the visitor's language).
  const beltPalette = useLocalized(belts, BELT_WORDS).map((belt) => ({
    id: belt.id,
    name: belt.name,
    shortName: belt.shortName,
    korean: `${belt.koreanName.split(' (')[0]} · ${belt.rankTitle}`,
    hex: belt.hex,
    border: belt.borderHex,
    textDark: belt.textColor === '#000000',
    meaning: belt.meaning,
    philosophy: belt.philosophy,
    timeline: belt.timeline,
  }))

  const directions = [
    {
      id: 'vision',
      title: say('Our Vision'),
      korean: '비전 (Vision)',
      tagline: say('The home of Taekwondo in Cambodia'),
      desc: say('To be the place in Cambodia where people come to learn Taekwondo well, with traditional training and sport science working together.'),
      icon: Eye,
    },
    {
      id: 'mission',
      title: say('Our Mission'),
      korean: '사명 (Mission)',
      tagline: say('Good training from the first class'),
      desc: say('To teach traditional Kukkiwon Taekwondo and freestyle poomsae with care, so every student keeps improving from day one.'),
      icon: Target,
    },
    {
      id: 'goal',
      title: say('Our Goal'),
      korean: '목표 (Goal)',
      tagline: say('1,000 Kukkiwon black belts by 2030'),
      desc: say('To help 1,000 students in Cambodia reach a Kukkiwon Dan black belt, and to prepare students for international competitions.'),
      icon: Award,
    },
    {
      id: 'dream',
      title: say('Our Dream'),
      korean: '꿈 (Dream)',
      tagline: say('Cambodian athletes on the world stage'),
      desc: say('To see students from Cambodia compete and win at World Taekwondo events, and one day at the Olympic Games.'),
      icon: Rocket,
    },
  ]

  const coreValues = [
    {
      number: '01',
      title: say('Perseverance'),
      korean: '인내 (In Nae)',
      tagline: say('We never give up.'),
      description: say('You will miss kicks, and some boards will not break. You try again, and that habit helps outside the dojang too.'),
      icon: Flame,
    },
    {
      number: '02',
      title: say('Integrity'),
      korean: '염치 (Yeom Chi)',
      tagline: say('We act with honour in and out of the dojang.'),
      description: say('We tell the truth, respect our teachers, training partners and family, and do the right thing when nobody is watching.'),
      icon: Shield,
    },
    {
      number: '03',
      title: say('Innovation'),
      korean: '혁신 (Hyeok Sin)',
      tagline: say('We keep the tradition and keep learning.'),
      description: say('We teach the traditional forms first. Then we use sport science and freestyle poomsae to help students train better.'),
      icon: Zap,
    },
  ]

  const dojangTenets = [
    {
      number: 'I',
      name: say('Courtesy'),
      korean: '예의 (Ye Ui)',
      pronunciation: 'Yeh-Wee',
      principle: say('Show respect to your teachers, your training partners and everyone around you.'),
      application: say('Bow when you enter the dojang, listen when someone is speaking, and help the person next to you.'),
    },
    {
      number: 'II',
      name: say('Integrity'),
      korean: '염치 (Yeom Chi)',
      pronunciation: 'Yum-Chee',
      principle: say('Know right from wrong, and be honest in class, in competition and at home.'),
      application: say('Admit a mistake, tell the truth and do not take shortcuts.'),
    },
    {
      number: 'III',
      name: say('Perseverance'),
      korean: '인내 (In Nae)',
      pronunciation: 'Een-Neh',
      principle: say('Keep going when it is hard, until you can do it.'),
      application: say('Practise the kick you find difficult a little in every class.'),
    },
    {
      number: 'IV',
      name: say('Self-Control'),
      korean: '극기 (Geuk Gi)',
      pronunciation: 'Geuk-Gee',
      principle: say('Control your temper and your power.'),
      application: say('Never use Taekwondo to hurt or frighten anyone. Use it only to protect yourself or someone else.'),
    },
    {
      number: 'V',
      name: say('Indomitable Spirit'),
      korean: '백절불굴 (Baekjeolbulgul)',
      pronunciation: 'Bek-Jol-Bool-Gool',
      principle: say('Stay brave, even when things are against you.'),
      application: say('Step onto the mat even when you are nervous, and get up after every fall.'),
    },
  ]

  const [selectedEraYear, setSelectedEraYear] = React.useState<string>('2023')
  const [journeyViewMode, setJourneyViewMode] = React.useState<'interactive' | 'timeline'>('interactive')

  // Only facts that can be checked: the founders' 2023 SEA Games results (Wikipedia, "Taekwondo at the 2023 SEA
  // Games"), the founding date and the two branches. Add a milestone when it has happened and can be shown.
  const milestones = [
    {
      year: '2023',
      era: say('SEA Games'),
      koreanEra: '동남아시안게임 동메달 (2023)',
      title: 'Bronze for Cambodia at the SEA Games',
      subtitle: 'Freestyle Poomsae · 2023 SEA Games, Phnom Penh',
      badge: say('Founders'),
      badgeColor: '#A05B00',
      desc: 'Before Infinity Taekwondo opened, its founders competed for Cambodia at the 2023 SEA Games in Phnom Penh. Keo Moni won bronze in men’s individual freestyle poomsae, and Keo Moni and Chon Sovan won bronze with Cambodia’s mixed freestyle poomsae team.',
      metrics: { label: say('SEA Games 2023'), value: say('2 Bronze Medals') },
      highlights: [
        'Keo Moni: bronze, men’s individual freestyle poomsae',
        'Keo Moni & Chon Sovan: bronze, mixed team freestyle poomsae',
        'Competing for Cambodia at a home SEA Games',
      ],
      icon: Award,
    },
    {
      year: '2025',
      era: say('Founded'),
      koreanEra: '도장 창립 (2025)',
      title: 'Infinity Taekwondo Is Founded',
      subtitle: 'Phnom Penh · 16 August 2025',
      badge: say('Foundation'),
      badgeColor: '#EF2F38',
      desc: 'Keo Moni and Chon Sovan opened Infinity Taekwondo in Phnom Penh on 16 August 2025, building its training around recognized and freestyle poomsae.',
      metrics: { label: say('Founded'), value: say('16 August 2025') },
      highlights: [
        'Founded in Phnom Penh, Cambodia',
        'Led by two SEA Games medallists',
        'Recognized and freestyle poomsae at the core',
      ],
      icon: Flame,
    },
    {
      year: '2026',
      era: say('Two dojangs'),
      koreanEra: '두 개의 도장 (2026)',
      title: 'Two Branches in Phnom Penh',
      subtitle: 'Kouk Khleang (HQ) · Olympic Stadium',
      badge: say('Today'),
      badgeColor: '#0042EA',
      desc: 'Infinity Taekwondo now teaches at two branches: weekday and weekend classes at our headquarters in Kouk Khleang, Sen Sok, and weekend classes at the National Olympic Stadium complex.',
      metrics: { label: say('Branches'), value: say('2 Dojangs') },
      highlights: [
        'Kouk Khleang headquarters: Tuesday to Sunday classes',
        'Olympic Branch: Saturday & Sunday classes',
        'Class times on the Locations page',
      ],
      icon: Building2,
    },
    {
      year: '2028+',
      era: say('Our goals'),
      koreanEra: '우리의 목표 (2028+)',
      title: 'What we are working towards',
      subtitle: '1,000 black belts, and athletes on the world stage',
      badge: say('Goals'),
      badgeColor: '#EF2F38',
      desc: 'We want to help 1,000 students in Cambodia reach a Kukkiwon Dan black belt, and to see Cambodian athletes compete and win at World Taekwondo events.',
      metrics: { label: say('Our goal'), value: say('1,000 Black Belts') },
      highlights: [
        '1,000 Kukkiwon Dan black belts in Cambodia',
        'Cambodian students at international competitions',
        'One day, a Cambodian athlete at the Olympic Games',
      ],
      icon: Rocket,
    },
  ]

  const allTabs = [
              {
                id: 'journey',
                label: tabNames.journey,
                icon: Milestone,
              },
              {
                id: 'faculty',
                label: tabNames.faculty,
                icon: Users,
              },
              {
                id: 'quad',
                label: tabNames.quad,
                icon: Target,
              },
              {
                id: 'values',
                label: tabNames.values,
                icon: Flame,
              },
              {
                id: 'tenets',
                label: tabNames.tenets,
                icon: Shield,
              },
              {
                id: 'mind',
                label: tabNames.mind,
                icon: Brain,
              },
              {
                id: 'story',
                label: tabNames.story,
                icon: Compass,
              },
  ] as { id: AboutTab; label: string; icon: React.ElementType }[]

  // The team shows as soon as the editor holds one real profile ("Coaches and team", content/coaches.json).
  const tabs = allTabs.filter((tab) => tab.id !== 'faculty' || team.length > 0)

  // Switching section from deep inside a long one brings the new section's top into view.
  const selectTab = (tab: AboutTab) => {
    setActiveTab(tab)
    setSwitched(true)
    const panel = panelRef.current
    if (panel && panel.getBoundingClientRect().top < 150) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      panel.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <div className="clip-x">
      <PageHero
        eyebrow={t.about.badge}
        eyebrowIcon={InfinitySymbol}
        title={t.about.heroTitle1}
        accent={t.about.heroTitle2}
        description={t.about.heroSubtitle}
      />

      {/* Section switcher: stays under the navbar while reading. */}
      <div className="sticky-under-header z-30 border-y border-zinc-200 bg-white/90 py-2.5 backdrop-blur-md dark:border-zinc-800 dark:bg-black/85">
        <div className="container mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <SegmentedControl
            semantics="tabs"
            idBase="about"
            label={say('About Infinity Taekwondo')}
            value={activeTab}
            onChange={selectTab}
            scrollable
            options={tabs.map(({ id, label, icon: Icon }) => ({
              value: id,
              label: (
                <>
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </>
              ),
            }))}
          />
        </div>
      </div>

      <div
        ref={panelRef}
        id="about-panel"
        role="tabpanel"
        aria-labelledby={`about-tab-${activeTab}`}
        className="container mx-auto max-w-6xl scroll-mt-14 px-4 py-16 sm:scroll-mt-[4.5rem] sm:px-6 sm:py-24 lg:px-8"
      >
        {/* ================================================================== */}
        {/* LOGO & IDENTITY */}
        {/* ================================================================== */}
        {activeTab === 'story' && (
          <div className="animate-fade-in space-y-24 sm:space-y-32">
            <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
              <div className="md:col-span-5">
                <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-10 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
                  <InfinityLogo variant="seal" className="h-44 w-44 sm:h-52 sm:w-52" />
                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-brand-red">{say('The Infinity seal')}</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {say('A Taekwondo belt tied into the infinity sign.')}
                  </p>
                </div>
              </div>

              <div className="md:col-span-7">
                <SectionHeader
                  align="left"
                  size="md"
                  eyebrowStyle="text"
                  eyebrow={say('Our logo')}
                  title={say('A belt tied into')}
                  accent={say('an endless loop')}
                />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
                  <p>
                    {say('Our mark is a')} <strong className="font-semibold text-zinc-900 dark:text-white">{say('Taekwondo belt')}</strong> {say('tied into the')} <strong className="font-semibold text-zinc-900 dark:text-white">{say('infinity sign (∞)')}</strong>{say('. You tie your belt at the start of every class, and the loop has no end: whatever your rank, there is always something to learn.')}
                  </p>
                  <p>{say('The knot in the middle is the knot of the belt. The two loops around it are its two sides.')}</p>
                </div>
                <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
                    <dt className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white">
                      <span className="h-3 w-3 rounded-full bg-brand-red" aria-hidden="true" />
                      {say('Infinity Red #EF2F38')}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {say('The red of our logo, and the same red as our red belt.')}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
                    <dt className="text-sm font-bold text-zinc-900 dark:text-white">{say('Korean (태권도)')}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {say('We use the Korean names of the techniques, because the art comes from Korea.')}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* The mark, built from its own parts. */}
            <section>
              <SectionHeader size="md" eyebrowStyle="text" eyebrow={say('How it is made')} title={say('The parts of')} accent={say('the mark')} />
              <div className="mt-10 grid grid-cols-1 items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <EquationTerm label={say('Belt knot')} note={say('The start of every class')}>
                  <LogoParts parts={['knot']} viewBox="248 322 78 46" />
                </EquationTerm>
                <Operator symbol="+" label={say('plus')} />
                <EquationTerm label={say('Infinity sign')} note={say('Learning without an end')}>
                  <LogoParts parts={['left', 'right']} />
                </EquationTerm>
                <Operator symbol="=" label={say('equals')} />
                <EquationTerm label={say('Infinity mark')} note={say('Our logo')} highlight>
                  <LogoParts parts={['left', 'knot', 'right']} />
                </EquationTerm>
              </div>
            </section>

            {/* The mark in each rank colour. */}
            <section>
              <SectionHeader
                size="md"
                eyebrowStyle="text"
                eyebrow={say('Belt colours')}
                title={say('The mark in')}
                accent={say('every belt colour')}
                description={say('Choose a belt to see the mark in its colour and what the belt stands for.')}
              />
              <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-8">
                {beltPalette.map((belt) => {
                  const isSelected = selectedBeltColor === belt.id
                  return (
                    <button
                      key={belt.id}
                      type="button"
                      onClick={() => setSelectedBeltColor(belt.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        'flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border bg-white p-3 text-center transition-colors duration-300 dark:bg-zinc-900/40',
                        isSelected
                          ? 'border-brand-red'
                          : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="h-6 w-6 rounded-lg border"
                        style={{ backgroundColor: belt.hex, borderColor: belt.border }}
                      />
                      <span className="text-xs font-bold leading-tight text-zinc-900 dark:text-white">{belt.shortName}</span>
                    </button>
                  )
                })}
              </div>

              {(() => {
                const belt = beltPalette.find((b) => b.id === selectedBeltColor) || beltPalette[5]
                return (
                  <div
                    key={belt.id}
                    className="mt-4 flex animate-fade-in flex-col gap-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 md:flex-row md:items-center dark:border-zinc-800 dark:bg-zinc-900/40"
                  >
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border"
                      style={{ backgroundColor: belt.hex, borderColor: belt.border }}
                    >
                      <InfinityLogo
                        variant="symbol"
                        className="h-10 w-10"
                        colorScheme="custom"
                        brandColor={belt.textDark ? '#000000' : '#FFFFFF'}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900 sm:text-xl dark:text-white">
                          {belt.name}
                        </h3>
                        <span className="text-xs font-bold text-brand-red">{belt.korean}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">{belt.meaning}</p>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{belt.philosophy}</p>
                    </div>
                    <dl className="shrink-0 md:text-right">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                        {t.beltGuide.timeFromStart}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-zinc-900 dark:text-white">{belt.timeline}</dd>
                      <dd className="mt-1 text-xs text-zinc-500">{belt.hex}</dd>
                    </dl>
                  </div>
                )
              })()}
            </section>
          </div>
        )}

        {/* ================================================================== */}
        {/* BRAIN & MIND */}
        {/* ================================================================== */}
        {activeTab === 'mind' && (
          <div className="animate-fade-in">
            <InfinityBrainAnimation />
          </div>
        )}

        {/* ================================================================== */}
        {/* VISION, MISSION, GOAL & DREAM */}
        {/* ================================================================== */}
        {activeTab === 'quad' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={say('Our direction')}
              title={say('Vision, mission,')}
              accent={say('goal & dream')}
              description={say('Where we want to go, and what we do about it in class.')}
            />
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
              {directions.map((item) => (
                <InfoCard key={item.id} icon={item.icon} title={item.title} korean={item.korean} tagline={item.tagline}>
                  {item.desc}
                </InfoCard>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================== */}
        {/* 3 CORE VALUES */}
        {/* ================================================================== */}
        {activeTab === 'values' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={say('What matters to us')}
              title={t.about.valuesTitle1}
              accent={t.about.valuesTitle2}
              description={t.about.valuesSubtitle}
            />
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
              {coreValues.map((val) => (
                <InfoCard
                  key={val.title}
                  icon={val.icon}
                  number={val.number}
                  title={val.title}
                  korean={val.korean}
                  tagline={val.tagline}
                >
                  {val.description}
                </InfoCard>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================== */}
        {/* 5 DOJANG TENETS */}
        {/* ================================================================== */}
        {activeTab === 'tenets' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={t.tenets.badge}
              title={t.about.tenetsTitle1}
              accent={t.about.tenetsTitle2}
              description={t.about.tenetsSubtitle}
            />
            <ol className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {dojangTenets.map((tenet) => (
                <li key={tenet.name} className="flex gap-8 p-6 sm:p-8">
                  <span aria-hidden="true" className="hidden w-12 shrink-0 text-3xl font-black text-zinc-400 sm:block">
                    {tenet.number}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span aria-hidden="true" className="text-xl font-black text-zinc-400 sm:hidden">
                        {tenet.number}
                      </span>
                      <h3 className="text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">{tenet.name}</h3>
                      {/* In Korean the name itself is the Korean word. */}
                      {!tenet.korean.startsWith(tenet.name) && (
                        <>
                          <span className="text-sm font-bold text-brand-red">{tenet.korean}</span>
                          <span className="text-xs text-zinc-500">[{tenet.pronunciation}]</span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">{tenet.principle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      <span className="font-semibold text-zinc-900 dark:text-white">{say('In practice:')}</span> {tenet.application}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ================================================================== */}
        {/* OUR JOURNEY */}
        {/* ================================================================== */}
        {activeTab === 'journey' &&
          (() => {
            const getLocalizedMilestone = (m: (typeof milestones)[0]) => ({ ...m, ...milestoneWords[m.year] })
            const currentIndex = Math.max(0, milestones.findIndex((m) => m.year === selectedEraYear))
            const currentM = getLocalizedMilestone(milestones[currentIndex])

            return (
              <div className={cn('space-y-16 sm:space-y-24', switched && 'animate-fade-in')}>
              {/* Who started the school, and why. The facts are those of the article it leads to. */}
              <section aria-labelledby="founders" className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-14">
                <div className="md:col-span-6">
                  <SectionHeader id="founders" align="left" size="md" eyebrowStyle="text" eyebrow={say('Our founders')} title="Keo Moni &" accent="Chon Sovan" />
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <p>
                      {say('In May 2023 they won bronze for Cambodia in freestyle poomsae at the SEA Games in Phnom Penh. On 16 August 2025 they opened Infinity Taekwondo in the same city.')}
                    </p>
                    <p>
                      {say('They teach traditional Kukkiwon Taekwondo and freestyle poomsae, from age 4 upwards, and want to help 1,000 students in Cambodia reach a black belt by 2030.')}
                    </p>
                  </div>
                  <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { name: 'Keo Moni', role: say('Founder & CEO') },
                      { name: 'Chon Sovan', role: say('Co-Founder & Coach, 3rd Dan') },
                    ].map((founder) => (
                      <div key={founder.name} className="border-l-2 border-zinc-200 pl-4 dark:border-zinc-800">
                        <dt className="text-base font-bold text-zinc-900 dark:text-white">{founder.name}</dt>
                        <dd className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{founder.role}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href="/blog/why-we-founded-infinity-taekwondo"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white"
                  >
                    {say('Why we founded the school')} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  </Link>
                </div>
                {/* On a phone the words come first, so that nobody waits for the photo; from a tablet up it stands on the left. */}
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 md:order-first md:col-span-6">
                  <PhotoOrPlate
                    src={FOUNDER_PHOTO}
                    alt={alts[FOUNDER_PHOTO] ?? sitePhoto(FOUNDER_PHOTO)?.alt ?? ''}
                    sizes="(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </section>

              <section>
                <SectionHeader
                  size="md"
                  title={say('The journey of')}
                  accent={say('Infinity Taekwondo')}
                  description={say('From the SEA Games podium in 2023 to two dojangs in Phnom Penh, and the goals ahead.')}
                />
                <div className="mt-8 flex justify-center">
                  <SegmentedControl
                    label={say('Journey view')}
                    value={journeyViewMode}
                    onChange={setJourneyViewMode}
                    options={[
                      { value: 'interactive', label: say('Year by year') },
                      { value: 'timeline', label: say('Full list') },
                    ]}
                  />
                </div>

                {journeyViewMode === 'interactive' && (
                  <div className="mt-10 animate-fade-in space-y-4">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                      {milestones.map((m) => {
                        const isSelected = selectedEraYear === m.year
                        return (
                          <button
                            key={m.year}
                            type="button"
                            onClick={() => setSelectedEraYear(m.year)}
                            aria-pressed={isSelected}
                            className={cn(
                              'flex min-h-[76px] cursor-pointer flex-col items-start justify-center gap-1 rounded-xl border bg-white p-4 text-left transition-colors duration-300 dark:bg-zinc-900/40',
                              isSelected
                                ? 'border-brand-red'
                                : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600'
                            )}
                          >
                            <span
                              className={cn(
                                'text-xl font-black tabular-nums tracking-tight',
                                isSelected ? 'text-brand-red' : 'text-zinc-900 dark:text-white'
                              )}
                            >
                              {m.year}
                            </span>
                            <span className="w-full min-w-0 break-words text-xs font-semibold text-zinc-500">{m.era}</span>
                          </button>
                        )
                      })}
                    </div>

                    <div
                      key={currentM.year}
                      className="grid grid-cols-1 animate-fade-in gap-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10 md:grid-cols-12 dark:border-zinc-800 dark:bg-zinc-900/40"
                    >
                      <div className="md:col-span-7">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                          <span className="rounded-lg bg-zinc-200/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            {currentM.badge}
                          </span>
                          <span className="text-xs font-semibold text-zinc-500">{currentM.koreanEra}</span>
                        </div>
                        <p className="mt-5 text-5xl font-black leading-none tracking-tight text-brand-red tabular-nums sm:text-6xl">
                          {currentM.year}
                        </p>
                        <h3 className="mt-3 text-2xl font-black uppercase tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
                          {currentM.title}
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">{currentM.subtitle}</p>
                        <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">{currentM.desc}</p>
                      </div>

                      <div className="space-y-4 md:col-span-5">
                        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{currentM.metrics.label}</p>
                          <p className="mt-1 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
                            {currentM.metrics.value}
                          </p>
                        </div>
                        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{say('Key facts')}</p>
                          <ul className="mt-3 space-y-2.5">
                            {currentM.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                                <span className="leading-snug">{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedEraYear(milestones[currentIndex - 1].year)}
                            disabled={currentIndex === 0}
                            className={buttonStyles({ variant: 'outline', size: 'sm', className: 'flex-1' })}
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> {say('Previous')}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedEraYear(milestones[currentIndex + 1].year)}
                            disabled={currentIndex === milestones.length - 1}
                            className={buttonStyles({ variant: 'outline', size: 'sm', className: 'flex-1' })}
                          >
                            {say('Next')} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {journeyViewMode === 'timeline' && (
                  <ol className="relative ml-2 mt-10 animate-fade-in space-y-6 border-l border-zinc-200 sm:ml-4 dark:border-zinc-800">
                    {milestones.map((m) => {
                      const lm = getLocalizedMilestone(m)
                      return (
                        <li key={m.year} className="relative pl-6 sm:pl-10">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[5.5px] top-7 h-2.5 w-2.5 rounded-full bg-brand-red ring-4 ring-white sm:top-9 dark:ring-black"
                          />
                          <article className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <p className="flex items-baseline gap-3">
                                <span className="text-3xl font-black tabular-nums text-brand-red">{m.year}</span>
                                <span className="text-xs font-semibold text-zinc-500">{m.koreanEra}</span>
                              </p>
                              <span className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                {m.badge}
                              </span>
                            </div>
                            <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white">
                              {lm.title}
                            </h3>
                            <p className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300">{lm.subtitle}</p>
                            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{lm.desc}</p>
                            <ul className="mt-4 flex flex-wrap gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                              {lm.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                >
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </article>
                        </li>
                      )
                    })}
                  </ol>
                )}
              </section>
              </div>
            )
          })()}

        {/* ================================================================== */}
        {/* LEADERSHIP FACULTY */}
        {/* ================================================================== */}
        {activeTab === 'faculty' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={say('Our team')}
              title={t.about.facultyTitle1}
              accent={t.about.facultyTitle2}
              description={t.about.facultySubtitle}
            />
            <TeamCards team={team} className="mt-10" />
          </section>
        )}
      </div>

      <div className="container mx-auto mb-16 max-w-6xl px-4 sm:mb-24 sm:px-6 lg:px-8">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 sm:aspect-[16/9]">
          <PhotoOrPlate src="/photos/three-black-belts.jpg" alt={alts['/photos/three-black-belts.jpg'] ?? sitePhoto('/photos/three-black-belts.jpg')?.alt ?? ''} sizes="(min-width: 1152px) 1088px, (min-width: 640px) 100vw, 133vw" className="h-full w-full object-cover object-[50%_20%]" />
        </div>
      </div>

      {/* ==================================================================== */}
      {/* COLLABORATIONS */}
      {/* ==================================================================== */}
      <section className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-t border-zinc-200 pt-16 sm:pt-24 dark:border-zinc-800">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              align="left"
              size="md"
              eyebrowStyle="text"
              eyebrow={say('Partners')}
              title={say('Who we')}
              accent={say('work with')}
              description={say('The Taekwondo organisations we follow, and the people who work with us.')}
              className="max-w-2xl"
            />
            <Link
              href="/collaborations"
              className={buttonStyles({ variant: 'outline', className: 'shrink-0 self-start md:self-auto' })}
            >
              {say('See all partners')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <SafeGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" isolateItems>
            {partners.slice(0, 4).map((partner) => (
              <Link
                key={partner.id}
                href="/collaborations"
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-zinc-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
              >
                <PartnerLogo partner={partner} size={48} />
                <h3 className="mt-4 text-sm font-black leading-snug lg:min-h-[2.75em] uppercase tracking-tight text-zinc-900 dark:text-white">
                  {partner.name}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500">{partner.kind}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {partner.summary}
                </p>
                <div className="mt-auto flex items-center justify-between pt-4 text-xs text-zinc-500">
                  <span>{place(partner.place)}</span>
                  <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-brand-red">
                    {say('View')}
                    <ArrowRight
                      className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </SafeGrid>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* CLOSING CALL TO ACTION */}
      {/* ==================================================================== */}
      <section className="container mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <CtaBanner
          eyebrow={say('Free class')}
          title={say('Come and try a class')}
          description={say('Train at our Kouk Khleang headquarters or our Olympic Stadium branch with SEA Games medallists Keo Moni and Chon Sovan.')}
          href={FREE_TRIAL_HREF}
          label={t.nav.bookTrial}
          secondary={{ href: '/locations', label: say('View Dojang Branches') }}
        />
      </section>

    </div>
  )
}

/* ------------------------------------------------------------------------------------------------
   Building blocks used by the sections above.
   ------------------------------------------------------------------------------------------------ */

/** The Infinity symbol sized for the page-hero eyebrow. */
function InfinitySymbol({ className }: { className?: string }) {
  return <InfinityLogo variant="symbol" className={className} />
}

type LogoPart = 'left' | 'knot' | 'right'

/** Draws parts of the Infinity mark from the logo's own paths (fills with the text colour). */
function LogoParts({ parts, viewBox = INFINITY_SYMBOL.viewBox }: { parts: LogoPart[]; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} className="h-full w-auto fill-current" aria-hidden="true" focusable="false">
      {parts.map((part) => (
        <path key={part} d={INFINITY_SYMBOL[part]} />
      ))}
    </svg>
  )
}

function EquationTerm({
  label,
  note,
  highlight = false,
  children,
}: {
  label: string
  note: string
  highlight?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-xl border bg-white px-4 py-7 text-center dark:bg-zinc-950',
        highlight ? 'border-brand-red/40' : 'border-zinc-200 dark:border-zinc-800'
      )}
    >
      <div className={cn('h-12', highlight ? 'text-brand-red' : 'text-zinc-800 dark:text-zinc-200')}>{children}</div>
      <p className={cn('mt-5 text-xs font-bold uppercase tracking-wider', highlight ? 'text-brand-red' : 'text-zinc-900 dark:text-white')}>
        {label}
      </p>
      <p className="mt-1 text-xs text-zinc-500">{note}</p>
    </div>
  )
}

function Operator({ symbol, label }: { symbol: string; label: string }) {
  return (
    <span className="text-center text-2xl font-light text-zinc-400">
      <span aria-hidden="true">{symbol}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

/** One card style for the values and directions: icon, title, Korean term, copy. */
function InfoCard({
  icon: Icon,
  number,
  title,
  korean,
  tagline,
  children,
}: {
  icon: React.ElementType
  number?: string
  title: string
  korean?: string
  tagline?: string
  children: React.ReactNode
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        {number && (
          <span aria-hidden="true" className="text-sm font-bold tabular-nums text-zinc-500">
            {number}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white">{title}</h3>
      {/* In Korean the title itself is the Korean word. */}
      {korean && !korean.startsWith(title) && <p className="mt-1 text-xs font-bold tracking-wide text-brand-red">{korean}</p>}
      {tagline && <p className="mt-4 text-sm font-semibold leading-snug text-zinc-800 dark:text-zinc-200">{tagline}</p>}
      <p className={cn('text-sm leading-relaxed text-zinc-600 dark:text-zinc-400', tagline ? 'mt-2' : 'mt-4')}>{children}</p>
    </article>
  )
}
