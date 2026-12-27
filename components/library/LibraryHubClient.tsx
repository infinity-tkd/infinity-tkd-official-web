'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import {
  BookOpen,
  Zap,
  Flame,
  Shield,
  Layers,
  Sparkles,
  Search,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  Target,
  X,
  ChevronRight,
  Award,
  Play,
  Share2,
  ShieldCheck,
  Scale,
  Calendar,
  FileText,
  Download,
  ExternalLink,
  User,
} from 'lucide-react'
import { libraryCategoriesMeta } from '@/data/library/categories'
import type { LibraryCategory, DifficultyLevel, LibraryItem } from '@/data/library/types'
import {
  PoomsaeCard,
  StanceCard,
  KickingCard,
  HandCard,
  AcrobaticCard,
  HistoryCard,
  RuleCard,
  HosinsulCard,
} from '@/components/library/TechniqueDisciplineCards'
import { useLanguage } from '@/context/LanguageContext'
import { useLibraryLocalizer } from '@/components/library/useLibraryLocalizer'
import { khmerDigits } from '@/components/seo/localized'
import { LEVELS_KM, LIBRARY_KM } from '@/data/khmer/library'
import { useKhmer, useKhmerWords } from '@/lib/useKhmer'
import dynamic from 'next/dynamic'

const CompetitionRulesViewer = dynamic(
  () => import('@/components/library/CompetitionRulesViewer').then((mod) => mod.CompetitionRulesViewer),
  { ssr: false }
)
const HistoryChronicleReader = dynamic(
  () => import('@/components/library/HistoryChronicleReader').then((mod) => mod.HistoryChronicleReader),
  { ssr: false }
)
import { SafeGrid } from '@/components/SafeGrid'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { Card3D } from '@/components/ui/Card3D'
import { getSafeVideoEmbedUrl } from '@/lib/videoHelper'
import { pressable, useDialogFocus } from '@/lib/a11y'
import { useEarlySearch } from '@/lib/earlyTyping'

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Zap,
  Flame,
  Shield,
  Layers,
  Sparkles,
  Award,
  ShieldCheck,
  Calendar,
}

let lessons: Promise<readonly LibraryItem[]> | null = null

/** All lessons in full are about 110 KB, so they are fetched when someone opens a card or points at one with a mouse. */
function loadLessons() {
  lessons ??= import('@/data/library').then((library) => library.libraryItems)
  lessons.catch(() => {
    lessons = null // no connection: the next card asks again
  })
  return lessons
}

interface LibraryHubClientProps {
  /** Every lesson, cut down to its card (lib/libraryCards.ts). */
  items: LibraryItem[]
}

/** The library hub UI: discipline tiles, search and the full technique encyclopedia. */
export function LibraryHubClient({ items: libraryItems }: LibraryHubClientProps) {
  const { t, language, localizeList } = useLanguage()
  const say = useKhmer(LIBRARY_KM)
  const word = useKhmerWords(LEVELS_KM)
  const [selectedCategory, setSelectedCategory] = React.useState<LibraryCategory | 'all'>('all')
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<DifficultyLevel | 'all'>('all')
  const [searchQuery, setSearchQuery] = React.useState<string>('')
  const searchBox = useEarlySearch(setSearchQuery)
  const [activeItem, setActiveItem] = React.useState<LibraryItem | null>(null)
  const itemDialogRef = React.useRef<HTMLDivElement>(null)
  useDialogFocus(Boolean(activeItem), itemDialogRef)

  const localizedCategories = React.useMemo(() => {
    return localizeList(libraryCategoriesMeta)
  }, [localizeList])

  const localizeItem = useLibraryLocalizer()
  const localizedItems = React.useMemo(() => libraryItems.map(localizeItem), [libraryItems, localizeItem])
  const modalItem = React.useMemo(() => (activeItem ? localizeItem(activeItem) : null), [activeItem, localizeItem])

  // The dialog opens at once with what the card knows; the steps follow as soon as the full lesson is here. Without a
  // connection it keeps the short version, with the link to the lesson's own page.
  const openLesson = React.useCallback((card: LibraryItem) => {
    setActiveItem(card)
    loadLessons().then(
      (all) => {
        const lesson = all.find((item) => item.id === card.id)
        if (lesson) setActiveItem((open) => (open?.id === card.id ? lesson : open))
      },
      () => undefined
    )
  }, [])

  // Lock body scroll & Escape key listener when modal is open
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItem(null)
      }
    }
    if (activeItem) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeItem])

  // Filter items dynamically by category, difficulty, and search query
  const filteredItems = React.useMemo(() => {
    return localizedItems.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
      const matchesDifficulty =
        selectedDifficulty === 'all' || item.difficulty === selectedDifficulty
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.koreanName.toLowerCase().includes(q) ||
        item.romanized.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.meaning && item.meaning.toLowerCase().includes(q)) ||
        item.keyDetails.some((d) => d.toLowerCase().includes(q))
      return matchesCategory && matchesDifficulty && matchesSearch
    })
  }, [selectedCategory, selectedDifficulty, searchQuery, localizedItems])

  // Video embed url for active modal
  const safeActiveVideoUrl = React.useMemo(() => {
    return activeItem ? getSafeVideoEmbedUrl(activeItem.videoUrl || activeItem.mediaUrl) : null
  }, [activeItem])

  // The ~90 cards are rebuilt only when the list itself changes: opening or closing a technique's dialog must not
  // re-render every card (that made a tap on a card take ~370ms on a slow phone). openLesson is stable.
  const cardGrid = React.useMemo(
    () => (
      <SafeGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" isolateItems>
        {filteredItems.map((item) => {
          if (item.category === 'poomsae') {
            return <PoomsaeCard key={item.id} item={item} onSelect={openLesson} />
          }
          if (item.category === 'stances') {
            return <StanceCard key={item.id} item={item} onSelect={openLesson} />
          }
          if (item.category === 'kicking-fundamentals' || item.category === 'kicking-advanced') {
            return <KickingCard key={item.id} item={item} onSelect={openLesson} />
          }
          if (item.category === 'hand-techniques') {
            return <HandCard key={item.id} item={item} onSelect={openLesson} />
          }
          if (item.category === 'tricking-acrobatics') {
            return <AcrobaticCard key={item.id} item={item} onSelect={openLesson} />
          }
          if (item.category === 'history') {
            return <HistoryCard key={item.id} item={item} onSelect={openLesson} />
          }
          if (item.category === 'competition-rules') {
            return <RuleCard key={item.id} item={item} onSelect={openLesson} />
          }
          if (item.category === 'hosinsul') {
            return <HosinsulCard key={item.id} item={item} onSelect={openLesson} />
          }
          return <PoomsaeCard key={item.id} item={item} onSelect={openLesson} />
        })}
      </SafeGrid>
    ),
    [filteredItems, openLesson]
  )

  return (
    <div className="min-h-screen overflow-x-hidden pt-20 pb-20 sm:pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Banner */}
        <div className="text-center max-w-3xl mx-auto pt-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md">
            <BookOpen className="w-3.5 h-3.5" /> {t.library.badge}
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight mb-3 sm:mb-4 leading-none text-zinc-900 dark:text-white break-words">
            {t.library.heroTitle1} <span className="text-brand-red">{t.library.heroTitle2}</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-6 px-2">
            {t.library.heroSubtitle}
          </p>
        </div>

        {/* -------------------------------------------------------------------- */}
        {/* 9 REARRANGED DISCIPLINE TILES (14px radius, compact) */}
        {/* -------------------------------------------------------------------- */}
        <section className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <span className="type-kicker mb-1 block text-brand-red">
                {t.library.disciplinesBadge.replace('{n}', language === 'km' ? khmerDigits(localizedCategories.length) : String(localizedCategories.length))}
              </span>
              <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                {t.library.disciplinesTitle}
              </h2>
            </div>
            <span className="type-meta">{language === 'km' ? `${khmerDigits(libraryItems.length)} មេរៀន` : `${libraryItems.length} techniques documented`}</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {localizedCategories.map((cat) => {
              const Icon = iconMap[cat.iconName] || BookOpen
              const isSelected = selectedCategory === cat.id
              const count = libraryItems.filter((i) => i.category === cat.id).length
              const toggle = () => setSelectedCategory(isSelected ? 'all' : cat.id)

              return (
                <div
                  key={cat.id}
                  onClick={toggle}
                  className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border bg-white p-4 text-zinc-900 transition-[border-color,transform] duration-300 ease-out-expo sm:p-5 dark:bg-zinc-900/40 dark:text-white ${
                    isSelected
                      ? 'border-brand-red'
                      : 'border-zinc-200 hover:-translate-y-0.5 hover:border-zinc-300 motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:hover:border-zinc-700'
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="rounded-xl bg-zinc-100 p-2.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="type-meta">
                        {language === 'km' ? `${khmerDigits(count)} មេរៀន` : `${count} ${count === 1 ? 'entry' : 'entries'}`}
                      </span>
                    </div>

                    <span className="type-hangul mb-0.5 block text-zinc-500">{cat.koreanTitle}</span>
                    <h3 className="text-base font-black uppercase tracking-tight">
                      {/* Real control for keyboard / screen readers; the tile handles mouse clicks. */}
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={(e) => {
                          e.stopPropagation()
                          toggle()
                        }}
                        className="text-left uppercase focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                      >
                        {cat.title}
                      </button>
                    </h3>
                    <p className="type-body-sm mt-1.5 line-clamp-2">{cat.description}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-semibold dark:border-zinc-800/80">
                    <span className={isSelected ? 'text-brand-red' : 'text-zinc-500 dark:text-zinc-400'}>
                      {isSelected ? say('Showing below') : say('Filter list')}
                    </span>
                    <Link
                      href={`/library/${cat.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-[32px] coarse:min-h-[44px] items-center gap-1 text-brand-red transition-opacity hover:opacity-80"
                    >
                      {say('Open hub')} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* -------------------------------------------------------------------- */}
        {/* TECHNIQUE ENCYCLOPEDIA & COMPACT CARDS GRID */}
        {/* -------------------------------------------------------------------- */}
        <section className="mb-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                {t.library.encyclopediaTitle1} <span className="text-brand-red">{t.library.encyclopediaTitle2}</span>
              </h2>
              <p className="type-meta mt-1">
                {language === 'km'
                  ? `បង្ហាញ ${khmerDigits(filteredItems.length)} ក្នុងចំណោម ${khmerDigits(libraryItems.length)} មេរៀន`
                  : `Showing ${filteredItems.length} of ${libraryItems.length} techniques`}
              </p>
            </div>

            {/* Controls: Search, Category & Difficulty Pills */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {/* Search Box */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  ref={searchBox}
                  type="text"
                  placeholder={t.library.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={say('Search curriculum encyclopedia')}
                  className="w-full sm:w-56 pl-9 pr-3 py-2 text-base lg:text-sm min-h-[44px] rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>

              {/* Difficulty Filter Dropdown / Pills */}
              <div className="flex flex-wrap gap-1">
                {(['all', 'Beginner', 'Intermediate', 'Advanced', 'Elite'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    aria-pressed={selectedDifficulty === diff}
                    className={`type-label min-h-[36px] rounded-lg border px-3 py-1.5 transition-colors duration-200 cursor-pointer ${
                      selectedDifficulty === diff
                        ? 'border-brand-red bg-brand-red text-white'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                    }`}
                  >
                    {diff === 'all' ? t.library.allRanks : word(diff)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dedicated Section Showcases for History & Competition Rules */}
          {selectedCategory === 'competition-rules' && (
            <div className="mb-10 animate-fade-in">
              <CompetitionRulesViewer />
            </div>
          )}

          {selectedCategory === 'history' && (
            <div className="mb-10 animate-fade-in">
              <HistoryChronicleReader />
            </div>
          )}

          {/* Compact Cards Grid (3-4 columns) */}
          {filteredItems.length > 0 ? (
            <div onPointerEnter={(event) => event.pointerType === 'mouse' && loadLessons().catch(() => undefined)}>{cardGrid}</div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 max-w-xl mx-auto">
              <Search className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
              <h4 className="text-base font-bold text-zinc-900 dark:text-white mb-1">{say('No Entries Found')}</h4>
              <p className="text-[13px] text-zinc-500 mb-4">{say('No curriculum records match your query.')}</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                  setSelectedDifficulty('all')
                }}
                className="px-4 py-2 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors inline-flex min-h-[44px] items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {say('Reset Filters')}
              </button>
            </div>
          )}
        </section>
      </div>

      {/* ==================================================================== */}
      {/* UNIQUE DISPLAY MODAL (Tailored by Discipline: Blog / Rules / Tutorial / Poomsae) */}
      {/* ==================================================================== */}
      {/* UNIQUE DISPLAY MODAL (Responsive Sheet on Mobile, Centered on Desktop) */}
      {/* ==================================================================== */}
      {activeItem && modalItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fade-in"
          onClick={() => setActiveItem(null)}
          ref={itemDialogRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-labelledby="library-modal-title"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl" />

          <div
            className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 shadow-2xl rounded-t-2xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden max-h-[92dvh] flex flex-col z-10 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Media Frame */}
            <div className="relative h-56 sm:h-64 short:h-28 w-full overflow-hidden shrink-0">
              <PhotoOrPlate src={modalItem.image} plateName={modalItem.plate ?? modalItem.koreanName} alt={modalItem.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Action Buttons (Close) */}
              <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                <button
                  onClick={() => setActiveItem(null)}
                  className="p-2.5 rounded-xl bg-black/60 text-white hover:bg-brand-red transition-colors backdrop-blur-md cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label={say('Close modal')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title & Korean Subtitle */}
              <div className="absolute bottom-4 left-4 right-4 z-20 short:right-20">
                <span className="text-xs text-brand-red font-bold block mb-0.5">
                  {modalItem.koreanName} &bull; {modalItem.beltLevel}
                </span>
                <h3 id="library-modal-title" className="text-xl sm:text-2xl md:text-3xl short:text-xl font-black uppercase text-white tracking-tight leading-tight">
                  {modalItem.name}
                </h3>
              </div>
            </div>

            {/* Modal Body Container with Scroll */}
            <div className="p-5 sm:p-8 overflow-y-auto space-y-6 touch-scroll text-xs sm:text-sm">
              {/* -------------------------------------------------------------- */}
              {/* 1. YOUTUBE / VIDEO PLAYER EMBED (Automatically hidden if no link) */}
              {/* -------------------------------------------------------------- */}
              {safeActiveVideoUrl && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                    <Play className="w-3 h-3 text-brand-red" /> {t.library.videoDemonstration}
                  </h4>
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-zinc-200 dark:border-zinc-800 shadow-inner">
                    <iframe
                      src={safeActiveVideoUrl}
                      title={modalItem.name}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------- */}
              {/* 2. STYLE A: HISTORY BLOG FORMAT (Articles, Quotes, Citations) */}
              {/* -------------------------------------------------------------- */}
              {modalItem.category === 'history' ? (
                <div className="space-y-5">
                  {/* Blog Header Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-brand-red" />
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">
                        {word(modalItem.author || 'Infinity Taekwondo Coaching Team')}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>{word(modalItem.publishDate || 'August 2026')}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-brand-red" /> {word(modalItem.readTime || '5 min read')}
                      </span>
                    </div>
                  </div>

                  {/* Summary / Overview */}
                  <div className="p-4 rounded-xl bg-brand-red/5 border-l-4 border-brand-red italic text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm">
                    {modalItem.summary}
                  </div>

                  {/* Blog Article Paragraphs (if provided) */}
                  {modalItem.blogContent && modalItem.blogContent.length > 0 ? (
                    <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {modalItem.blogContent.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}

                  {/* Historical Milestones */}
                  {modalItem.steps && modalItem.steps.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                        {t.library.chronologicalMilestones}
                      </h4>
                      {modalItem.steps.map((step, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-xs"
                        >
                          <span className="font-bold text-brand-red mt-0.5">{i + 1}.</span>
                          <span className="text-zinc-800 dark:text-zinc-200">{step}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : null}

              {/* -------------------------------------------------------------- */}
              {/* 3. STYLE B: COMPETITION RULES FORMAT (PDF Viewer & Scoring) */}
              {/* -------------------------------------------------------------- */}
              {modalItem.category === 'competition-rules' ? (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-zinc-500/5 border-l-4 border-zinc-500 text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm">
                    {modalItem.summary}
                  </div>

                  {/* PDF Document Preview & Download Bar (Automatically hidden if no pdfUrl) */}
                  {modalItem.pdfUrl && (
                    <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-brand-red" />
                        <div>
                          <h5 className="text-xs font-bold text-zinc-900 dark:text-white">
                            {t.library.officialCitation}
                          </h5>
                          <span className="text-[11px] text-zinc-400">
                            {t.library.officialStandards}
                          </span>
                        </div>
                      </div>
                      <a
                        href={modalItem.pdfUrl}
                        download
                        className="px-3 py-1.5 rounded-lg bg-brand-red text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" /> {say('Download PDF')}
                      </a>
                    </div>
                  )}

                  {/* Scoring Rules Breakdown */}
                  {modalItem.steps && modalItem.steps.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                        {t.library.rulebookProtocols}
                      </h4>
                      {modalItem.steps.map((step, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                          <span className="text-zinc-800 dark:text-zinc-200 font-medium">{step}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : null}

              {/* -------------------------------------------------------------- */}
              {/* 4. STYLE C: POOMSAE UNIQUE MASTER FORMAT (Trigram & Step Rhythm) */}
              {/* -------------------------------------------------------------- */}
              {modalItem.category === 'poomsae' ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    {modalItem.diagramSymbol && (
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center">
                        <span className="text-[11px] text-zinc-400 font-bold uppercase block mb-1">
                          {say('Trigram / Symbol')}
                        </span>
                        <span className="text-2xl font-serif font-black text-brand-red">
                          {modalItem.diagramSymbol}
                        </span>
                      </div>
                    )}
                    <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center">
                      <span className="text-[11px] text-zinc-400 font-bold uppercase block mb-1">
                        {t.library.totalSteps}
                      </span>
                      <span className="text-xl font-bold text-zinc-900 dark:text-white">
                        {language === 'km' ? `${khmerDigits(modalItem.totalMovements || 18)} ចលនា` : `${modalItem.totalMovements || 18} ${t.library.step}s`}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center col-span-2 sm:col-span-1">
                      <span className="text-[11px] text-zinc-400 font-bold uppercase block mb-1">
                        {t.library.beltLevel}
                      </span>
                      <span className="text-xs font-bold text-brand-red">
                        {modalItem.beltLevel}
                      </span>
                    </div>
                  </div>

                  {modalItem.meaning && (
                    <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                        {t.library.martialPhilosophy}
                      </span>
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {modalItem.meaning}
                      </p>
                    </div>
                  )}

                  {/* Execution Steps */}
                  {modalItem.steps && modalItem.steps.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                        {t.library.poomsaeSequence}
                      </h4>
                      {modalItem.steps.map((step, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-xs"
                        >
                          <span className="w-5 h-5 rounded-lg bg-brand-red text-white flex items-center justify-center font-black text-[11px] shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-zinc-800 dark:text-zinc-200 font-medium">{step}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : null}

              {/* -------------------------------------------------------------- */}
              {/* 5. STYLE D: TUTORIAL STYLE (Hosinsul, Kicks, Stances, Hand, Tricking) */}
              {/* -------------------------------------------------------------- */}
              {modalItem.category !== 'history' &&
              modalItem.category !== 'competition-rules' &&
              modalItem.category !== 'poomsae' ? (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {modalItem.summary}
                  </div>

                  {/* Striking Surface / Target Area Pills */}
                  {(modalItem.strikingSurface || modalItem.targetArea) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {modalItem.strikingSurface && (
                        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                          <span className="text-[11px] text-zinc-400 font-bold uppercase block mb-1">
                            {t.library.strikingWeaponLabel}
                          </span>
                          <strong className="text-zinc-900 dark:text-white">
                            {modalItem.strikingSurface}
                          </strong>
                        </div>
                      )}
                      {modalItem.targetArea && (
                        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                          <span className="text-[11px] text-zinc-400 font-bold uppercase block mb-1">
                            {t.library.targetAnatomyLabel}
                          </span>
                          <strong className="text-zinc-900 dark:text-white">
                            {modalItem.targetArea}
                          </strong>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step by step tutorial instructions */}
                  {modalItem.steps && modalItem.steps.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                        {t.library.stepByStepTutorial}
                      </h4>
                      {modalItem.steps.map((step, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-xs"
                        >
                          <span className="w-5 h-5 rounded-lg bg-brand-red text-white flex items-center justify-center font-black text-[11px] shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-zinc-800 dark:text-zinc-200 font-medium">{step}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : null}

              {/* -------------------------------------------------------------- */}
              {/* COMMON MISTAKES & KEY DETAILS (Shared by all technique types) */}
              {/* -------------------------------------------------------------- */}
              {modalItem.keyDetails && modalItem.keyDetails.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2">
                    {t.library.cuesTitle}
                  </h4>
                  <div className="space-y-1.5">
                    {modalItem.keyDetails.map((det, i) => (
                      <div key={i} className="flex items-start gap-2 text-zinc-600 dark:text-zinc-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                        <span>{det}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {modalItem.commonMistakes && modalItem.commonMistakes.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2">
                    {t.library.errorsTitle}
                  </h4>
                  <div className="space-y-1.5">
                    {modalItem.commonMistakes.map((mistake, i) => (
                      <div key={i} className="flex items-start gap-2 text-zinc-600 dark:text-zinc-400">
                        <XCircle className="w-3.5 h-3.5 text-brand-red shrink-0 mt-0.5" />
                        <span>{mistake}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------- */}
              {/* EXTERNAL REFERENCE SOURCE LINK (Automatically hidden if no link) */}
              {/* -------------------------------------------------------------- */}
              {modalItem.sourceUrl && (
                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <div className="min-w-0 pr-2">
                    <span className="text-[11px] text-zinc-400 font-bold uppercase block">
                      {t.library.officialCitation}
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-white min-w-0 break-words block">
                      {modalItem.sourceName || modalItem.sourceUrl}
                    </span>
                  </div>
                  <a
                    href={modalItem.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-brand-red hover:text-white transition-colors shrink-0 inline-flex items-center gap-1 font-bold coarse:min-h-[44px]"
                  >
                    {t.library.visitSource} <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              {/* Footer Actions */}
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <span className="text-[11px] text-zinc-400">ID: {modalItem.id}</span>
                <Link
                  href={`/library/${modalItem.category}/${modalItem.slug}`}
                  className="px-4 py-2 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors inline-flex items-center gap-1.5 coarse:min-h-[44px]"
                >
                  {t.library.dedicatedPage} <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
