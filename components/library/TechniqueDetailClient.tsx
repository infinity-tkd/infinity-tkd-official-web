'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from '@/components/ui/SiteLink'
import type { LibraryItem, LibraryCategoryMeta } from '@/data/library'
import type { LessonPhoto } from '@/data/libraryPhotos'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  Target,
  Video,
  Shield,
  Layers,
  Sparkles,
  BookOpen,
  Compass,
  Gauge,
  RotateCw,
  Flame,
  Zap,
  Play,
  FileText,
  Download,
  ExternalLink,
  User,
  Calendar,
  Award,
  AlertTriangle,
  Scale,
  Footprints,
  Volume2,
} from 'lucide-react'
import { OPTIMIZER_QUALITY } from '@/lib/imageUrl'
import { labelled } from '@/lib/labelled'
import { getSafeVideoEmbedUrl } from '@/lib/videoHelper'
import { BlackBeltStripesBadge } from '@/components/library/BlackBeltStripesBadge'
import {
  WangFloorPlanVisualizer,
  ClockCompassDial,
} from '@/components/library/WangFloorPlanVisualizer'
import dynamic from 'next/dynamic'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { SafeGrid } from '@/components/SafeGrid'
import { getWalkthrough } from '@/data/library/poomsae/poomsaeWalkthroughs'

// Code-split: GSAP is only downloaded on forms that have a walkthrough. No `loading` box, so the steps are readable in the
// page as it is sent (see CategoryViewClient).
const PoomsaeWalkthrough = dynamic(() => import('@/components/library/PoomsaeWalkthrough'))
import { useLanguage } from '@/context/LanguageContext'
import { useLibraryLocalizer } from '@/components/library/useLibraryLocalizer'
import { AnswerBox } from '@/components/seo/AnswerBox'
import { QuestionLinks } from '@/components/seo/QuestionLinks'
import { FREE_TRIAL_HREF, prefetchFor } from '@/config/navigation'
import type { AnswerEntry, QuestionLink } from '@/data/searchQuestions'
import { khmerDigits } from '@/components/seo/localized'
import { LEVELS_BOOK, LIBRARY_BOOK } from '@/data/khmer/books'
import { LIBRARY_CATEGORY_WORDS } from '@/data/library/categories'
import { useKhmer, useKhmerWords } from '@/lib/useKhmer'
import { useWords } from '@/lib/useWords'

interface TechniqueDetailClientProps {
  item: LibraryItem
  categoryMeta?: LibraryCategoryMeta
  relatedItems: LibraryItem[]
  /** The short answer to the question this page answers (data/searchQuestions.ts), shown right under the title. */
  answer?: AnswerEntry
  /** Links to the questions a visitor is likely to ask next. */
  questionLinks?: QuestionLink[]
  /** A real photo of the technique or the subject (data/libraryPhotos.ts). Without one the Korean name stands there. */
  photo?: LessonPhoto
  /** Articles that carry on where the lesson stops. */
  readNext?: QuestionLink[]
}

const READ_NEXT = { en: 'Read next', km: 'អានបន្ត' }

export function TechniqueDetailClient({
  item: rawItem,
  categoryMeta,
  relatedItems,
  answer,
  questionLinks,
  photo,
  readNext,
}: TechniqueDetailClientProps) {
  const { t, language } = useLanguage()
  const say = useKhmer(LIBRARY_BOOK)
  const word = useKhmerWords(LEVELS_BOOK)
  const sectionWords = useWords(LIBRARY_CATEGORY_WORDS)
  const sectionTitle = categoryMeta && (sectionWords[categoryMeta.id]?.title ?? categoryMeta.title)

  const isPoomsae = rawItem.category === 'poomsae'
  const isStance = rawItem.category === 'stances'
  const isHistory = rawItem.category === 'history'
  const isCompetitionRule = rawItem.category === 'competition-rules'
  const isKicking =
    rawItem.category === 'kicking-fundamentals' || rawItem.category === 'kicking-advanced'

  // The item in the visitor's language (the big Poomsae and kicking tables load only for non-English visitors).
  const localizeItem = useLibraryLocalizer()
  const item = React.useMemo(() => localizeItem(rawItem), [rawItem, localizeItem])

  // A lesson whose text has no translation yet is read in English by Khmer, Chinese and Korean visitors: mark that text as English.
  const translation = language === 'en' ? undefined : rawItem.translations?.[language]
  const bodyLang = language !== 'en' && !translation?.blogContent && !translation?.sections ? 'en' : undefined

  const walkthrough = React.useMemo(
    () => (isPoomsae ? getWalkthrough(rawItem.id, item.steps.length) : null),
    [isPoomsae, rawItem.id, item.steps.length]
  )

  // Stance weight distribution calculation
  const rearPercent = item.weightDistribution?.includes('70%')
    ? 70
    : item.weightDistribution?.includes('90%')
    ? 90
    : item.weightDistribution?.includes('65%')
    ? 35
    : 50
  const frontPercent = 100 - rearPercent

  const safeVideoUrl = getSafeVideoEmbedUrl(item.videoUrl || item.mediaUrl)

  // Dynamic Headings based on Discipline Category
  const stepSectionTitle = isHistory
    ? t.library.chronologicalMilestones
    : isCompetitionRule
    ? t.library.rulebookProtocols
    : isPoomsae
    ? t.library.poomsaeSequence
    : t.library.stepByStepTutorial

  const StepIcon = isHistory ? Calendar : isCompetitionRule ? Scale : Target

  const cuesSectionTitle = isHistory
    ? t.library.archivalEvidence
    : isCompetitionRule
    ? t.library.refereeScoring
    : isPoomsae
    ? t.library.biomechanicalGeometry
    : t.library.cuesTitle

  const errorsSectionTitle = isHistory
    ? t.library.historiographicalNotes
    : isCompetitionRule
    ? t.library.gamJeomPenalties
    : isPoomsae
    ? t.library.refereeDeductions
    : t.library.errorsTitle

  return (
    <div className="bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white min-h-screen pt-20 sm:pt-24 pb-20 font-sans selection:bg-brand-red selection:text-white transition-colors duration-500 overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 mb-6 flex-wrap">
          <Link href="/library" className="inline-flex min-h-[32px] coarse:min-h-[44px] items-center hover:text-brand-red transition-colors">
            {t.library.heroTitle1} {t.library.heroTitle2}
          </Link>
          <span>/</span>
          <Link
            href={`/library/${item.category}`}
            className="inline-flex min-h-[32px] coarse:min-h-[44px] items-center hover:text-brand-red transition-colors text-brand-red"
          >
            {sectionTitle || item.category}
          </Link>
          <span>/</span>
          <span className="text-zinc-900 dark:text-white min-w-0 break-words">{item.name}</span>
        </div>

        {/* Hero Banner (14px radius) */}
        <div className="p-5 sm:p-12 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl mb-10 relative overflow-hidden">
          {/* The form's floor-pattern glyph as a faint watermark: CSS-generated, so it is decoration, not text. */}
          {isPoomsae && item.diagramSymbol && (
            <div
              aria-hidden="true"
              // Only the symbol: its explanation in brackets was cut off behind the title.
              data-glyph={item.diagramSymbol.split(' (')[0]}
              className="absolute -right-4 -top-6 text-9xl font-black text-zinc-100 dark:text-zinc-800/30 select-none pointer-events-none font-serif opacity-40 before:content-[attr(data-glyph)]"
            />
          )}

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                {item.beltLevel}
              </span>
              {item.danMastery && (
                <BlackBeltStripesBadge
                  stripes={item.danMastery.beltStripes}
                  roman={item.danMastery.beltStripeRoman}
                />
              )}
              <span className="text-[11px] text-zinc-500">{word(item.difficulty)}</span>
              {item.danMastery && (
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20">
                  {t.library.characteristicOfMaster} {item.danMastery.masterCharacteristic}
                </span>
              )}
              {item.taegeukPhilosophy && (
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-brand-red/10 text-brand-red border border-brand-red/20 flex items-center gap-1">
                  <span className="font-serif">{item.taegeukPhilosophy.trigramSymbol}</span>
                  <span>
                    {item.taegeukPhilosophy.trigramName} &bull;{' '}
                    {item.taegeukPhilosophy.naturalElement.split('(')[0].trim()}
                  </span>
                </span>
              )}
              {item.newPoomsaeSpec && (
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20 flex items-center gap-1">
                  <span>{language === 'km' ? `ទម្រង់ទី ${khmerDigits(item.newPoomsaeSpec.formNumber)}` : `Form #${item.newPoomsaeSpec.formNumber}`}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span>{item.newPoomsaeSpec.targetAge.split('(')[0].trim()}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span>{item.newPoomsaeSpec.officialDuration}</span>
                </span>
              )}
            </div>

            <span className="text-sm font-bold text-brand-red block mb-1">
              {item.koreanName} ({item.romanized})
            </span>
            {/* The size follows the screen on phones, so a long word such as "Historiographical" stays inside the card. */}
            <h1 className="text-[clamp(1.25rem,6.6vw,1.75rem)] leading-[1.2] sm:text-5xl font-black uppercase tracking-tight mb-4 break-words text-zinc-900 dark:text-white">
              {item.name}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 font-light leading-relaxed max-w-2xl">
              {item.summary}
            </p>
          </div>
        </div>

        {/* The short answer to the question this page answers, written once in data/searchQuestions.ts. */}
        {answer && <AnswerBox entry={answer} pageTitle={item.name} className="mb-10" />}

        {/* ------------------------------------------------------------------ */}
        {/* KUKKIWON BLACK BELT DAN MASTERY SPECIFICATION (If Dan Poomsae)     */}
        {/* ------------------------------------------------------------------ */}
        {item.danMastery && (
          <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-500/30 relative overflow-hidden">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-500/20 border border-zinc-500/40 flex items-center justify-center text-zinc-600 dark:text-zinc-400 font-bold shrink-0">
                  <Award className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
                      {t.library.danMasterySpec}
                    </span>
                    <BlackBeltStripesBadge
                      stripes={item.danMastery.beltStripes}
                      roman={item.danMastery.beltStripeRoman}
                      compact
                    />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white flex items-center gap-2 flex-wrap">
                    <span>{item.danMastery.danRank}</span>
                    <span className="text-zinc-500 text-sm font-normal">
                      ({item.danMastery.koreanDanRank})
                    </span>
                    <span className="text-zinc-400 dark:text-zinc-500" aria-hidden="true">&bull;</span>
                    <span className="text-zinc-600 dark:text-zinc-400">{item.danMastery.formName}</span>
                    <span className="text-zinc-600 dark:text-zinc-400 text-sm font-serif">
                      ({item.danMastery.koreanFormName})
                    </span>
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-400/10 border border-zinc-400/30 text-zinc-700 dark:text-zinc-300 text-xs font-bold">
                <span>{t.library.characteristicOfMaster}</span>
                <span className="text-zinc-900 dark:text-white underline decoration-zinc-400 font-black tracking-wide uppercase">
                  {item.danMastery.masterCharacteristic}
                </span>
              </div>
            </div>

            {/* Matrix Data Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-zinc-200 dark:border-zinc-800/80 relative z-10">
              {/* Meaning of Name */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {t.library.meaningOfName}
                </span>
                <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                  {item.danMastery.meaningOfName}
                </strong>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug block">
                  {language === 'km'
                    ? `មូលដ្ឋានស្មារតីនៃបច្ចេកទេស Dan របស់ ${item.danMastery.formName}។`
                    : `Forms the spiritual baseline of ${item.danMastery.formName} Dan technique.`}
                </span>
              </div>

              {/* Floor Pattern Symbol */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {say('Floor Pattern (Line)')}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-serif font-black text-zinc-600 dark:text-zinc-400">
                    {item.danMastery.floorPattern}
                  </span>
                  <strong className="text-sm font-bold text-zinc-900 dark:text-white">
                    {item.danMastery.floorPatternName}
                  </strong>
                </div>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug block">
                  {say('Direction in the WT standard.')}
                </span>
              </div>

              {/* Meaning of Symbol */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {say('Meaning of Symbol')}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-serif font-black text-zinc-900 dark:text-white px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700">
                    {item.danMastery.symbol}
                  </span>
                  <strong className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                    {item.danMastery.meaningOfSymbol}
                  </strong>
                </div>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug block">
                  {say('Hanja calligraphy symbolism.')}
                </span>
              </div>

              {/* Belt Stripes Badge & Rank */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {say('Belt Embroidery Stripes')}
                </span>
                <div className="flex items-center gap-2">
                  <BlackBeltStripesBadge
                    stripes={item.danMastery.beltStripes}
                    roman={item.danMastery.beltStripeRoman}
                  />
                  <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    {item.danMastery.danRank}
                  </span>
                </div>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug block">
                  {language === 'km' ? `ស្តង់ដារ Kukkiwon សម្រាប់ ${item.danMastery.danRank}។` : `Kukkiwon standard for ${item.danMastery.danRank}.`}
                </span>
              </div>
            </div>

            {/* Key Yudanja Techniques */}
            {item.danMastery.introducedKeyTechniques && item.danMastery.introducedKeyTechniques.length > 0 && (
              <div className="pt-6 relative z-10 space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold">
                  <Zap className="w-4 h-4" /> {say('Core Yudanja Dan Techniques')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.danMastery.introducedKeyTechniques.map((tech: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAEGEUK COMPREHENSIVE PHILOSOPHY & WANG FLOOR PLAN VISUALIZER      */}
        {/* ------------------------------------------------------------------ */}
        {item.taegeukPhilosophy && (
          <div className="space-y-10 mb-10">
            {/* Animated step-by-step walkthrough (only for forms that have walkthrough geometry) */}
            {walkthrough && (
              <PoomsaeWalkthrough formName={item.name} stepTexts={item.steps} walkthrough={walkthrough} />
            )}

            {/* Visualizer Interactive Floor Plan */}
            <WangFloorPlanVisualizer
              language={language}
              trigramLines={item.taegeukPhilosophy.trigramLines}
              wangFloorPlanLines={item.taegeukPhilosophy.wangFloorPlanLines}
              formName={item.name}
              trigramSymbol={item.taegeukPhilosophy.trigramSymbol}
              elementName={item.taegeukPhilosophy.naturalElement}
            />

            {/* Philosophy & Dialectic Role Banner */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red font-serif font-black text-xl">
                    {item.taegeukPhilosophy.trigramSymbol}
                  </div>
                  <div>
                    <h2 className="text-base font-black uppercase text-zinc-900 dark:text-white">
                      {language === 'km' ? 'ទស្សនវិជ្ជា Trigram៖' : 'Trigram Philosophy:'} {item.taegeukPhilosophy.trigramName} (
                      {item.taegeukPhilosophy.koreanTrigramName})
                    </h2>
                    <span className="text-xs text-brand-red font-bold">
                      {language === 'km' ? 'ធាតុធម្មជាតិ៖' : 'Natural Element:'} {item.taegeukPhilosophy.naturalElement}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {language === 'km' ? 'កម្រិត៖' : 'Rank:'} {item.taegeukPhilosophy.practitionerRank}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
                <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-1.5">
                  <strong className="text-zinc-900 dark:text-white uppercase font-bold block">
                    {say('Core Philosophical Concept')}
                  </strong>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {item.taegeukPhilosophy.coreConcept}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-1.5">
                  <strong className="text-zinc-900 dark:text-white uppercase font-bold block">
                    {say('Dialectic Role & Balance')}
                  </strong>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {item.taegeukPhilosophy.dialecticRole}
                  </p>
                </div>
              </div>

              {/* Introduced Key Techniques Chips */}
              {item.taegeukPhilosophy.introducedKeyTechniques && (
                <div className="pt-2">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold block mb-2">
                    {say('New techniques in this form:')}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.taegeukPhilosophy.introducedKeyTechniques.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 8 WT Performance Pillars & Biomechanical Criteria */}
            {item.taegeukPhilosophy.executionPrinciples && (
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-brand-red font-bold">
                  <Flame className="w-4 h-4" /> {say('8 WT Performance Principles & Criteria')}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {item.taegeukPhilosophy.executionPrinciples.map(labelled).map(({ label, text }, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-1"
                    >
                      {label && <span className="font-bold text-zinc-900 dark:text-white block">{label}</span>}
                      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* KUKKIWON NEW POOMSAE SUITE SPECIFICATION (If New Poomsae)          */}
        {/* ------------------------------------------------------------------ */}
        {item.newPoomsaeSpec && (
          <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-500/30 relative overflow-hidden">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-500/20 border border-zinc-500/40 flex items-center justify-center text-zinc-600 dark:text-zinc-400 font-bold shrink-0">
                  <Award className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
                      {say('New poomsae (for competition)')}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-zinc-500/20 text-zinc-700 dark:text-zinc-300 border border-zinc-500/30">
                      {language === 'km' ? `ទម្រង់ទី ${khmerDigits(item.newPoomsaeSpec.formNumber)}` : `Form #${item.newPoomsaeSpec.formNumber}`}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white flex items-center gap-2 flex-wrap">
                    <span>{item.name}</span>
                    <span className="text-zinc-500 text-sm font-normal">
                      ({item.newPoomsaeSpec.koreanName})
                    </span>
                    <span className="text-zinc-400 dark:text-zinc-500" aria-hidden="true">&bull;</span>
                    <span className="text-zinc-600 dark:text-zinc-400">{item.newPoomsaeSpec.targetAge}</span>
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-400/10 border border-zinc-400/30 text-zinc-700 dark:text-zinc-300 text-xs font-bold">
                <span>{say('Length:')}</span>
                <span className="text-zinc-900 dark:text-white font-black tracking-wide uppercase">
                  {item.newPoomsaeSpec.officialDuration}
                </span>
              </div>
            </div>

            {/* Matrix Data Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-zinc-200 dark:border-zinc-800/80 relative z-10">
              {/* Competition Division */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {say('Target Age Division')}
                </span>
                <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                  {item.newPoomsaeSpec.targetAge}
                </strong>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug block">
                  {say('Designated division in international championships.')}
                </span>
              </div>

              {/* Line Symbol Meaning */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {say('Movement Concept')}
                </span>
                <strong className="text-sm font-bold text-zinc-600 dark:text-zinc-400 block">
                  {item.newPoomsaeSpec.englishConcept}
                </strong>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug block">
                  {item.newPoomsaeSpec.lineSymbolMeaning}
                </span>
              </div>

              {/* Total Movements */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {say('Total Movement Count')}
                </span>
                <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                  {language === 'km' ? `${khmerDigits(item.totalMovements || 20)} ចលនា` : `${item.totalMovements || 20} Movements`}
                </strong>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug block">
                  {say('Judged by the World Taekwondo rules.')}
                </span>
              </div>

              {/* Research Institute Context */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 tracking-wider block">
                  {say('Meaning')}
                </span>
                <p className="text-[13px] text-zinc-700 dark:text-zinc-300 leading-snug">
                  {item.newPoomsaeSpec.officialMeaning}
                </p>
              </div>
            </div>

            {/* Technical Characteristics */}
            <div className="pt-6 relative z-10 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold">
                  <Zap className="w-4 h-4" /> {say('The movements')}
                </div>
                {item.newPoomsaeSpec.technicalCharacteristics?.specialtyFocus && (
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 font-sans">
                    {item.newPoomsaeSpec.technicalCharacteristics.specialtyFocus}
                  </span>
                )}
              </div>

              {item.newPoomsaeSpec.technicalCharacteristics?.signatureKicks &&
                item.newPoomsaeSpec.technicalCharacteristics.signatureKicks.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold block">
                      {say('Signature Kicking Techniques:')}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.newPoomsaeSpec.technicalCharacteristics.signatureKicks.map((kick, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 font-sans flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                          {kick}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {item.newPoomsaeSpec.technicalCharacteristics?.signatureHands &&
                item.newPoomsaeSpec.technicalCharacteristics.signatureHands.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold block">
                      {say('Signature Hand & Blocking Systems:')}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.newPoomsaeSpec.technicalCharacteristics.signatureHands.map((hand, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 font-sans flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                          {hand}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {item.newPoomsaeSpec.etymologyOrigin && (
                <div className="p-3.5 rounded-xl bg-zinc-500/10 border border-zinc-500/20 text-xs text-zinc-700 dark:text-zinc-300 [overflow-wrap:anywhere]">
                  <span className="font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider mr-2">
                    {say('Classical Origin & Etymology:')}
                  </span>
                  {item.newPoomsaeSpec.etymologyOrigin}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Video Demonstration */}
        {safeVideoUrl && (
          <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-base font-black uppercase tracking-tight mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
              <Play className="w-4 h-4 text-brand-red" /> {t.library.videoDemonstration}
            </h2>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-zinc-200 dark:border-zinc-800 shadow-inner">
              <iframe
                src={safeVideoUrl}
                title={item.name}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* HISTORY BLOG EDITORIAL MODE (For history articles) */}
        {/* ------------------------------------------------------------------ */}
        {isHistory ? (
          <div className="mb-10 p-8 sm:p-12 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-brand-red" />
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  {word(item.author || 'Infinity Taekwondo Coaching Team')}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {word(item.publishDate || 'August 2026')}
                </span>
                <span aria-hidden="true">&bull;</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-red" /> {word(item.readTime || '5 min read')}
                </span>
              </div>
            </div>

            {item.meaning && (
              <div className="p-4 rounded-xl bg-brand-red/5 border-l-4 border-brand-red italic text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                {item.meaning}
              </div>
            )}

            {item.blogContent && item.blogContent.length > 0 ? (
              <div lang={bodyLang} className="max-w-[44rem] space-y-4 text-zinc-700 dark:text-zinc-300 font-light leading-relaxed text-sm sm:text-base">
                {item.blogContent.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : null}

            {/* Parts of the article with their own headings, each ending in the pages that say more (links, never copies). */}
            {item.sections && item.sections.length > 0 ? (
              <div lang={bodyLang} className="space-y-8 pt-2">
                {item.sections.map((section, index) => {
                  const headingId = `${item.id}-section-${index}`
                  return (
                    <section key={section.heading} aria-labelledby={headingId}>
                      <h2 id={headingId} className="mb-3 text-lg font-bold leading-snug text-zinc-900 sm:text-xl dark:text-white">
                        {section.heading}
                      </h2>
                      <div className="max-w-[44rem] space-y-3 text-sm font-light leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
                        {section.paragraphs.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>
                      {section.links && section.links.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-0.5">
                          {section.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                prefetch={prefetchFor(link.href)}
                                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-brand-red dark:text-white dark:decoration-zinc-700"
                              >
                                {link.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  )
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ------------------------------------------------------------------ */}
        {/* COMPETITION RULES PDF DOCUMENT EMBED / DOWNLOAD BAR */}
        {/* ------------------------------------------------------------------ */}
        {isCompetitionRule && item.pdfUrl ? (
          <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-brand-red shrink-0" />
              <div>
                <h3 className="text-sm sm:text-base font-black uppercase text-zinc-900 dark:text-white">
                  {say('World Taekwondo Official Competition Rulebook')}
                </h3>
                <span className="text-xs text-zinc-500">
                  {say('Online document preview • PDF format')}
                </span>
              </div>
            </div>

            <a
              href={item.pdfUrl}
              download
              className="px-5 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> {say('Download Official PDF')}
            </a>
          </div>
        ) : null}

        {/* Media & Key Telemetry Grid (Customized by Discipline) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10 items-start">
          <div className={!isHistory && !isCompetitionRule ? 'md:col-span-6' : 'md:col-span-12'}>
            {photo ? (
              <>
                <Image
                  src={photo.src}
                  alt={photo.alt[language]}
                  width={photo.width}
                  height={photo.height}
                  sizes={!isHistory && !isCompetitionRule ? '(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 960px, 100vw'}
                  quality={OPTIMIZER_QUALITY}
                  className="aspect-[4/3] w-full rounded-xl border border-zinc-200 object-cover sm:aspect-video dark:border-zinc-800"
                />
                <PhotoCredit credit={photo.credit} className="mt-3 text-zinc-500 dark:text-zinc-400" />
              </>
            ) : (
              <div className="relative h-72 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                <PhotoOrPlate src={item.image} plateName={item.plate ?? item.koreanName} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs text-zinc-300 font-bold block">
                    {item.koreanName}
                  </span>
                  <span className="text-lg font-black uppercase tracking-tight">{item.name}</span>
                </div>
              </div>
            )}
          </div>

          {!isHistory && !isCompetitionRule && (
            <div className="md:col-span-6 space-y-4">
              {/* Tactical Striking Weapon & Target Surface */}
              {(item.strikingSurface || item.targetArea) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {item.strikingSurface && (
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                      <span className="text-[11px] text-zinc-400 font-bold uppercase block mb-1">
                        {t.library.strikingWeaponLabel}
                      </span>
                      <strong className="text-zinc-900 dark:text-white block font-bold text-sm">
                        {item.strikingSurface}
                      </strong>
                    </div>
                  )}
                  {item.targetArea && (
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                      <span className="text-[11px] text-zinc-400 font-bold uppercase block mb-1">
                        {t.library.targetAnatomyLabel}
                      </span>
                      <strong className="text-zinc-900 dark:text-white block font-bold text-sm">
                        {item.targetArea}
                      </strong>
                    </div>
                  )}
                </div>
              )}

              {/* Traditional Stance Weight Meter */}
              {isStance && item.weightDistribution && (
                <div className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold uppercase">
                    <span className="text-zinc-400">
                      {t.library.rearLeg}: <strong className="text-zinc-500">{rearPercent}%</strong>
                    </span>
                    <span className="text-zinc-400">
                      {t.library.frontLeg}: <strong className="text-zinc-500">{frontPercent}%</strong>
                    </span>
                  </div>
                  <div className="w-full h-3.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex shadow-inner">
                    <div
                      className="h-full bg-zinc-500 transition-all duration-500"
                      style={{ width: `${rearPercent}%` }}
                    />
                    <div
                      className="h-full bg-zinc-500 transition-all duration-500"
                      style={{ width: `${frontPercent}%` }}
                    />
                  </div>
                  <p className="text-[13px] text-zinc-500 text-center">
                    {item.weightDistribution}
                  </p>
                </div>
              )}

              {/* Philosophical Meaning Card */}
              {item.meaning && (
                <div className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red block">
                    {t.library.martialPhilosophy}
                  </span>
                  <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {item.meaning}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Dynamic Step / Timeline / Rules Breakdown Section (14px radius) */}
        {/* A form with a walkthrough already lists its movements there, once. */}
        {!walkthrough && item.steps && item.steps.length > 0 && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-10 mb-10">
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2 text-zinc-900 dark:text-white">
              <StepIcon className="w-5 h-5 text-brand-red" /> {stepSectionTitle}
            </h2>
            <div className="space-y-4">
              {item.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-lg bg-brand-red text-white flex items-center justify-center font-black text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed font-medium">{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Korean Terminology Glossary Section */}
        {item.terminology && item.terminology.length > 0 && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-10 mb-10">
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2 text-zinc-900 dark:text-white">
              <BookOpen className="w-5 h-5 text-brand-red" /> {t.library.glossaryTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {item.terminology.map((term, tIdx) => (
                <div
                  key={tIdx}
                  className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-sm font-bold text-zinc-900 dark:text-white">
                      {term.korean}
                    </strong>
                    {term.category && (
                      <span className="text-xs px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-medium">
                        {term.category}
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-bold text-brand-red">{term.romanized}</div>
                  <p className="text-zinc-600 dark:text-zinc-400 text-[13px]">
                    {term.english}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Master Coaching Tips Section */}
        {item.coachingTips && item.coachingTips.length > 0 && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-10 mb-10">
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2 text-zinc-500">
              <Zap className="w-5 h-5" /> {t.library.coachingTipsTitle}
            </h2>
            <div className="space-y-3">
              {item.coachingTips.map((tip, tipIdx) => (
                <div
                  key={tipIdx}
                  className="p-4 rounded-xl bg-zinc-500/5 dark:bg-zinc-500/10 border border-zinc-500/20 text-xs space-y-1"
                >
                  <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> {language === 'km' ? `គន្លឹះទី ${khmerDigits(tipIdx + 1)}` : `Insight #${tipIdx + 1}`}
                  </div>
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Biomechanical Cues & Common Mistakes (Dynamic headings) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Cues / Evidence */}
          {item.keyDetails && item.keyDetails.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8">
              <h3 className="text-base font-black uppercase tracking-tight mb-4 flex items-center gap-2 text-zinc-500">
                <CheckCircle2 className="w-4 h-4" /> {cuesSectionTitle}
              </h3>
              <div className="space-y-2.5">
                {item.keyDetails.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mistakes / Notes / Infractions */}
          {item.commonMistakes && item.commonMistakes.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8">
              <h3 className="text-base font-black uppercase tracking-tight mb-4 flex items-center gap-2 text-brand-red">
                <XCircle className="w-4 h-4" /> {errorsSectionTitle}
              </h3>
              <div className="space-y-2.5">
                {item.commonMistakes.map((mistake, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <XCircle className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{mistake}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* The questions a visitor is likely to ask next, each linking to the one page that answers it. */}
        {questionLinks && questionLinks.length > 0 && <QuestionLinks links={questionLinks} className="mb-10" />}
        {readNext && readNext.length > 0 && <QuestionLinks links={readNext} heading={READ_NEXT} className="mb-10" />}

        {/* External Reference Link (Automatically hidden if empty) */}
        {item.sourceUrl && (
          <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
            <div>
              <span className="text-[11px] font-bold text-zinc-400 uppercase block mb-0.5">
                {t.library.officialCitation}
              </span>
              <strong className="text-zinc-900 dark:text-white">
                {item.sourceName || item.sourceUrl}
              </strong>
            </div>
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-brand-red hover:text-white text-zinc-800 dark:text-zinc-200 font-bold uppercase transition-colors inline-flex items-center gap-1.5"
            >
              {t.library.visitSource} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* The way to a free class, right after the lesson and before the list of other lessons. */}
        <div className="dark mb-12 p-6 sm:p-12 rounded-2xl bg-zinc-900 text-white border border-brand-red/40 relative overflow-hidden flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block">
              {t.library.inPersonMastery}
            </span>
            <h3 className="text-[clamp(1.125rem,6vw,1.5rem)] leading-tight font-black uppercase break-words">
              {t.library.readyToExplore} {item.name.replace(/\?$/, '')}?
            </h3>
            <p className="text-[13px] sm:text-sm text-zinc-400 leading-relaxed">
              {t.library.leadGenDesc}
            </p>
          </div>

          <Link
            href={FREE_TRIAL_HREF}
            className="px-4 sm:px-8 py-4 rounded-xl bg-brand-red text-white text-center text-xs font-bold uppercase tracking-wider sm:tracking-widest hover:bg-white hover:text-black transition-all sm:whitespace-nowrap"
          >
            {t.library.claimFreeTrial}
          </Link>
        </div>

        {/* Related Techniques / Articles */}
        {relatedItems.length > 0 && (
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-lg font-black uppercase tracking-tight">
                {t.library.moreInDiscipline} {sectionTitle}
              </h3>
              <Link
                href={`/library/${item.category}`}
                className="text-xs font-bold text-brand-red hover:underline flex min-h-[44px] items-center gap-1"
              >
                {t.library.viewFullSectionHub} <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>

            <SafeGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" isolateItems>
              {relatedItems.map((relRaw) => {
                const rel = localizeItem(relRaw)
                return (
                  <Link
                    key={rel.id}
                    href={`/library/${rel.category}/${rel.slug}`}
                    className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-brand-red/60 transition-all flex items-center gap-3 group"
                  >
                    <PhotoOrPlate
                      src={rel.image}
                      plateName={rel.plate ?? rel.koreanName}
                      plateTone="solid"
                      alt=""
                      sizes="48px"
                      className="w-12 h-12 rounded-lg object-cover grayscale group-hover:grayscale-0 transition-all shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[11px] text-zinc-400 block min-w-0 break-words">
                        {rel.koreanName}
                      </span>
                      <strong className="text-xs font-bold text-zinc-900 dark:text-white line-clamp-2 leading-snug group-hover:text-brand-red transition-colors">
                        {rel.name}
                      </strong>
                    </div>
                  </Link>
                )
              })}
            </SafeGrid>
          </div>
        )}
      </div>
    </div>
  )
}
