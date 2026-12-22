'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { notFound } from 'next/navigation'
import {
  libraryCategoriesMeta,
  libraryItems,
  type LibraryItem,
} from '@/data/library'
import dynamic from 'next/dynamic'
import { AnswerBox } from '@/components/seo/AnswerBox'
import type { AnswerEntry } from '@/data/searchQuestions'
import {
  PoomsaeCard,
  StanceCard,
  KickingCard,
  HandCard,
  AcrobaticCard,
  HistoryCard,
  HosinsulCard,
  RuleCard,
} from '@/components/library/TechniqueDisciplineCards'

function MasterExplorerSkeleton({ title }: { title: Phrase<typeof LIBRARY_KM> }) {
  const say = useKhmer(LIBRARY_KM)
  return (
    <div className="w-full p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 animate-pulse space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-zinc-800" />
        <div className="h-5 w-48 rounded bg-zinc-800" />
      </div>
      <p className="text-xs text-zinc-500">{say(title)}</p>
      <div className="h-44 w-full rounded-xl bg-zinc-800/40" />
    </div>
  )
}

const CompetitionRulesReader = dynamic(
  () => import('@/components/library/CompetitionRulesReader').then((mod) => mod.CompetitionRulesReader),
  {
    loading: () => <MasterExplorerSkeleton title="Loading the rules..." />,
    ssr: false,
  }
)

const HistoryHeritageMaster = dynamic(
  () => import('@/components/library/HistoryHeritageMaster').then((mod) => mod.HistoryHeritageMaster),
  {
    loading: () => <MasterExplorerSkeleton title="Loading the history..." />,
    ssr: false,
  }
)

const PoomsaeMasterExplorer = dynamic(
  () => import('@/components/library/PoomsaeMasterExplorer').then((mod) => mod.PoomsaeMasterExplorer),
  {
    loading: () => <MasterExplorerSkeleton title="Loading the forms..." />,
    ssr: false,
  }
)

const HosinsulMasterExplorer = dynamic(
  () => import('@/components/library/HosinsulMasterExplorer').then((mod) => mod.HosinsulMasterExplorer),
  {
    loading: () => <MasterExplorerSkeleton title="Loading self-defence..." />,
    ssr: false,
  }
)

const KickingMasterExplorer = dynamic(
  () => import('@/components/library/KickingMasterExplorer').then((mod) => mod.KickingMasterExplorer),
  {
    loading: () => <MasterExplorerSkeleton title="Loading the kicks..." />,
    ssr: false,
  }
)

const AdvancedKickingMasterExplorer = dynamic(
  () => import('@/components/library/AdvancedKickingMasterExplorer').then((mod) => mod.AdvancedKickingMasterExplorer),
  {
    loading: () => <MasterExplorerSkeleton title="Loading the kicks..." />,
    ssr: false,
  }
)
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { LessonIndex } from '@/components/library/LessonIndex'
import { Card3D } from '@/components/ui/Card3D'
import { useLanguage } from '@/context/LanguageContext'
import { useLibraryLocalizer } from '@/components/library/useLibraryLocalizer'
import { khmerDigits } from '@/components/seo/localized'
import { LEVELS_KM, LIBRARY_KM } from '@/data/khmer/library'
import { useKhmer, useKhmerWords, type Phrase } from '@/lib/useKhmer'
import {
  BookOpen,
  Zap,
  Flame,
  Shield,
  Layers,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Target,
  LayoutGrid,
  ListFilter,
  Info,
  Calendar,
  Scale,
} from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Zap,
  Flame,
  Shield,
  Layers,
  Sparkles,
}

interface CategoryViewClientProps {
  category: string
  /** The short answer to a question this section is the home of (data/searchQuestions.ts), shown under the title. */
  answer?: AnswerEntry
}

export function CategoryViewClient({ category, answer }: CategoryViewClientProps) {
  const { t, language, localize } = useLanguage()
  const say = useKhmer(LIBRARY_KM)
  const word = useKhmerWords(LEVELS_KM)
  const localizeItem = useLibraryLocalizer()
  const [viewMode, setViewMode] = React.useState<'detailed' | 'highlight'>('detailed')

  const rawCategoryMeta = libraryCategoriesMeta.find((c) => c.id === category)

  if (!rawCategoryMeta) {
    notFound()
  }

  const categoryMeta = React.useMemo(() => localize(rawCategoryMeta), [rawCategoryMeta, localize])

  const items = libraryItems.filter((i) => i.category === categoryMeta.id)
  const Icon = iconMap[categoryMeta.iconName] || BookOpen

  const isCompetitionRulesCategory = categoryMeta.id === 'competition-rules'
  const isHistoryCategory = categoryMeta.id === 'history'
  const isPoomsaeCategory = categoryMeta.id === 'poomsae'
  const isHosinsulCategory = categoryMeta.id === 'hosinsul'
  const isKickingFundamentalsCategory = categoryMeta.id === 'kicking-fundamentals'
  const isKickingAdvancedCategory = categoryMeta.id === 'kicking-advanced'
  // These six open in an interactive explorer that only runs in the browser, so they also get the plain list below.
  const hasExplorer =
    isCompetitionRulesCategory ||
    isHistoryCategory ||
    isPoomsaeCategory ||
    isHosinsulCategory ||
    isKickingFundamentalsCategory ||
    isKickingAdvancedCategory

  return (
    <div className="clip-x pb-20 pt-24 sm:pb-28 sm:pt-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Breadcrumb */}
        <nav aria-label={say('Breadcrumb')} className="flex items-center justify-between gap-4">
          <Link
            href="/library"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 transition-colors hover:text-zinc-900 touch-press dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {language === 'km'
                ? 'ត្រឡប់ទៅមជ្ឈមណ្ឌលមេរៀន'
                : language === 'zh'
                ? '返回武道知识中心'
                : language === 'ko'
                ? '커리큘럼 허브로 돌아가기'
                : 'Back to Curriculum Hub'}
            </span>
          </Link>

          <ol className="hidden items-center gap-2 text-xs text-zinc-500 sm:flex">
            <li>
              <Link href="/library" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
                {t.nav.library}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-zinc-900 dark:text-white">
              {categoryMeta.title}
            </li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mb-10 mt-8 max-w-4xl sm:mb-14 sm:mt-10">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold uppercase tracking-widest text-zinc-500">
            <Icon className="h-4 w-4 text-brand-red" aria-hidden="true" />
            <span>{categoryMeta.koreanTitle}</span>
            <span aria-hidden="true">·</span>
            <span>
                  {language === 'km'
                    ? 'សព្វវចនាធិប្បាយឯកទេស'
                    : language === 'zh'
                    ? '学科百科全书'
                    : language === 'ko'
                    ? '공인 백과사전'
                    : 'Section Encyclopedia'}
            </span>
          </p>
          <p className="mt-2 text-sm text-zinc-500">
                  {isCompetitionRulesCategory
                    ? language === 'km'
                      ? 'ស្តង់ដារផ្លូវការ WT (Kyorugi & Poomsae)'
                      : language === 'zh'
                      ? '官方世跆联标准 (竞技与品势)'
                      : language === 'ko'
                      ? '세계연맹 공인 표준 (겨루기 & 품새)'
                      : 'Official WT Standards (Kyorugi & Poomsae)'
                    : isPoomsaeCategory
                    ? language === 'km'
                      ? `Poomsae ${khmerDigits(items.length)} • ៣ ក្រុម`
                      : `${items.length} Patterns • 3 Master Series`
                    : language === 'km'
                    ? `${khmerDigits(items.length)} មេរៀន`
                    : `${items.length} Documented Techniques`}{' '}
            · {say('Kukkiwon WT Standards')}
          </p>

          <h1 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
            {categoryMeta.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base font-light leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            {categoryMeta.description}
          </p>
          <p className="mt-4 inline-flex items-start gap-2 text-sm text-zinc-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
            <span>{categoryMeta.subtitle}</span>
          </p>
        </header>

        {answer && <AnswerBox entry={answer} pageTitle={categoryMeta.title} className="mb-12 max-w-4xl" />}

        {/* DEDICATED SPECIALIZED SUITE READERS */}
        {isCompetitionRulesCategory && (
          <div className="mb-14">
            <CompetitionRulesReader />
          </div>
        )}

        {isHistoryCategory && (
          <div className="mb-14">
            <HistoryHeritageMaster />
          </div>
        )}

        {isPoomsaeCategory && (
          <div className="mb-14">
            <PoomsaeMasterExplorer items={items} />
          </div>
        )}

        {isHosinsulCategory && (
          <div className="mb-14">
            <HosinsulMasterExplorer items={items} />
          </div>
        )}

        {isKickingFundamentalsCategory && (
          <div className="mb-14">
            <KickingMasterExplorer items={items} />
          </div>
        )}

        {isKickingAdvancedCategory && (
          <div className="mb-14">
            <AdvancedKickingMasterExplorer items={items} />
          </div>
        )}

        {hasExplorer && <LessonIndex items={items.map(localizeItem)} />}

        {/* VIEW MODE SWITCHER & DOSSIERS */}
        {!hasExplorer && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                  {language === 'km' ? (
                    <>
                      <span className="text-brand-red">បច្ចេកទេស</span> {categoryMeta.title}
                    </>
                  ) : (
                    <>
                      {categoryMeta.title} <span className="text-brand-red">techniques</span>
                    </>
                  )}
                </h2>
                <p className="text-xs text-zinc-500 uppercase tracking-wider mt-0.5">
                  {say('Choose one to see how it is done')}
                </p>
              </div>

              {/* Toggle Buttons (12px radius) */}
              <div className="flex items-center gap-1.5 p-1 bg-zinc-200 dark:bg-zinc-900 rounded-xl border border-zinc-300 dark:border-zinc-800 self-start sm:self-auto">
                <button
                  onClick={() => setViewMode('detailed')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer touch-press ${
                    viewMode === 'detailed'
                      ? 'bg-brand-red text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <ListFilter className="w-3.5 h-3.5" /> {t.library.detailedView}
                </button>

                <button
                  onClick={() => setViewMode('highlight')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer touch-press ${
                    viewMode === 'highlight'
                      ? 'bg-brand-red text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> {t.library.quickHighlight}
                </button>
              </div>
            </div>

            {/* MODE 1: DETAILED VIEW */}
            {viewMode === 'detailed' && (
              <div className="space-y-8 mb-20">
                {items.map((rawItem) => {
                  const isPoomsae = rawItem.category === 'poomsae'
                  const isStance = rawItem.category === 'stances'
                  const isHistory = rawItem.category === 'history'
                  const isKicking = rawItem.category === 'kicking-fundamentals' || rawItem.category === 'kicking-advanced'

                  const item = localizeItem(rawItem)

                  const rearPercent = item.weightDistribution?.includes('70%')
                    ? 70
                    : item.weightDistribution?.includes('90%')
                    ? 90
                    : item.weightDistribution?.includes('65%')
                    ? 35
                    : 50
                  const frontPercent = 100 - rearPercent

                  const stepSectionTitle = isHistory
                    ? t.library.chronologicalMilestones
                    : isCompetitionRulesCategory
                    ? t.library.rulebookProtocols
                    : isPoomsae
                    ? t.library.poomsaeSequence
                    : t.library.stepByStepTutorial

                  const StepIcon = isHistory ? Calendar : isCompetitionRulesCategory ? Scale : Target

                  const cuesSectionTitle = isHistory
                    ? t.library.archivalEvidence
                    : isCompetitionRulesCategory
                    ? t.library.refereeScoring
                    : isPoomsae
                    ? t.library.biomechanicalGeometry
                    : t.library.cuesTitle

                  const errorsSectionTitle = isHistory
                    ? t.library.historiographicalNotes
                    : isCompetitionRulesCategory
                    ? t.library.gamJeomPenalties
                    : isPoomsae
                    ? t.library.refereeDeductions
                    : t.library.errorsTitle

                  return (
                    <Card3D key={item.id} maxTilt={2} scale={1.005} className="w-full">
                      <div
                        id={item.slug}
                        className="p-6 sm:p-8 md:p-10 rounded-2xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 hover:border-brand-red/40 transition-all duration-300 relative overflow-hidden group hover:shadow-xl"
                      >
                        {isPoomsae && item.diagramSymbol && (
                          <div className="absolute -right-4 -top-6 text-9xl font-black text-zinc-100 dark:text-zinc-800/30 select-none pointer-events-none font-serif opacity-40">
                            {item.diagramSymbol}
                          </div>
                        )}

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                          {/* Left Media & Metadata Column */}
                          <div className="lg:col-span-5 space-y-4">
                            <div className="relative h-56 sm:h-64 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-inner">
                              <PhotoOrPlate
                                src={item.image}
                                plateName={item.plate ?? item.koreanName}
                                alt={item.name}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                              <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 z-10">
                                <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider bg-black/80 text-white backdrop-blur-md border border-white/10">
                                  {item.beltLevel}
                                </span>
                              </div>

                              <div className="absolute bottom-3 left-3 right-3 text-white">
                                <span className="text-[11px] text-zinc-300 font-bold block">
                                  {item.koreanName}
                                </span>
                                <h3 className="text-xl font-black uppercase tracking-tight">
                                  {item.name}
                                </h3>
                              </div>
                            </div>

                            {/* Stance Weight Distribution Meter */}
                            {isStance && item.weightDistribution && (
                              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
                                <div className="flex justify-between items-center text-[11px] font-bold uppercase">
                                  <span className="text-zinc-400">{t.library.rearLeg}: <strong className="text-amber-500">{rearPercent}%</strong></span>
                                  <span className="text-zinc-400">{t.library.frontLeg}: <strong className="text-emerald-500">{frontPercent}%</strong></span>
                                </div>
                                <div className="w-full h-3 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex shadow-inner">
                                  <div
                                    className="h-full bg-amber-500 transition-all duration-500"
                                    style={{ width: `${rearPercent}%` }}
                                  />
                                  <div
                                    className="h-full bg-emerald-500 transition-all duration-500"
                                    style={{ width: `${frontPercent}%` }}
                                  />
                                </div>
                                <p className="text-[13px] text-zinc-400 text-center">
                                  {item.weightDistribution}
                                </p>
                              </div>
                            )}

                            {/* Philosophical Meaning / Origin */}
                            {item.meaning && (
                              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red block">
                                  {isHistory ? t.library.historicalSignificance : t.library.martialPhilosophy}
                                </span>
                                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                  {item.meaning}
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Right Curriculum Technical Breakdown Column */}
                          <div className="lg:col-span-7 space-y-5">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold uppercase text-brand-red">
                                  {item.romanized || item.koreanName}
                                </span>
                                <span className="text-zinc-400">&bull;</span>
                                <span className="text-xs text-zinc-500">
                                  {language === 'km' ? word(item.difficulty) : `${item.difficulty} Level`}
                                </span>
                              </div>
                              <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                                {item.name}
                              </h3>
                              <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mt-2">
                                {item.summary}
                              </p>
                            </div>

                            {/* Step-by-Step Execution Sequence */}
                            {item.steps && item.steps.length > 0 && (
                              <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3 flex items-center gap-1.5">
                                  <StepIcon className="w-3.5 h-3.5 text-brand-red" /> {stepSectionTitle}
                                </h4>
                                <div className="space-y-2.5">
                                  {item.steps.map((step, idx) => (
                                    <div
                                      key={idx}
                                      className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 flex items-start gap-2.5"
                                    >
                                      <span className="w-5 h-5 rounded-lg bg-brand-red text-white flex items-center justify-center font-black text-[11px] shrink-0 mt-0.5">
                                        {idx + 1}
                                      </span>
                                      <span className="leading-relaxed font-medium">{step}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Key Biomechanics / Archival Evidence */}
                            {item.keyDetails && item.keyDetails.length > 0 && (
                              <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2.5 flex items-center gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> {cuesSectionTitle}
                                </h4>
                                <div className="space-y-1.5">
                                  {item.keyDetails.map((detail, idx) => (
                                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                      <span>{detail}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Common Mistakes / Notes */}
                            {item.commonMistakes && item.commonMistakes.length > 0 && (
                              <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2.5 flex items-center gap-1.5">
                                  <XCircle className="w-3.5 h-3.5 text-brand-red" /> {errorsSectionTitle}
                                </h4>
                                <div className="space-y-1.5">
                                  {item.commonMistakes.map((mistake, idx) => (
                                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                                      <XCircle className="w-3.5 h-3.5 text-brand-red shrink-0 mt-0.5" />
                                      <span>{mistake}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Actions */}
                            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                              <Link
                                href={`/library/${item.category}/${item.slug}`}
                                className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-brand-red transition-colors inline-flex min-h-[32px] items-center gap-1 touch-press"
                              >
                                {t.library.dedicatedPage} <ArrowRight className="w-3 h-3" />
                              </Link>

                              <Link
                                href={`/contact?subject=Trial%20Booking%20for%20${encodeURIComponent(item.name)}`}
                                className="px-4 py-2 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors inline-flex items-center gap-1 touch-press"
                              >
                                {t.library.bookTrialClass} <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card3D>
                  )
                })}
              </div>
            )}

            {/* MODE 2: QUICK HIGHLIGHT VIEW */}
            {viewMode === 'highlight' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
                {items.map((rawItem) => {
                  const isPoomsae = rawItem.category === 'poomsae'
                  const isKicking = rawItem.category === 'kicking-fundamentals' || rawItem.category === 'kicking-advanced'
                  const item = localizeItem(rawItem)

                  if (item.category === 'poomsae') {
                    return (
                      <PoomsaeCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  if (item.category === 'stances') {
                    return (
                      <StanceCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  if (item.category === 'kicking-fundamentals' || item.category === 'kicking-advanced') {
                    return (
                      <KickingCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  if (item.category === 'hand-techniques') {
                    return (
                      <HandCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  if (item.category === 'tricking-acrobatics') {
                    return (
                      <AcrobaticCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  if (item.category === 'history') {
                    return (
                      <HistoryCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  if (item.category === 'competition-rules') {
                    return (
                      <RuleCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  if (item.category === 'hosinsul') {
                    return (
                      <HosinsulCard
                        key={item.id}
                        item={item}
                        onSelect={() => setViewMode('detailed')}
                      />
                    )
                  }
                  return (
                    <PoomsaeCard
                      key={item.id}
                      item={item}
                      onSelect={() => setViewMode('detailed')}
                    />
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
