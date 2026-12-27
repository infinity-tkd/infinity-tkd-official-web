'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import {
  Layers,
  Sparkles,
  Award,
  Clock,
  Target,
  Compass,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Search,
  BookOpen,
  Zap,
  Flame,
  Shield,
  Eye,
  Info,
  Maximize2,
  X,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  Table,
  Footprints,
  Volume2,
  Timer,
  Play,
  RotateCcw,
  SlidersHorizontal,
  FileSpreadsheet,
  Check,
  ArrowRight,
  HelpCircle,
} from 'lucide-react'
import type { LibraryItem } from '@/data/library'
import { useLanguage } from '@/context/LanguageContext'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { buttonStyles } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { useDialogFocus } from '@/lib/a11y'
import { useEarlySearch } from '@/lib/earlyTyping'
import {
  poomsaeI18n,
  getLocalizedSeriesConfig,
  getPoomsaeFoundations,
  getLocalizedWhatIsTaegeuk,
  getYudanjaGuide,
  getLocalizedBlackBeltDossier,
  decoratePoomsaeItem,
  type PoomsaeSeriesKey,
  type SeriesInfo,
} from '@/data/library/poomsae/poomsaeTranslations'
import {
  WangFloorPlanVisualizer,
  ClockCompassDial,
} from './WangFloorPlanVisualizer'

interface PoomsaeMasterExplorerProps {
  items: LibraryItem[]
}

type MasterSectionTab = 'catalog' | 'foundations' | 'taegeuk' | 'yudanja'
type ViewLayoutMode = 'grid' | 'matrix' | 'lines'

// Trigram Lines Component for Visual Render
function TrigramVisualLines({ lines, color = '#EF2F38' }: { lines: [boolean, boolean, boolean]; color?: string }) {
  return (
    <div className="flex flex-col gap-1 w-10 py-1 select-none">
      {lines.map((isSolid, idx) =>
        isSolid ? (
          <div
            key={idx}
            className="w-full h-1.5 rounded-sm"
            style={{ backgroundColor: color }}
          />
        ) : (
          <div key={idx} className="flex gap-1.5 w-full h-1.5">
            <div className="flex-1 rounded-sm" style={{ backgroundColor: color }} />
            <div className="flex-1 rounded-sm" style={{ backgroundColor: color }} />
          </div>
        )
      )}
    </div>
  )
}

import { BlackBeltStripesBadge } from './BlackBeltStripesBadge'
export { BlackBeltStripesBadge }

/** Kukkiwon New Poomsae: the ten forms grouped by competition age division. */
const NEW_POOMSAE_DIVISIONS = [
  {
    age: '18세 미만 (Under 18)',
    forms: 'Forms 1–2',
    names: '힘차리 (105s) • 야망 (85s)',
    desc: 'Explosive challenge & global ambition. Features 540° jumping back whip kicks, skipping kicks, and fast Kyorugi combinations.',
  },
  {
    age: '18~30세 (Ages 18–30)',
    forms: 'Forms 3–5',
    names: '새별 (90s) • 나르샤 (90-95s) • 비각 (80s)',
    desc: 'For adults. A star-shaped diagram, the 720° tornado kick, a run of flying kicks (Baekgisintongbigakssul) and foot blocks.',
  },
  {
    age: '30~40대 (Ages 30–49)',
    forms: 'Forms 6–7',
    names: '어울림 (80s) • 새아라 (90s)',
    desc: 'Harmonious fellowship (Sangsaeng) & new ocean of wisdom. Circular parries, rolling tidal power, and diaphragmatic breath resonance.',
  },
  {
    age: '50~60대 (Ages 50+)',
    forms: 'Forms 8–10',
    names: '한솔 (70s) • 나래 (100s) • 온누리 (100s)',
    desc: 'Evergreen Geumgang pine integrity, soaring wings, and Hongik Ingan universal peace. Spinal verticality, Naegong, and 4-direction harmony.',
  },
]

/** Small neutral tag used on the pattern cards. */
function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="max-w-full min-w-0 break-words rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
      {children}
    </span>
  )
}

interface ErrorBoundaryProps {
  children: React.ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

export class PoomsaeErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('PoomsaeMasterExplorer caught runtime error:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 sm:p-12 rounded-2xl bg-white dark:bg-zinc-900 border border-brand-red/30 shadow-xl text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-black uppercase text-zinc-900 dark:text-white">
              This part of the library did not load
            </h3>
            <p className="text-xs text-zinc-500 max-w-md mx-auto leading-relaxed">
              {this.state.error?.message || 'An unexpected rendering error occurred. You can safely restore the explorer view.'}
            </p>
          </div>
          <button
            onClick={this.handleReset}
            className="px-4 py-2 rounded-xl bg-brand-red text-white text-xs font-bold uppercase hover:bg-brand-red/90 transition-all cursor-pointer shadow-sm"
          >
            Reset Explorer View
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export function PoomsaeMasterExplorer({ items }: PoomsaeMasterExplorerProps) {
  return (
    <PoomsaeErrorBoundary>
      <PoomsaeMasterExplorerInner items={items} />
    </PoomsaeErrorBoundary>
  )
}

function PoomsaeMasterExplorerInner({ items }: PoomsaeMasterExplorerProps) {
  const { language } = useLanguage()
  const pt = poomsaeI18n[language] || poomsaeI18n.en

  // Master Section Navigation
  const [activeMasterTab, setActiveMasterTab] = React.useState<MasterSectionTab>('catalog')

  // Yudanja Dan Mastery View Mode: Table vs Cards
  const [danViewMode, setDanViewMode] = React.useState<'table' | 'cards'>('table')

  // Taegeuk Specialized State
  const [selectedWangFormId, setSelectedWangFormId] = React.useState<string>('taegeuk-1')
  const [palgweViewMode, setPalgweViewMode] = React.useState<'table' | 'cards'>('table')

  // Catalog Internal State
  const [activeSeries, setActiveSeries] = React.useState<PoomsaeSeriesKey>('taegeuk')
  const [viewLayout, setViewLayout] = React.useState<ViewLayoutMode>('grid')
  const [subFilter, setSubFilter] = React.useState<string>('all')
  const [searchQuery, setSearchQuery] = React.useState('')
  const searchBox = useEarlySearch(setSearchQuery)
  const [selectedPoomsae, setSelectedPoomsae] = React.useState<LibraryItem | null>(null)
  const dossierDialogRef = React.useRef<HTMLDivElement>(null)
  useDialogFocus(Boolean(selectedPoomsae), dossierDialogRef)

  // Stepper state inside Modal
  const [stepViewMode, setStepViewMode] = React.useState<'list' | 'stepper'>('list')
  const [currentStepIndex, setCurrentStepIndex] = React.useState<number>(0)

  // Localized Datasets
  const seriesConfig = React.useMemo(() => getLocalizedSeriesConfig(language), [language])
  const foundationsData = React.useMemo(() => getPoomsaeFoundations(language), [language])
  const whatIsTaegeukData = React.useMemo(() => getLocalizedWhatIsTaegeuk(language), [language])
  const yudanjaGuideData = React.useMemo(() => getYudanjaGuide(language), [language])
  const blackBeltDossierData = React.useMemo(() => getLocalizedBlackBeltDossier(language), [language])

  // Active form for Wang Floor Plan Interactive Visualizer
  const activeWangItem = React.useMemo(() => {
    return items.find((i) => i.id === selectedWangFormId) || items.find((i) => i.id === 'taegeuk-1')
  }, [items, selectedWangFormId])

  // Reset sub-filter on series change
  React.useEffect(() => {
    setSubFilter('all')
  }, [activeSeries])

  // Reset step index and modal sub-tab on poomsae select
  React.useEffect(() => {
    setCurrentStepIndex(0)
    setStepViewMode('list')
  }, [selectedPoomsae])

  // Filtered items in Catalog
  const filteredItems = React.useMemo(() => {
    return items
      .filter((item) => {
        if (item.poomsaeSeries !== activeSeries) return false

        if (subFilter !== 'all') {
          if (activeSeries === 'taegeuk') {
            if (subFilter === 'beginner' && item.difficulty !== 'Beginner') return false
            if (subFilter === 'intermediate' && item.difficulty !== 'Intermediate') return false
            if (subFilter === 'advanced' && item.difficulty !== 'Advanced') return false
          } else if (activeSeries === 'high-dan') {
            if (subFilter === '1-3-dan' && !['koryo', 'keumgang', 'taebaek'].includes(item.id)) return false
            if (subFilter === '4-6-dan' && !['pyongwon', 'sipjin', 'jitae'].includes(item.id)) return false
            if (subFilter === '7-9-dan' && !['cheonkwon', 'hansu', 'ilyeo'].includes(item.id)) return false
          } else if (activeSeries === 'new-poomsae') {
            if (subFilter === 'under-18' && !['himchari', 'yamang'].includes(item.id)) return false
            if (subFilter === '18-30' && !['saebyeol', 'nareusya', 'bigak'].includes(item.id)) return false
            if (subFilter === '30-49' && !['eoullim', 'saeara'].includes(item.id)) return false
            if (subFilter === '50-plus' && !['hansol', 'narae', 'onnuri'].includes(item.id)) return false
          }
        }

        if (!searchQuery.trim()) return true
        const q = searchQuery.toLowerCase()
        return (
          item.name.toLowerCase().includes(q) ||
          item.koreanName.toLowerCase().includes(q) ||
          (item.trigramSymbol && item.trigramSymbol.toLowerCase().includes(q)) ||
          (item.trigramHanja && item.trigramHanja.toLowerCase().includes(q)) ||
          (item.yinyangElement && item.yinyangElement.toLowerCase().includes(q)) ||
          (item.meaning && item.meaning.toLowerCase().includes(q)) ||
          (item.beltLevel && item.beltLevel.toLowerCase().includes(q)) ||
          (item.targetAgeDivision && item.targetAgeDivision.toLowerCase().includes(q))
        )
      })
      .map((item) => decoratePoomsaeItem(item, language))
  }, [items, activeSeries, subFilter, searchQuery, language])

  // Counts per series
  const counts = React.useMemo(() => {
    return {
      taegeuk: items.filter((i) => i.poomsaeSeries === 'taegeuk').length,
      'high-dan': items.filter((i) => i.poomsaeSeries === 'high-dan').length,
      'new-poomsae': items.filter((i) => i.poomsaeSeries === 'new-poomsae').length,
    }
  }, [items])

  const currentSeriesInfo = seriesConfig[activeSeries]

  // Modal navigation: through the forms listed on the page, or, for a form opened from elsewhere (a Dan card), through
  // the forms of its own series.
  const modalItems = React.useMemo(() => {
    if (!selectedPoomsae || filteredItems.some((i) => i.id === selectedPoomsae.id)) return filteredItems
    return items.filter((i) => i.poomsaeSeries === selectedPoomsae.poomsaeSeries)
  }, [selectedPoomsae, filteredItems, items])
  const currentModalIndex = selectedPoomsae ? modalItems.findIndex((i) => i.id === selectedPoomsae.id) : -1

  const handleNextPoomsae = React.useCallback(() => {
    if (currentModalIndex >= 0 && currentModalIndex < modalItems.length - 1) {
      setSelectedPoomsae(modalItems[currentModalIndex + 1])
    }
  }, [currentModalIndex, modalItems])

  const handlePrevPoomsae = React.useCallback(() => {
    if (currentModalIndex > 0) {
      setSelectedPoomsae(modalItems[currentModalIndex - 1])
    }
  }, [currentModalIndex, modalItems])

  // Combined Black Belt Dan Mastery cards (consolidates floor patterns & technical dossiers with zero duplicates)
  const combinedYudanjaCards = React.useMemo(() => {
    const idMap: Record<number, string> = {
      0: 'koryo',
      1: 'keumgang',
      2: 'taebaek',
      3: 'pyongwon',
      4: 'sipjin',
      5: 'jitae',
      6: 'cheonkwon',
      7: 'hansu',
      8: 'ilyeo',
    }
    return yudanjaGuideData.floorPatterns.map((fp, idx) => {
      const dossier = blackBeltDossierData?.[idx]
      return {
        ...fp,
        targetId: idMap[idx] || 'koryo',
        philosophicalEssence: dossier?.philosophicalEssence,
        keyTechniques: dossier?.keyTechniques,
        historicalCorrectionNote: dossier?.historicalCorrectionNote,
      }
    })
  }, [yudanjaGuideData, blackBeltDossierData])

  // Body scroll lock & Keyboard navigation listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPoomsae(null)
      } else if (e.key === 'ArrowLeft' && !e.altKey && !e.ctrlKey) {
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          handlePrevPoomsae()
        }
      } else if (e.key === 'ArrowRight' && !e.altKey && !e.ctrlKey) {
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          handleNextPoomsae()
        }
      }
    }
    if (selectedPoomsae) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedPoomsae, handleNextPoomsae, handlePrevPoomsae])

  // Find counterpart form for Taegeuk duality
  const getTaegeukCounterpart = (poomsaeId: string) => {
    const map: Record<string, string> = {
      'taegeuk-1': 'taegeuk-8',
      'taegeuk-8': 'taegeuk-1',
      'taegeuk-2': 'taegeuk-7',
      'taegeuk-7': 'taegeuk-2',
      'taegeuk-3': 'taegeuk-6',
      'taegeuk-6': 'taegeuk-3',
      'taegeuk-4': 'taegeuk-5',
      'taegeuk-5': 'taegeuk-4',
    }
    const counterpartId = map[poomsaeId]
    if (!counterpartId) return null
    return items.find((i) => i.id === counterpartId) || null
  }

  // Defensive helpers for selectedPoomsae
  const steps = React.useMemo(() => selectedPoomsae?.steps || [], [selectedPoomsae])
  const totalSteps = steps.length
  const hasSteps = totalSteps > 0
  const safeStepIndex = totalSteps > 0 ? Math.min(Math.max(0, currentStepIndex), totalSteps - 1) : 0
  const currentStepText = steps[safeStepIndex] || ''
  const isCurrentStepKihap = (currentStepText || '').toLowerCase().includes('kihap')
  const stepProgressPercent = totalSteps > 0 ? Math.round(((safeStepIndex + 1) / totalSteps) * 100) : 0

  const terminologyList = React.useMemo(() => selectedPoomsae?.terminology || [], [selectedPoomsae])
  const coachingTipsList = React.useMemo(() => selectedPoomsae?.coachingTips || [], [selectedPoomsae])
  const keyDetailsList = React.useMemo(() => selectedPoomsae?.keyDetails || [], [selectedPoomsae])
  const commonMistakesList = React.useMemo(() => selectedPoomsae?.commonMistakes || [], [selectedPoomsae])

  // Section switcher. Changing section from deep inside a long one brings the new section's top into view.
  const sectionPanelRef = React.useRef<HTMLDivElement>(null)
  const sectionTabs: { key: MasterSectionTab; title: string; icon: React.ElementType }[] = [
    { key: 'catalog', title: pt.catalogTab, icon: Layers },
    { key: 'foundations', title: pt.foundationsTab, icon: BookOpen },
    { key: 'taegeuk', title: pt.taegeukTab, icon: Sparkles },
    { key: 'yudanja', title: pt.yudanjaTab, icon: Award },
  ]
  const selectSection = (tab: MasterSectionTab) => {
    setActiveMasterTab(tab)
    setSelectedPoomsae(null)
    const panel = sectionPanelRef.current
    if (panel && panel.getBoundingClientRect().top < 150) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      panel.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <div className="space-y-8">
      {/* ==================================================================== */}
      {/* SECTION SWITCHER: one row of tabs that stays under the navbar while reading */}
      {/* ==================================================================== */}
      <div className="sticky-under-header z-30 -mx-4 bg-white/90 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 dark:bg-black/85">
        <div className="flex justify-center">
          <SegmentedControl
            semantics="tabs"
            idBase="poomsae-section"
            label="Poomsae library sections"
            value={activeMasterTab}
            onChange={selectSection}
            scrollable
            options={sectionTabs.map(({ key, title, icon: TabIcon }) => ({
              value: key,
              label: (
                <>
                  <TabIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{title}</span>
                </>
              ),
            }))}
          />
        </div>
      </div>

      <div
        ref={sectionPanelRef}
        id="poomsae-section-panel"
        role="tabpanel"
        aria-labelledby={`poomsae-section-tab-${activeMasterTab}`}
        className="scroll-mt-[4.5rem] sm:scroll-mt-[5.5rem]"
      >
      {/* ==================================================================== */}
      {/* SECTION 1: POOMSAE CATALOG (ALL 27 PATTERNS) */}
      {/* ==================================================================== */}
      {activeMasterTab === 'catalog' && (
        <div className="animate-fade-in space-y-8">
          {/* Series and search */}
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SegmentedControl
              label="Poomsae series"
              value={activeSeries}
              onChange={(key) => {
                setActiveSeries(key)
                setSelectedPoomsae(null)
              }}
              scrollable
              options={(['taegeuk', 'high-dan', 'new-poomsae'] as PoomsaeSeriesKey[]).map((key) => ({
                value: key,
                label: (
                  <>
                    <span>{seriesConfig[key].title}</span>
                    <span className="font-normal tracking-normal">{counts[key]}</span>
                  </>
                ),
              }))}
            />

            <div className="relative w-full xl:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
              <input
                ref={searchBox}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pt.searchPlaceholder}
                aria-label={pt.searchPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-16 text-base text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none lg:text-sm dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-white dark:focus:border-zinc-600"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-1.5 top-1/2 min-h-[36px] coarse:min-h-[44px] -translate-y-1/2 cursor-pointer rounded-lg px-2.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* The chosen series */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              {currentSeriesInfo.title} · {currentSeriesInfo.koreanTitle}
            </p>
            <h2 className="mt-2 max-w-3xl text-2xl font-black uppercase tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
              {currentSeriesInfo.subtitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {currentSeriesInfo.description}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-zinc-200 py-5 lg:grid-cols-4 dark:border-zinc-800">
              {[
                ['Curriculum Depth', `${filteredItems.length} Forms Listed`],
                [pt.targetDivisionLabel, currentSeriesInfo.targetDivision],
                [pt.governingStandardLabel, 'Kukkiwon & WT'],
                [pt.scoringMetricLabel, 'Accuracy 4.0 + Presentation 6.0'],
              ].map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Filters and layout */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={pt.filterLabel}>
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" /> {pt.filterLabel}
              </span>
              {currentSeriesInfo.filterOptions.map((opt) => {
                const isSelected = subFilter === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSubFilter(opt.value)}
                    aria-pressed={isSelected}
                    className={cn(
                      'min-h-[36px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                      isSelected
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900'
                        : 'border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white'
                    )}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            <SegmentedControl
              label="Catalog layout"
              value={viewLayout}
              onChange={setViewLayout}
              scrollable
              className="self-start md:self-auto"
              options={[
                {
                  value: 'grid',
                  label: (
                    <>
                      <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" /> {pt.viewCards}
                    </>
                  ),
                },
                {
                  value: 'matrix',
                  label: (
                    <>
                      <Table className="h-3.5 w-3.5" aria-hidden="true" /> {pt.viewMatrix}
                    </>
                  ),
                },
                {
                  value: 'lines',
                  label: (
                    <>
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" /> {pt.viewLines}
                    </>
                  ),
                },
              ]}
            />
          </div>

          {/* New Poomsae: the four age divisions at a glance */}
          {activeSeries === 'new-poomsae' && (
            <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="max-w-2xl">
                  <h3 className="text-base font-black uppercase tracking-tight text-zinc-900 sm:text-lg dark:text-white">
                    The ten new poomsae (새 품새)
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Official 10-pattern competition &amp; master patterns categorized by physiological age division, geometry, and
                    performance duration.
                  </p>
                </div>
                <p className="shrink-0 text-xs font-semibold text-zinc-500">4 Age Divisions · Durations: 70s–105s</p>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {NEW_POOMSAE_DIVISIONS.map((division) => (
                  <div
                    key={division.age}
                    className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-zinc-500">
                      <span className="uppercase tracking-wider">{division.age}</span>
                      <span>{division.forms}</span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-zinc-900 dark:text-white">{division.names}</p>
                    <p className="mt-1.5 text-sm leading-snug text-zinc-600 dark:text-zinc-400">{division.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* VIEW 1: CARDS */}
          {viewLayout === 'grid' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                // The form's own trigram first (every Taegeuk form shares the 王 floor line).
                const symbol = item.trigramSymbol?.split(' ')[0] || item.diagramSymbol?.split(' ')[0]
                const techniques = item.taegeukPhilosophy?.introducedKeyTechniques?.slice(0, 2) ?? []
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPoomsae(item)}
                    aria-haspopup="dialog"
                    className="group flex h-full cursor-pointer flex-col rounded-2xl border border-zinc-200 bg-white p-5 text-left transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-zinc-300 sm:p-6 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
                  >
                    <span className="flex w-full items-start justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-3">
                        {symbol && (
                          <span
                            aria-hidden="true"
                            className="flex h-11 min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-zinc-100 px-2 text-xl text-brand-red dark:bg-zinc-800"
                          >
                            {symbol}
                          </span>
                        )}
                        <span className="min-w-0">
                          <span className="block min-w-0 break-words text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                            {item.trigramHanja || item.diagramSymbol}
                          </span>
                          <span className="block min-w-0 break-words text-xs font-semibold text-zinc-700 dark:text-zinc-300">{item.romanized}</span>
                        </span>
                      </span>
                      <span className="shrink-0 text-right text-xs text-zinc-500">
                        <span className="block font-semibold text-zinc-700 dark:text-zinc-300">
                          {item.totalMovements} {pt.movesLabel}
                        </span>
                        <span className="block">{item.performanceDuration || 'approx. 40s'}</span>
                      </span>
                    </span>

                    <span className="mt-5 block text-lg font-black uppercase leading-tight tracking-tight text-zinc-900 transition-colors group-hover:text-brand-red dark:text-white">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-zinc-500">{item.koreanName}</span>

                    {item.meaning && (
                      <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.meaning}</span>
                    )}

                    {item.danMastery && (
                      <span className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
                        <BlackBeltStripesBadge
                          stripes={item.danMastery.beltStripes}
                          roman={item.danMastery.beltStripeRoman}
                          compact
                        />
                        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                          Master: {item.danMastery.masterCharacteristic}
                        </span>
                      </span>
                    )}

                    {item.newPoomsaeSpec && (
                      <span className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                          Form #{item.newPoomsaeSpec.formNumber} · {item.newPoomsaeSpec.englishConcept}
                        </span>
                        <span className="text-zinc-500">{item.newPoomsaeSpec.officialDuration}</span>
                      </span>
                    )}

                    {(item.yinyangElement || item.taegeukPhilosophy?.kihapSteps || techniques.length > 0) && (
                      <span className="mt-4 flex flex-wrap gap-1.5">
                        {item.yinyangElement && <Chip>{item.yinyangElement}</Chip>}
                        {item.taegeukPhilosophy?.kihapSteps && (
                          <Chip>Kihap: {item.taegeukPhilosophy.kihapSteps.join(' & ')}</Chip>
                        )}
                        {techniques.map((tech: string) => (
                          <Chip key={tech}>{tech.split('(')[0].trim()}</Chip>
                        ))}
                      </span>
                    )}

                    <span className="mt-auto block w-full pt-5">
                      <span className="flex items-center justify-between gap-3 border-t border-zinc-200 pt-4 text-xs dark:border-zinc-800">
                        <span className="min-w-0 break-words text-zinc-500">{item.targetAgeDivision || item.beltLevel}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-bold uppercase tracking-wider text-brand-red">
                          {pt.inspectBtn}
                          <ChevronRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* VIEW 2: SYLLABUS COMPARISON TABLE */}
          {viewLayout === 'matrix' && filteredItems.length > 0 && (
            <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:border-zinc-800">
                    <th scope="col" className="p-4">{pt.trigramLabel}</th>
                    <th scope="col" className="p-4">Pattern Name</th>
                    <th scope="col" className="p-4">Hangul / Hanja</th>
                    <th scope="col" className="p-4">{pt.movementCountLabel}</th>
                    <th scope="col" className="p-4">Line Geometry</th>
                    <th scope="col" className="p-4">{pt.targetDivisionLabel}</th>
                    <th scope="col" className="p-4 text-right">
                      <span className="sr-only">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedPoomsae(item)}
                      className="cursor-pointer border-t border-zinc-100 transition-colors hover:bg-zinc-50 dark:border-zinc-800/70 dark:hover:bg-zinc-900/60"
                    >
                      <td className="p-4 text-lg text-brand-red">
                        {item.trigramSymbol?.split(' ')[0] || item.diagramSymbol?.split(' ')[0] || '—'}
                      </td>
                      <th scope="row" className="p-4 font-bold text-zinc-900 dark:text-white">
                        {item.name}
                      </th>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">{item.koreanName}</td>
                      <td className="p-4">
                        <span className="font-semibold text-zinc-900 dark:text-white">
                          {item.totalMovements} {pt.movesLabel}
                        </span>
                        <span className="block text-xs text-zinc-500">{item.performanceDuration || '~40s'}</span>
                      </td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">{item.poomsaeLineShape || item.diagramSymbol}</td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">{item.targetAgeDivision || item.beltLevel}</td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedPoomsae(item)
                          }}
                          className="inline-flex min-h-[36px] coarse:min-h-[44px] cursor-pointer items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-red hover:underline"
                        >
                          {pt.inspectBtn} <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* VIEW 3: LINE GEOMETRY */}
          {viewLayout === 'lines' && filteredItems.length > 0 && (
            <div className="space-y-4">
              <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <strong className="font-semibold text-zinc-900 dark:text-white">{pt.spatialGeometryTitle}.</strong> Under
                Kukkiwon and WT competition rules, all Poomsae must be performed following precise geometric lines mapped to
                Korean philosophical symbols. Athletes must begin and end at the exact initial origin mark (allowance: ≤ 1
                foot-length).
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => {
                  const kihapCount = (item.steps || []).filter((s: string) => (s || '').toLowerCase().includes('kihap')).length
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPoomsae(item)}
                      aria-haspopup="dialog"
                      className="group flex h-full cursor-pointer flex-col rounded-2xl border border-zinc-200 bg-white p-5 text-left transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-zinc-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
                    >
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="flex min-w-0 items-center gap-3">
                          <span aria-hidden="true" className="text-2xl text-brand-red">
                            {item.diagramSymbol?.split(' ')[0] || item.trigramSymbol?.split(' ')[0]}
                          </span>
                          <span className="min-w-0">
                            <span className="block min-w-0 break-words text-sm font-black uppercase text-zinc-900 dark:text-white">{item.name}</span>
                            <span className="block min-w-0 break-words text-xs text-zinc-500">
                              Line: {item.poomsaeLineShape || item.diagramSymbol}
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 text-xs font-semibold text-zinc-500">
                          {item.totalMovements} {pt.movesLabel}
                        </span>
                      </span>
                      <span className="mt-4 grid w-full gap-1 rounded-xl bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400">
                        <span>
                          <strong className="font-semibold text-zinc-900 dark:text-white">Spatial Pattern:</strong>{' '}
                          {item.poomsaeLineShape || item.diagramSymbol}
                        </span>
                        <span>
                          <strong className="font-semibold text-zinc-900 dark:text-white">Origin Coordinate:</strong> Center Ring
                          Marker #1
                        </span>
                        <span>
                          <strong className="font-semibold text-zinc-900 dark:text-white">Kihap Steps:</strong> {kihapCount}{' '}
                          Designated Stoppages
                        </span>
                      </span>
                      <span className="mt-auto flex w-full items-center justify-between pt-4 text-xs">
                        <span className="text-zinc-500">{item.beltLevel}</span>
                        <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-brand-red">
                          View Sequence
                          <ChevronRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {filteredItems.length === 0 && (
            <div className="rounded-2xl border border-dashed border-zinc-300 p-12 text-center dark:border-zinc-700">
              <BookOpen className="mx-auto h-8 w-8 text-zinc-400" aria-hidden="true" />
              <h3 className="mt-3 text-base font-bold text-zinc-900 dark:text-white">{pt.noPoomsaeFoundTitle}</h3>
              <p className="mt-1 text-sm text-zinc-500">{pt.noPoomsaeFoundDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSubFilter('all')
                }}
                className={buttonStyles({ variant: 'outline', size: 'sm', className: 'mt-5' })}
              >
                {pt.resetFiltersBtn}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* SECTION 2: FOUNDATIONS & MASTER GUIDE (WHAT IS POOMSAE & 3 MISTAKES) */}
      {/* ==================================================================== */}
      {activeMasterTab === 'foundations' && (
        <div className="space-y-6 animate-fade-in">
          {/* Banner: What is Poomsae & Origins */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="w-4 h-4 text-zinc-500" />
              <span className="text-xs font-bold uppercase text-zinc-500 tracking-wider">
                {pt.foundationsBadge}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
              {foundationsData.whatIsPoomsae.title}
            </h2>
            <p className="text-xs text-zinc-400">{foundationsData.koreanTitle}</p>

            <p className="text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
              {foundationsData.whatIsPoomsae.definition}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1.5">
                <span className="font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-zinc-500" /> {pt.partnerlessCombatTitle}
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {foundationsData.whatIsPoomsae.origins}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1.5">
                <span className="font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-zinc-500" /> {pt.mindBodyUnityTitle}
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {foundationsData.whatIsPoomsae.mindBodyIntegration}
                </p>
              </div>
            </div>
          </div>

          {/* Why Poomsae is Important (Balancing Sport Sparring with Traditional Art) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <h3 className="text-lg font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                <Shield className="w-5 h-5 text-zinc-500" /> {foundationsData.whyImportant.title}
              </h3>
              <p className="text-[13px] text-zinc-500 mt-1">
                {foundationsData.whyImportant.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {foundationsData.whyImportant.pillars.map((pillar, pIdx) => (
                <div
                  key={pIdx}
                  className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-zinc-500/10 text-zinc-500 block w-fit mb-2">
                      {pt.pillarPrefix} #{pIdx + 1}
                    </span>
                    <h4 className="text-sm font-black uppercase text-zinc-900 dark:text-white">
                      {pillar.title}
                    </h4>
                    <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* The 3 Common Mistakes & Grandmaster Corrections */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-zinc-500" /> {foundationsData.commonMistakes.title}
              </h3>
              <p className="text-[13px] text-zinc-500 mt-0.5">
                {foundationsData.commonMistakes.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {foundationsData.commonMistakes.list.map((mistake, mIdx) => (
                <div
                  key={mIdx}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-zinc-500/10 text-zinc-600 dark:text-zinc-400">
                        {pt.errorPrefix} #{mIdx + 1}
                      </span>
                      <span className="text-xs text-zinc-400">{mistake.koreanTitle}</span>
                    </div>

                    <h4 className="text-sm font-black uppercase text-zinc-900 dark:text-white">
                      {mistake.title}
                    </h4>

                    <div className="p-3 rounded-lg bg-red-500/5 dark:bg-red-500/10 border border-red-500/10 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                      <strong className="text-red-600 dark:text-red-400 block text-[11px] uppercase">{pt.flawLabel}</strong>
                      <p className="">{mistake.problem}</p>
                    </div>

                    <div className="p-3 rounded-lg bg-zinc-500/5 dark:bg-zinc-500/10 border border-zinc-500/20 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                      <strong className="text-zinc-600 dark:text-zinc-400 block text-[11px] uppercase flex items-center gap-1">
                        <Check className="w-3 h-3" /> {pt.grandmasterCorrectionLabel}
                      </strong>
                      <p className="">{mistake.correction}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 10th Kup Beginner Bridge (Kibon & Saju Drills) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Footprints className="w-4 h-4 text-zinc-500" />
              <span className="text-xs font-bold uppercase text-zinc-500 tracking-wider">
                {foundationsData.beginnerBridge.targetRank}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black uppercase text-zinc-900 dark:text-white tracking-tight">
              {foundationsData.beginnerBridge.title}
            </h3>
            <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl">
              {foundationsData.beginnerBridge.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {foundationsData.beginnerBridge.components.map((comp, cIdx) => (
                <div
                  key={cIdx}
                  className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-zinc-900 dark:text-white text-xs">{comp.name}</strong>
                    <span className="text-[11px] text-zinc-400">{comp.koreanName}</span>
                  </div>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 block">{pt.focusLabel}: {comp.focus}</span>
                  <p className="text-zinc-500 leading-relaxed">{comp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* SECTION 3: WHAT IS TAEGEUK? (1971 EVOLUTION & 4 OPPOSITION PAIRS) */}
      {/* ==================================================================== */}
      {activeMasterTab === 'taegeuk' && (
        <div className="space-y-6 animate-fade-in">
          {/* Top Banner: Meaning of Taegeuk & Korean Flag */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-brand-red" />
                  <span className="text-xs font-bold uppercase text-brand-red tracking-wider">
                    {pt.cosmologyBadge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                  {whatIsTaegeukData.title}
                </h2>
                <span className="text-xs text-zinc-400">{whatIsTaegeukData.koreanTitle}</span>
              </div>

              {/* Korean Flag Taegeuk Visual Emblem */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 self-start md:self-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-b from-red-600 to-blue-700 shadow-inner flex items-center justify-center font-bold text-white text-xs font-serif">
                  ☯
                </div>
                <div className="text-xs">
                  <span className="font-bold text-zinc-900 dark:text-white block">Taegeuk (太極)</span>
                  <span className="text-zinc-500 text-[11px]">{pt.yangRedEumBlue}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
              {whatIsTaegeukData.definition}
            </p>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
              <span className="font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                <Info className="w-4 h-4 text-zinc-500" /> {pt.taegeukgiConnectionTitle}
              </span>
              <p className="leading-relaxed">{whatIsTaegeukData.flagSymbolism}</p>
            </div>
          </div>

          {/* ================================================================ */}
          {/* 1. THE 4 CORE EXECUTION ELEMENTS OF POOMSAE                      */}
          {/* ================================================================ */}
          {whatIsTaegeukData.fourExecutionElements && (
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-brand-red" />
                    <span className="text-xs font-bold uppercase text-brand-red tracking-wider">
                      Authoritative Foundations &bull; Southwick Treatise
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                    {whatIsTaegeukData.fourExecutionElements.title}
                  </h3>
                  <span className="text-xs text-zinc-400 block">
                    {whatIsTaegeukData.fourExecutionElements.subtitle}
                  </span>
                </div>
                <span className="text-xs px-3 py-1 rounded-lg bg-brand-red/10 text-brand-red font-bold self-start sm:self-auto border border-brand-red/20">
                  {pt.fourCoreElementsBadge}
                </span>
              </div>

              <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {whatIsTaegeukData.fourExecutionElements.summary}
              </p>

              {/* 4 Element Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {whatIsTaegeukData.fourExecutionElements.elements.map((el) => {
                  const iconMap: Record<string, React.ReactNode> = {
                    pattern: <Layers className="w-5 h-5 text-brand-red" />,
                    direction: <Compass className="w-5 h-5 text-zinc-500" />,
                    stance: <Footprints className="w-5 h-5 text-zinc-500" />,
                    technique: <Zap className="w-5 h-5 text-zinc-500" />,
                  }

                  return (
                    <div
                      key={el.id}
                      className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shadow-sm">
                            {iconMap[el.id] || <Sparkles className="w-5 h-5 text-brand-red" />}
                          </div>
                          <span className="text-[11px] font-bold text-zinc-400 uppercase">
                            {pt.elementLabel}
                          </span>
                        </div>
                        <div>
                          <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                            {el.title}
                          </strong>
                          <span className="text-xs text-brand-red block">
                            {el.koreanTitle}
                          </span>
                        </div>
                        <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {el.concept}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs">
                        <span className="text-[11px] uppercase font-bold text-zinc-500 block">
                          {pt.keyPrinciplesLabel}
                        </span>
                        <ul className="space-y-1 text-zinc-600 dark:text-zinc-400">
                          {el.details.map((dt, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-brand-red mt-0.5">&bull;</span>
                              <span>{dt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* 4-Point Clock System Visualizer Banner */}
              {whatIsTaegeukData.fourExecutionElements.clockSystem && (
                <div className="p-5 sm:p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                      <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                        {whatIsTaegeukData.fourExecutionElements.clockSystem.title}
                      </h4>
                    </div>
                    <span className="text-[11px] text-zinc-700 dark:text-zinc-300 font-bold px-2 py-0.5 rounded bg-zinc-400/10 border border-zinc-400/20">
                      {pt.coordinateSystemBadge}
                    </span>
                  </div>

                  <p className="text-[13px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {whatIsTaegeukData.fourExecutionElements.clockSystem.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {whatIsTaegeukData.fourExecutionElements.clockSystem.directions.map((dir, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-base font-black text-zinc-600 dark:text-zinc-400">{dir.hour}</span>
                          <span className="text-[11px] text-zinc-600 dark:text-zinc-400">{dir.koreanName}</span>
                        </div>
                        <strong className="text-xs text-zinc-900 dark:text-white block">{dir.direction}</strong>
                        <span className="text-[11px] text-zinc-600 dark:text-zinc-400 block">{dir.tacticalRole}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* 2. THE WANG (王) FLOOR PLAN & TRIGRAM STEPPING LAW VISUALIZER    */}
          {/* ================================================================ */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Footprints className="w-4 h-4 text-brand-red" />
                  <span className="text-xs font-bold uppercase text-brand-red tracking-wider">
                    Geometric Footwork Law &bull; Ronald A. Southwick
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                  {pt.wangFloorPlanTitle}
                </h3>
                <span className="text-xs text-zinc-400 block">
                  {pt.wangFloorPlanSubtitle}
                </span>
              </div>
              <span className="text-xs px-3 py-1 rounded-lg bg-brand-red/10 text-brand-red font-bold self-start sm:self-auto border border-brand-red/20">
                {pt.floorGeometryBadge}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 space-y-2">
              <strong className="text-zinc-900 dark:text-white block font-bold text-xs uppercase">
                {pt.steppingLawTitle}
              </strong>
              <p className="leading-relaxed">
                {pt.steppingLawDesc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="p-2.5 rounded bg-zinc-500/10 border border-zinc-500/20 text-zinc-700 dark:text-zinc-300">
                  <span>{pt.solidYangDesc}</span>
                </div>
                <div className="p-2.5 rounded bg-zinc-500/10 border border-zinc-500/20 text-zinc-700 dark:text-zinc-300">
                  <span>{pt.brokenUmDesc}</span>
                </div>
              </div>
            </div>

            {/* Form Selector Pills for Taegeuk 1 to 8 */}
            <div className="space-y-2">
              <span className="text-xs uppercase font-bold text-zinc-500 block">
                {pt.selectTaegeukToInspect}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
                  const formId = `taegeuk-${num}`
                  const formItem = items.find((i) => i.id === formId)
                  const isSelected = selectedWangFormId === formId

                  return (
                    <button
                      key={formId}
                      onClick={() => setSelectedWangFormId(formId)}
                      aria-pressed={isSelected}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-brand-red text-white border-brand-red scale-[1.02]'
                          : 'bg-zinc-50 dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      <span className="text-lg block font-serif leading-none mb-1">
                        {formItem?.trigramSymbol?.split(' ')[0] || '☰'}
                      </span>
                      <strong className="text-xs block font-bold min-w-0 break-words">
                        Taegeuk {num}
                      </strong>
                      <span className={`text-[11px] block ${isSelected ? 'text-white/80' : 'text-zinc-400'}`}>
                        {formItem?.taegeukPhilosophy?.trigramName || `Form ${num}`}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Form's Wang Floor Plan Breakdown Card */}
            {activeWangItem?.taegeukPhilosophy?.wangFloorPlanLines && (
              <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-3xl font-serif text-brand-red font-bold shadow-sm">
                      {activeWangItem.taegeukPhilosophy.trigramSymbol}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] uppercase font-bold text-brand-red">
                          {activeWangItem.name}
                        </span>
                        <span className="text-zinc-400">&bull;</span>
                        <span className="text-[11px] text-zinc-500">{activeWangItem.koreanName}</span>
                      </div>
                      <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                        {pt.trigramPrefix} {activeWangItem.taegeukPhilosophy.trigramName} &bull; {pt.elementPrefix} {activeWangItem.taegeukPhilosophy.naturalElement}
                      </h4>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedPoomsae(decoratePoomsaeItem(activeWangItem, language))}
                    className="px-3.5 py-1.5 rounded-lg bg-brand-red text-white text-xs font-bold hover:bg-brand-red/90 transition-colors cursor-pointer coarse:min-h-[44px] self-start sm:self-auto shadow-sm"
                  >
                    {pt.inspectFullDossierBtn}
                  </button>
                </div>

                {/* Interactive Wang Pattern Visualizer & 3-Line Breakdown Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Interactive Floor Visualizer & 4-Point Compass Dial */}
                  <div className="lg:col-span-5 space-y-4">
                    <WangFloorPlanVisualizer
                      trigramLines={activeWangItem.taegeukPhilosophy.trigramLines}
                      wangFloorPlanLines={activeWangItem.taegeukPhilosophy.wangFloorPlanLines}
                      formName={activeWangItem.name}
                      trigramSymbol={activeWangItem.taegeukPhilosophy.trigramSymbol}
                      elementName={activeWangItem.taegeukPhilosophy.naturalElement}
                      language={language}
                    />

                    {activeWangItem.taegeukPhilosophy.clockTrajectory && (
                      <ClockCompassDial
                        trajectory={activeWangItem.taegeukPhilosophy.clockTrajectory}
                        language={language}
                      />
                    )}
                  </div>

                  {/* Right Column: 3-Line Horizontal Breakdown */}
                  <div className="lg:col-span-7 space-y-3">
                    {/* Line 1 (Top / Heaven) */}
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-brand-red/10 text-brand-red text-xs font-bold flex items-center justify-center">
                            1
                          </span>
                          <strong className="text-xs text-zinc-900 dark:text-white">
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line1Top.name}
                          </strong>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-zinc-400">
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line1Top.stepsRange}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line1Top.isYang
                               ? 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                               : 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                            }`}
                          >
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line1Top.isYang
                              ? pt.solidYangBadge
                              : pt.brokenUmBadge}
                          </span>
                        </div>
                      </div>
                      <p className="text-[13px] text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                        {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line1Top.explanation}
                      </p>
                    </div>

                    {/* Line 2 (Middle / Man) */}
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-zinc-500/10 text-zinc-500 text-xs font-bold flex items-center justify-center">
                            2
                          </span>
                          <strong className="text-xs text-zinc-900 dark:text-white">
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line2Middle.name}
                          </strong>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-zinc-400">
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line2Middle.stepsRange}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line2Middle.isYang
                               ? 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                               : 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                            }`}
                          >
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line2Middle.isYang
                              ? pt.solidYangBadge
                              : pt.brokenUmBadge}
                          </span>
                        </div>
                      </div>
                      <p className="text-[13px] text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                        {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line2Middle.explanation}
                      </p>
                    </div>

                    {/* Line 3 (Bottom / Earth) */}
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-zinc-500/10 text-zinc-500 text-xs font-bold flex items-center justify-center">
                            3
                          </span>
                          <strong className="text-xs text-zinc-900 dark:text-white">
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.name}
                          </strong>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-zinc-400">
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.stepsRange}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.isYang
                               ? 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                               : 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                            }`}
                          >
                            {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.isYang
                              ? pt.solidYangBadge
                              : pt.brokenUmBadge}
                          </span>
                        </div>
                      </div>
                      <p className="text-[13px] text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                        {activeWangItem.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ================================================================ */}
          {/* 3. THE 8 PILLARS OF POOMSAE PERFORMANCE (SOUTHWICK TREATISE)     */}
          {/* ================================================================ */}
          {whatIsTaegeukData.eightPerformancePillars && (
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-brand-red" />
                    <span className="text-xs font-bold uppercase text-brand-red tracking-wider">
                      Master Criteria &bull; Ronald A. Southwick
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                    {whatIsTaegeukData.eightPerformancePillars.title}
                  </h3>
                  <span className="text-xs text-zinc-400 block">
                    {whatIsTaegeukData.eightPerformancePillars.subtitle}
                  </span>
                </div>
                <span className="text-xs px-3 py-1 rounded-lg bg-brand-red/10 text-brand-red font-bold self-start sm:self-auto border border-brand-red/20">
                  {pt.eightPillarsBadge}
                </span>
              </div>

              <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {whatIsTaegeukData.eightPerformancePillars.summary}
              </p>

              {/* 8 Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {whatIsTaegeukData.eightPerformancePillars.pillars.map((pil) => (
                  <div
                    key={pil.number}
                    className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="w-6 h-6 rounded-full bg-brand-red/10 text-brand-red text-xs font-bold flex items-center justify-center">
                          #{pil.number}
                        </span>
                        <span className="text-[11px] text-zinc-400 uppercase">Pillar</span>
                      </div>
                      <div>
                        <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                          {pil.title}
                        </strong>
                        <span className="text-xs text-brand-red block">
                          {pil.koreanTitle}
                        </span>
                      </div>
                      <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {pil.summary}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                      <p className="text-[13px] text-zinc-500 leading-relaxed">
                        {pil.executionGuide}
                      </p>
                      <div className="p-2 rounded bg-brand-red/5 border border-brand-red/15 text-[11px] text-brand-red font-bold">
                        {pt.masterCuePrefix} {pil.masterCue}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* 4. 1967 PALGWE VS 1971 TAEGEUK HISTORICAL MATRIX                */}
          {/* ================================================================ */}
          {whatIsTaegeukData.palgweComparison && (
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Table className="w-4 h-4 text-brand-red" />
                    <span className="text-xs font-bold uppercase text-brand-red tracking-wider">
                      {pt.historicalMatrixBadge}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                    {whatIsTaegeukData.palgweComparison.title}
                  </h3>
                  <span className="text-xs text-zinc-400 block">
                    {whatIsTaegeukData.palgweComparison.subtitle} &bull; {whatIsTaegeukData.palgweComparison.historicalTimeline}
                  </span>
                </div>

                <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 shrink-0">
                  <button
                    onClick={() => setPalgweViewMode('table')}
                    aria-pressed={palgweViewMode === 'table'}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      palgweViewMode === 'table'
                        ? 'bg-white dark:bg-zinc-900 text-brand-red shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    <Table className="w-3.5 h-3.5" /> {pt.viewTableBtn}
                  </button>
                  <button
                    onClick={() => setPalgweViewMode('cards')}
                    aria-pressed={palgweViewMode === 'cards'}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      palgweViewMode === 'cards'
                        ? 'bg-white dark:bg-zinc-900 text-brand-red shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" /> {pt.viewCardsBtn}
                  </button>
                </div>
              </div>

              <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {whatIsTaegeukData.palgweComparison.summary}
              </p>

              {/* Table Mode */}
              {palgweViewMode === 'table' && (
                <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white uppercase text-[11px] font-bold">
                        <th className="p-3 text-center border-r border-zinc-200 dark:border-zinc-700">{pt.thPalgweNumber}</th>
                        <th className="p-3 border-r border-zinc-200 dark:border-zinc-700">{pt.thPalgweForm}</th>
                        <th className="p-3 text-center border-r border-zinc-200 dark:border-zinc-700">{pt.thPalgwePattern}</th>
                        <th className="p-3 border-r border-zinc-200 dark:border-zinc-700">{pt.thPatternMeaning}</th>
                        <th className="p-3 text-center border-r border-zinc-200 dark:border-zinc-700">{pt.thTrigram}</th>
                        <th className="p-3 border-r border-zinc-200 dark:border-zinc-700">{pt.thTaegeukForm}</th>
                        <th className="p-3 text-center border-r border-zinc-200 dark:border-zinc-700">{pt.thTaegeukPattern}</th>
                        <th className="p-3 border-r border-zinc-200 dark:border-zinc-700">{pt.thNaturalElement}</th>
                        <th className="p-3">{pt.thTacticalNuance}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-800 dark:text-zinc-200 font-normal">
                      {whatIsTaegeukData.palgweComparison.forms.map((item) => (
                        <tr key={item.number} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                          <td className="p-3 text-center font-bold text-brand-red border-r border-zinc-200 dark:border-zinc-800">
                            {item.number}
                          </td>
                          <td className="p-3 font-bold border-r border-zinc-200 dark:border-zinc-800">
                            {item.name}
                          </td>
                          <td className="p-3 text-center font-black font-serif text-base text-zinc-900 dark:text-white border-r border-zinc-200 dark:border-zinc-800">
                            {item.floorPattern}
                          </td>
                          <td className="p-3 text-zinc-500 border-r border-zinc-200 dark:border-zinc-800 text-xs">
                            {item.patternDefinition}
                          </td>
                          <td className="p-3 text-center text-base font-serif text-brand-red border-r border-zinc-200 dark:border-zinc-800">
                            {item.trigram}
                          </td>
                          <td className="p-3 font-bold text-brand-red border-r border-zinc-200 dark:border-zinc-800">
                            {item.taegeukCounterpart}
                          </td>
                          <td className="p-3 text-center font-black font-serif text-base text-brand-red border-r border-zinc-200 dark:border-zinc-800">
                            {pt.allFormsWangNote}
                          </td>
                          <td className="p-3 text-zinc-600 dark:text-zinc-300 border-r border-zinc-200 dark:border-zinc-800 text-xs">
                            {item.element}
                          </td>
                          <td className="p-3 text-[13px] text-zinc-500">
                            {item.keyDivergence}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Cards Mode */}
              {palgweViewMode === 'cards' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  {whatIsTaegeukData.palgweComparison.forms.map((item) => (
                    <div
                      key={item.number}
                      className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="w-6 h-6 rounded-full bg-brand-red/10 text-brand-red text-xs font-bold flex items-center justify-center">
                            #{item.number}
                          </span>
                          <span className="text-lg font-serif text-brand-red font-bold">
                            {item.trigram}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-zinc-200 dark:border-zinc-800">
                          <div className="p-2 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                            <span className="text-[11px] uppercase text-zinc-400 block">1967 Palgwe</span>
                            <strong className="text-xs text-zinc-900 dark:text-white block min-w-0 break-words">
                              {item.name}
                            </strong>
                            <span className="text-sm font-black font-serif text-zinc-500 block">
                              Floor: {item.floorPattern}
                            </span>
                          </div>
                          <div className="p-2 rounded bg-white dark:bg-zinc-900 border border-brand-red/20">
                            <span className="text-[11px] uppercase text-brand-red block">1971 Taegeuk</span>
                            <strong className="text-xs text-brand-red block min-w-0 break-words">
                              {item.taegeukCounterpart}
                            </strong>
                            <span className="text-sm font-black font-serif text-brand-red block">
                              Floor: 王
                            </span>
                          </div>
                        </div>

                        <div className="text-[13px] text-zinc-600 dark:text-zinc-400 pt-1">
                          <strong>Element:</strong> {item.element}
                        </div>
                      </div>

                      <div className="p-2.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[13px] text-zinc-500 leading-relaxed">
                        {item.keyDivergence}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* The 5 Core Ideals of Taekwondo in Taegeuk Poomsae */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-brand-red" />
                  <span className="text-xs font-bold uppercase text-brand-red tracking-wider">
                    Martial Principles
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                  {pt.fiveIdealsTitle}
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-bold self-start sm:self-auto">
                {pt.fiveIdealsBadge}
              </span>
            </div>

            <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {pt.fiveIdealsIntro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
              {whatIsTaegeukData.idealsOfTaekwondo?.map((ideal, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="w-5 h-5 rounded-full bg-brand-red/10 text-brand-red text-[11px] font-bold flex items-center justify-center">
                        #{idx + 1}
                      </span>
                      <span className="text-[11px] text-zinc-400">{pt.idealPrefix}</span>
                    </div>
                    <strong className="text-xs font-bold text-zinc-900 dark:text-white block">
                      {ideal.title}
                    </strong>
                    <span className="text-[11px] text-brand-red block">
                      {ideal.koreanTitle}
                    </span>
                  </div>
                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1 border-t border-zinc-200/50 dark:border-zinc-800">
                    {ideal.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* The Jooyeok (Book of Changes) & Fuh Hi 3,300-Year Heritage */}
          {whatIsTaegeukData.jooyeokPhilosophy && (
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 space-y-6 relative overflow-hidden">

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-1 text-xs text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider">
                    <BookOpen className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                    <span>{pt.metaphysicalOriginsBadge}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                    {whatIsTaegeukData.jooyeokPhilosophy.title}
                  </h3>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">
                    {whatIsTaegeukData.jooyeokPhilosophy.subtitle}
                  </span>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-400/10 border border-zinc-400/30 text-zinc-700 dark:text-zinc-300 text-xs font-bold self-start md:self-auto">
                  <span>{pt.lineageFuhHiLabel}</span>
                </div>
              </div>

              <div className="relative z-10 space-y-4 text-[13px] sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>{whatIsTaegeukData.jooyeokPhilosophy.summary}</p>
                <p>{whatIsTaegeukData.jooyeokPhilosophy.bookOfChangesOrigin}</p>
              </div>

              {/* 3-Column Core Metaphysical Architecture */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10 text-xs">
                {/* Um & Yang Theory */}
                <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between text-brand-red font-bold">
                    <span className="uppercase tracking-wider text-[11px]">Metaphysical Forces</span>
                    <span className="text-sm">☯</span>
                  </div>
                  <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                    Um &amp; Yang (Eum-Yang)
                  </strong>
                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {whatIsTaegeukData.jooyeokPhilosophy.umYangMetaphysics}
                  </p>
                </div>

                {/* Fuh Hi's 8 Combinations Circle */}
                <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400 font-bold">
                    <span className="uppercase tracking-wider text-[11px]">Diagram A &amp; B Circle</span>
                    <span className="text-sm">☰ ☷</span>
                  </div>
                  <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                    The 8 Trigrams &amp; Destiny
                  </strong>
                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {whatIsTaegeukData.jooyeokPhilosophy.eightConceptsCircle}
                  </p>
                </div>

                {/* Dialectic of Keon & Gon */}
                <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400 font-bold">
                    <span className="uppercase tracking-wider text-[11px]">The Great Circle Paradox</span>
                    <span className="text-sm">乾 ↔ 坤</span>
                  </div>
                  <strong className="text-sm font-bold text-zinc-900 dark:text-white block">
                    Keon (Heaven) &amp; Gon (Earth)
                  </strong>
                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {whatIsTaegeukData.jooyeokPhilosophy.keonGonDialectic}
                  </p>
                </div>
              </div>

              {/* National Flag & Movement Manifestation Callout */}
              <div className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 text-xs space-y-2 relative z-10">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold">
                  <Compass className="w-4 h-4 text-brand-red" />
                  <span>{pt.taegukkiIntegrationTitle}</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed text-[13px]">
                  {whatIsTaegeukData.jooyeokPhilosophy.koreanFlagSynthesis} {whatIsTaegeukData.jooyeokPhilosophy.trigramManifestation}
                </p>
              </div>
            </div>
          )}

          {/* Historical Evolution: Pre-1971 Palgwae to Taegeuk */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-base font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-red" /> {whatIsTaegeukData.pre1971PalgwaeHistory.title}
              </h3>
              <span className="text-xs font-bold text-brand-red px-2 py-0.5 rounded bg-brand-red/10">
                {pt.pre1971KtaBadge}
              </span>
            </div>

            <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {whatIsTaegeukData.pre1971PalgwaeHistory.summary}
            </p>

            <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {whatIsTaegeukData.pre1971PalgwaeHistory.whyReplaced}
            </p>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
              <span className="font-bold text-zinc-900 dark:text-white block uppercase text-[11px]">
                {pt.keyEvolutionsLabel}
              </span>
              <ul className="space-y-1 text-zinc-600 dark:text-zinc-400">
                {whatIsTaegeukData.pre1971PalgwaeHistory.keyDifferences.map((diff, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                    <span>{diff}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The 4 Universal Opposition Pairs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                  <Layers className="w-5 h-5 text-brand-red" /> {pt.fourPairsTitle}
                </h3>
                <p className="text-[13px] text-zinc-500 mt-0.5">
                  {pt.fourPairsDesc}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {whatIsTaegeukData.theFourDualityPairs.map((pair) => (
                <div
                  key={pair.id}
                  className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
                      <h4 className="text-xs font-bold uppercase text-brand-red">
                        {pair.pairName}
                      </h4>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                        {pt.oppositesInBalanceBadge}
                      </span>
                    </div>

                    {/* Side-by-Side Yang vs Yin Cards */}
                    <div className="grid grid-cols-2 gap-3">
                      {/* Yang Side */}
                      <div className="p-3.5 rounded-xl bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <TrigramVisualLines lines={pair.yangForm.trigramLines} color="#EF2F38" />
                          <span className="text-base font-bold text-brand-red">
                            {pair.yangForm.trigramSymbol}
                          </span>
                        </div>
                        <div>
                          <strong className="text-zinc-900 dark:text-white text-xs block">
                            {pair.yangForm.name}
                          </strong>
                          <span className="text-[11px] text-zinc-400 block">{pair.yangForm.hanja} &bull; {pair.yangForm.trigramName}</span>
                        </div>
                        <div className="text-[13px] text-zinc-600 dark:text-zinc-300">
                          {pair.yangForm.element}
                        </div>
                        <div className="text-[11px] text-zinc-500 pt-1 border-t border-red-500/10">
                          {pair.yangForm.nature}
                        </div>
                        <button
                          onClick={() => {
                            const found = items.find((i) => i.id === `taegeuk-${pair.yangForm.number}`)
                            if (found) setSelectedPoomsae(decoratePoomsaeItem(found, language))
                          }}
                          className="w-full mt-1 py-1 rounded bg-brand-red/10 hover:bg-brand-red text-brand-red hover:text-white text-[11px] font-bold transition-colors cursor-pointer coarse:min-h-[44px]"
                        >
                          {pt.inspectPairBtn} #{pair.yangForm.number}
                        </button>
                      </div>

                      {/* Yin Side */}
                      <div className="p-3.5 rounded-xl bg-zinc-500/5 dark:bg-zinc-500/10 border border-zinc-500/20 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <TrigramVisualLines lines={pair.yinForm.trigramLines} color="#0042EA" />
                          <span className="text-base font-bold text-zinc-500">
                            {pair.yinForm.trigramSymbol}
                          </span>
                        </div>
                        <div>
                          <strong className="text-zinc-900 dark:text-white text-xs block">
                            {pair.yinForm.name}
                          </strong>
                          <span className="text-[11px] text-zinc-400 block">{pair.yinForm.hanja} &bull; {pair.yinForm.trigramName}</span>
                        </div>
                        <div className="text-[13px] text-zinc-600 dark:text-zinc-300">
                          {pair.yinForm.element}
                        </div>
                        <div className="text-[11px] text-zinc-500 pt-1 border-t border-zinc-500/10">
                          {pair.yinForm.nature}
                        </div>
                        <button
                          onClick={() => {
                            const found = items.find((i) => i.id === `taegeuk-${pair.yinForm.number}`)
                            if (found) setSelectedPoomsae(decoratePoomsaeItem(found, language))
                          }}
                          className="w-full mt-1 py-1 rounded bg-zinc-500/10 hover:bg-zinc-600 text-zinc-600 hover:text-white text-[11px] font-bold transition-colors cursor-pointer coarse:min-h-[44px]"
                        >
                          {pt.inspectPairBtn} #{pair.yinForm.number}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Philosophical Summary */}
                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {pair.philosophicalBalance}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* SECTION 4: YUDANJA POOMSAE (DAN GRADES 1ST TO 9TH DAN) */}
      {/* ==================================================================== */}
      {activeMasterTab === 'yudanja' && (
        <div className="space-y-6 animate-fade-in">
          {/* Header & Definition */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Award className="w-4 h-4 text-zinc-500" />
              <span className="text-xs font-bold uppercase text-zinc-500 tracking-wider">
                {pt.yudanjaCurriculumBadge}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
              {yudanjaGuideData.title}
            </h2>
            <span className="text-xs text-zinc-400">{yudanjaGuideData.koreanTitle}</span>
            <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl">
              {yudanjaGuideData.definition}
            </p>

            {/* Authoritative Historical Clarifications Notice */}
            <div className="p-4 rounded-xl bg-zinc-500/10 border border-zinc-500/20 text-xs space-y-1.5 text-zinc-700 dark:text-zinc-300">
              <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-bold">
                <AlertTriangle className="w-4 h-4" /> {pt.historicalClarificationsTitle}
              </div>
              <ul className="space-y-1 text-zinc-600 dark:text-zinc-400 list-disc list-inside">
                <li>
                  <strong className="text-zinc-900 dark:text-white font-bold">{yudanjaGuideData.authoritativeClarifications.hansooNote}</strong>
                </li>
                <li>
                  <strong className="text-zinc-900 dark:text-white font-bold">{yudanjaGuideData.authoritativeClarifications.ilyoNote}</strong>
                </li>
              </ul>
            </div>
          </div>

          {/* Taegeuk vs Yudanja Structural Comparison Table */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-base font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                <Table className="w-5 h-5 text-zinc-500" /> {yudanjaGuideData.contrastWithTaegeuk.title}
              </h3>
              <span className="text-xs font-bold text-zinc-500 px-2 py-0.5 rounded bg-zinc-500/10">
                {pt.kupVsDanBadge}
              </span>
            </div>
            <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400">
              {yudanjaGuideData.contrastWithTaegeuk.summary}
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-500 uppercase text-[11px]">
                    <th className="p-3">{pt.thDimension}</th>
                    <th className="p-3 text-brand-red">{pt.thTaegeukSeriesCol}</th>
                    <th className="p-3 text-zinc-500">{pt.thYudanjaSeriesCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
                  {yudanjaGuideData.contrastWithTaegeuk.points.map((ptItem, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                      <td className="p-3 font-bold text-zinc-900 dark:text-white">{ptItem.aspect}</td>
                      <td className="p-3 text-zinc-600 dark:text-zinc-400">{ptItem.taegeuk}</td>
                      <td className="p-3 text-zinc-900 dark:text-white font-bold">{ptItem.yudanja}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ================================================================ */}
          {/* THE OFFICIAL BLACK BELT DAN MASTERY MATRIX (1ST TO 9TH DAN)      */}
          {/* ================================================================ */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg sm:text-xl font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                  <Award className="w-5 h-5 text-zinc-500" /> {pt.danMasteryMatrixTitle}
                </h3>
                <p className="text-[13px] text-zinc-500 mt-0.5">
                  {pt.danMasteryMatrixSubtitle}
                </p>
              </div>

              {/* View Toggle: Official Table Mode vs Interactive Cards */}
              <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 shrink-0">
                <button
                  onClick={() => setDanViewMode('table')}
                  aria-pressed={danViewMode === 'table'}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    danViewMode === 'table'
                      ? 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <Table className="w-3.5 h-3.5" /> {pt.viewTableBtn}
                </button>
                <button
                  onClick={() => setDanViewMode('cards')}
                  aria-pressed={danViewMode === 'cards'}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    danViewMode === 'cards'
                      ? 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> {pt.viewCardsBtn}
                </button>
              </div>
            </div>

            {/* MODE 1: OFFICIAL MASTER TABLE (EXACT 1-TO-1 REPLICA OF WT/KUKKIWON SPEC) */}
            {danViewMode === 'table' && (
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
                <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 uppercase text-[11px] font-bold">
                        <th className="p-3 text-center border-r border-zinc-500/30">{pt.thDanLevel}</th>
                        <th className="p-3 text-center border-r border-zinc-500/30">{pt.thDanBelt}</th>
                        <th className="p-3 border-r border-zinc-500/30">{pt.thDanFormName}</th>
                        <th className="p-3 border-r border-zinc-500/30">{pt.thDanMeaningOfName}</th>
                        <th className="p-3 border-r border-zinc-500/30 text-center">{pt.thDanFloorPattern}</th>
                        <th className="p-3 border-r border-zinc-500/30">{pt.thDanMeaningOfSymbol}</th>
                        <th className="p-3 border-r border-zinc-500/30 text-center">{pt.thDanHanjaSymbol}</th>
                        <th className="p-3 border-r border-zinc-500/30">{pt.thDanMasterCharacteristic}</th>
                        <th className="p-3 text-center">{pt.thDanAction}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-800 dark:text-zinc-200 font-normal">
                      {yudanjaGuideData.floorPatterns.map((fp, idx) => {
                        const idMap: Record<number, string> = {
                          0: 'koryo',
                          1: 'keumgang',
                          2: 'taebaek',
                          3: 'pyongwon',
                          4: 'sipjin',
                          5: 'jitae',
                          6: 'cheonkwon',
                          7: 'hansu',
                          8: 'ilyeo',
                        }
                        const targetId = idMap[idx]

                        return (
                          <tr
                            key={idx}
                            className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/60 transition-colors"
                          >
                            {/* 1. Level */}
                            <td className="p-3 text-center font-bold text-zinc-900 dark:text-white whitespace-nowrap border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40">
                              {fp.danRank.split(' ')[0]}
                            </td>

                            {/* 2. Belt with gold stripes */}
                            <td className="p-3 text-center border-r border-zinc-200 dark:border-zinc-800 whitespace-nowrap">
                              <BlackBeltStripesBadge
                                stripes={fp.beltStripes || idx + 1}
                                roman={fp.beltStripeRoman}
                              />
                            </td>

                            {/* 3. Form Name */}
                            <td className="p-3 font-bold border-r border-zinc-200 dark:border-zinc-800 whitespace-nowrap">
                              <span className="text-zinc-900 dark:text-white block text-sm font-black">
                                {fp.name}
                              </span>
                              <span className="text-xs text-zinc-400 font-normal block">
                                {fp.koreanName}
                              </span>
                            </td>

                            {/* 4. Meaning of Name */}
                            <td className="p-3 border-r border-zinc-200 dark:border-zinc-800 max-w-[180px]">
                              <span className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                                {fp.meaningOfName || fp.characterMeaning}
                              </span>
                            </td>

                            {/* 5. Floor Pattern Shape */}
                            <td className="p-3 text-center border-r border-zinc-200 dark:border-zinc-800">
                              <span className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold text-xs inline-block">
                                {fp.floorPatternShape}
                              </span>
                            </td>

                            {/* 6. Meaning of Symbol */}
                            <td className="p-3 border-r border-zinc-200 dark:border-zinc-800 max-w-[200px]">
                              <span className="text-[13px] text-zinc-600 dark:text-zinc-400">
                                {fp.meaningOfSymbol || fp.characterMeaning}
                              </span>
                            </td>

                            {/* 7. Hanja Symbol */}
                            <td className="p-3 text-center border-r border-zinc-200 dark:border-zinc-800">
                              <span className="text-2xl font-black font-serif text-zinc-900 dark:text-white">
                                {fp.hanjaCharacter}
                              </span>
                            </td>

                            {/* 8. Characteristic of a Master */}
                            <td className="p-3 border-r border-zinc-200 dark:border-zinc-800">
                              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20 whitespace-nowrap">
                                {fp.masterCharacteristic || 'Master'}
                              </span>
                            </td>

                            {/* 9. Action Button */}
                            <td className="p-3 text-center whitespace-nowrap">
                              <button
                                onClick={() => {
                                  const found = items.find((i) => i.id === targetId)
                                  if (found) setSelectedPoomsae(decoratePoomsaeItem(found, language))
                                }}
                                className="px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white hover:border-brand-red hover:text-brand-red dark:hover:border-brand-red dark:hover:text-brand-red font-bold text-[11px] uppercase tracking-wider transition-colors cursor-pointer coarse:min-h-[44px]"
                              >
                                {pt.inspectFullDossierBtn}
                              </button>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Footnotes Callout Panel */}
                <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-2 text-zinc-600 dark:text-zinc-400">
                  <div className="text-zinc-900 dark:text-white font-bold text-xs uppercase flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-zinc-500" /> {pt.footnotesTitle}
                  </div>
                  <p className="leading-relaxed">
                    <strong className="text-zinc-800 dark:text-zinc-200">{pt.fnGeumgangTitle}</strong> {pt.fnGeumgangDesc}
                  </p>
                  <p className="leading-relaxed">
                    <strong className="text-zinc-800 dark:text-zinc-200">{pt.fnTaebaekTitle}</strong> {pt.fnTaebaekDesc}
                  </p>
                  <p className="leading-relaxed">
                    <strong className="text-zinc-800 dark:text-zinc-200">{pt.fnSipjinTitle}</strong> {pt.fnSipjinDesc}
                  </p>
                </div>
              </div>
            )}

            {/* MODE 2: INTERACTIVE VISUAL CARDS GRID */}
            {danViewMode === 'cards' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {combinedYudanjaCards.map((fp, idx) => (
                  <div
                    key={`dan-card-${fp.targetId}-${idx}`}
                    className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-zinc-500/40 transition-all text-xs flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <BlackBeltStripesBadge
                          stripes={fp.beltStripes || idx + 1}
                          roman={fp.beltStripeRoman}
                        />
                        <span className="text-2xl font-bold font-serif text-zinc-500">
                          {fp.hanjaCharacter}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <h4 className="text-base font-black uppercase text-zinc-900 dark:text-white">
                            {fp.name}
                          </h4>
                          <span className="text-xs text-zinc-400">{fp.koreanName}</span>
                        </div>
                        <span className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mt-0.5">
                          {pt.cardMeaningLabel} {fp.meaningOfName || fp.characterMeaning}
                        </span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 space-y-1 text-xs">
                        <div className="text-zinc-500">
                          <strong>{pt.cardSymbolLabel}</strong> {fp.meaningOfSymbol || fp.characterMeaning}
                        </div>
                        <div className="text-zinc-500">
                          <strong>{pt.cardFloorLabel}</strong> {fp.floorPatternShape}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-zinc-400 uppercase">{pt.cardCharacteristicLabel}</span>
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20">
                          {fp.masterCharacteristic || 'Master'}
                        </span>
                      </div>

                      {fp.philosophicalEssence && (
                        <p className="text-zinc-600 dark:text-zinc-400 text-[13px] pt-2 border-t border-zinc-100 dark:border-zinc-800 leading-relaxed font-sans">
                          <strong>{pt.cardPhilosophicalLabel}</strong> {fp.philosophicalEssence}
                        </p>
                      )}

                      {fp.keyTechniques && (
                        <div className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500">
                          <strong className="text-zinc-700 dark:text-zinc-300">{pt.cardKeyTechLabel}</strong> {fp.keyTechniques}
                        </div>
                      )}

                      {fp.historicalCorrectionNote && (
                        <div className="p-2.5 rounded-lg bg-zinc-500/10 text-[11px] text-zinc-700 dark:text-zinc-400">
                          {fp.historicalCorrectionNote}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                      <span className="text-[11px] text-zinc-400">{fp.totalMoves} {pt.movesLabel}</span>
                      <button
                        onClick={() => {
                          const found = items.find((i) => i.id === fp.targetId)
                          if (found) setSelectedPoomsae(decoratePoomsaeItem(found, language))
                        }}
                        className="text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer coarse:min-h-[44px]"
                      >
                        {pt.inspectPairBtn} <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Gradings & Tournament Competition Dynamics */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h3 className="text-base sm:text-lg font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
              <Zap className="w-5 h-5 text-zinc-500" /> {yudanjaGuideData.gradingsAndCompetition.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="font-bold text-zinc-900 dark:text-white block uppercase text-[11px]">
                  {pt.nonLinearDanProgressionTitle}
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {yudanjaGuideData.gradingsAndCompetition.nonLinearProgression}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="font-bold text-zinc-900 dark:text-white block uppercase text-[11px]">
                  {pt.competitionDynamicsTitle}
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {yudanjaGuideData.gradingsAndCompetition.competitionDynamics}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="font-bold text-zinc-900 dark:text-white block uppercase text-[11px]">
                  {pt.selfDefenseBunkaiTitle}
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {yudanjaGuideData.gradingsAndCompetition.selfDefenseBunkai}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      </div>

      {/* ==================================================================== */}
      {/* 5. DEEP-DIVE COMPREHENSIVE DOSSIER MODAL WITH PRACTICE STEPPER */}
      {/* ==================================================================== */}
      {selectedPoomsae && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-10 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedPoomsae(null)}
          ref={dossierDialogRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-labelledby="poomsae-modal-title"
        >
          <div
            className="relative w-full max-w-4xl max-h-[92dvh] sm:max-h-[90dvh] bg-white dark:bg-zinc-900 rounded-t-2xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-y-auto flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Quick Navigation */}
            <div className="sticky top-0 z-20 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md p-4 sm:p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="text-xl sm:text-2xl font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-brand-red/10 text-brand-red border border-brand-red/20 shrink-0">
                  {selectedPoomsae.diagramSymbol?.split(' ')[0] || selectedPoomsae.trigramSymbol?.split(' ')[0] || '品'}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2">
                    <span className="text-[11px] font-bold uppercase text-brand-red min-w-0 break-words">
                      {seriesConfig[selectedPoomsae.poomsaeSeries || 'taegeuk'].title}
                    </span>
                    <span className="text-zinc-300 dark:text-zinc-700 shrink-0 max-sm:hidden">&bull;</span>
                    <span className="text-[11px] text-zinc-500 min-w-0 break-words">
                      {selectedPoomsae.beltLevel}
                    </span>
                  </div>
                  <h3 id="poomsae-modal-title" className="text-base sm:text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white min-w-0 break-words">
                    {selectedPoomsae.name}
                  </h3>
                </div>
              </div>

              {/* Header Right: Prev/Next Quick Navigation + Full Page + Close */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <div className="hidden sm:flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-lg">
                  <button
                    onClick={handlePrevPoomsae}
                    disabled={currentModalIndex <= 0}
                    title="Previous Form"
                    className="flex items-center justify-center p-1.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-zinc-600 dark:text-zinc-300 coarse:min-h-[44px] coarse:min-w-[44px]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] text-zinc-500 px-1">
                    {currentModalIndex + 1}/{modalItems.length}
                  </span>
                  <button
                    onClick={handleNextPoomsae}
                    disabled={currentModalIndex >= modalItems.length - 1}
                    title="Next Form"
                    className="flex items-center justify-center p-1.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-zinc-600 dark:text-zinc-300 coarse:min-h-[44px] coarse:min-w-[44px]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <Link
                  href={`/library/poomsae/${selectedPoomsae.slug}`}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg coarse:min-h-[44px] bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs text-zinc-700 dark:text-zinc-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> {pt.fullPageBtn}
                </Link>

                <button
                  onClick={() => setSelectedPoomsae(null)}
                  className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Close dossier"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="p-5 sm:p-8 space-y-6">
              {/* Top Attribute Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[11px] text-zinc-400 uppercase block">{pt.trigramLabel}</span>
                  <strong className="text-zinc-900 dark:text-white text-xs block mt-0.5">
                    {selectedPoomsae.trigramSymbol || selectedPoomsae.diagramSymbol || 'None'}
                  </strong>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[11px] text-zinc-400 uppercase block">{pt.hanjaElementLabel}</span>
                  <strong className="text-zinc-900 dark:text-white text-xs block mt-0.5 min-w-0 break-words">
                    {selectedPoomsae.trigramHanja || selectedPoomsae.yinyangElement || 'Martial Form'}
                  </strong>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[11px] text-zinc-400 uppercase block">{pt.movementCountLabel}</span>
                  <strong className="text-zinc-900 dark:text-white text-xs block mt-0.5">
                    {selectedPoomsae.totalMovements} {pt.movesLabel}
                  </strong>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[11px] text-zinc-400 uppercase block">{pt.tempoLabel}</span>
                  <strong className="text-zinc-900 dark:text-white text-xs block mt-0.5">
                    {selectedPoomsae.performanceDuration || 'approx. 45 sec'}
                  </strong>
                </div>
              </div>

              {/* Duality Opposition Counterpart Notice (If Taegeuk) */}
              {selectedPoomsae.poomsaeSeries === 'taegeuk' && (() => {
                const counterpart = getTaegeukCounterpart(selectedPoomsae.id)
                if (!counterpart) return null

                return (
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[11px] uppercase font-bold text-brand-red flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-brand-red" /> {pt.dualityPairTitle}
                      </span>
                      <p className="text-zinc-800 dark:text-zinc-200">
                        {pt.oppositeCounterpartLabel} <strong>{counterpart.name}</strong> ({counterpart.trigramSymbol || counterpart.diagramSymbol}) &bull; {counterpart.yinyangElement?.split('(')[0]}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedPoomsae(decoratePoomsaeItem(counterpart, language))}
                      className="px-3 py-1.5 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-black font-bold text-xs hover:bg-brand-red dark:hover:bg-brand-red dark:hover:text-white transition-colors cursor-pointer shrink-0 coarse:min-h-[44px]"
                    >
                      {pt.switchToOppositeBtn}
                    </button>
                  </div>
                )
              })()}

              {/* Taegeuk Jooyeok Trigram & Philosophical Directive Dossier (If Taegeuk) */}
              {selectedPoomsae.taegeukPhilosophy && (
                <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700/80 space-y-5">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-3xl font-serif text-brand-red font-bold select-none">
                        {selectedPoomsae.taegeukPhilosophy.trigramSymbol}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] uppercase tracking-wider text-brand-red font-bold">
                            {pt.jooyeokTrigramLineage}
                          </span>
                          <span className="text-zinc-500">&bull;</span>
                          <span className="text-[11px] text-zinc-700 dark:text-zinc-300 font-semibold">
                            {pt.rankPrefix} {selectedPoomsae.taegeukPhilosophy.practitionerRank}
                          </span>
                          {selectedPoomsae.taegeukPhilosophy.flagPresence && (
                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-zinc-500/20 text-zinc-700 dark:text-zinc-300 border border-zinc-500/40">
                              {pt.taegukkiTrigramBadge}
                            </span>
                          )}
                        </div>
                        <h4 className="text-lg sm:text-xl font-black tracking-tight text-zinc-900 dark:text-white mt-0.5">
                          {selectedPoomsae.taegeukPhilosophy.trigramName} &bull; {selectedPoomsae.taegeukPhilosophy.koreanTrigramName} &bull; {selectedPoomsae.taegeukPhilosophy.naturalElement}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider bg-brand-red/20 text-brand-red border border-brand-red/40 shadow-sm">
                        {pt.elementPrefix} {selectedPoomsae.taegeukPhilosophy.naturalElement.split('(')[0].trim()}
                      </span>
                    </div>
                  </div>

                  {/* Core Concept & Philosophical Directive */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1.5">
                      <span className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold block">
                        {pt.coreUniversalConceptTitle}
                      </span>
                      <p className="text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed text-[13px]">
                        {selectedPoomsae.taegeukPhilosophy.coreConcept}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1.5">
                      <span className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold block">
                        {pt.cosmicDialecticTitle}
                      </span>
                      <p className="text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed text-[13px]">
                        {selectedPoomsae.taegeukPhilosophy.dialecticRole || 'Maintains universal equilibrium across the 8 trigrams.'}
                      </p>
                    </div>
                  </div>

                  {/* Philosophical Execution Directive */}
                  <div className="p-4 rounded-xl bg-brand-red/10 border border-brand-red/30 space-y-1.5">
                    <div className="flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" /> {pt.philosophicalDirectiveTitle}
                    </div>
                    <p className="text-zinc-800 dark:text-zinc-200 font-sans leading-relaxed text-[13px] sm:text-sm">
                      {selectedPoomsae.taegeukPhilosophy.philosophicalDirective}
                    </p>
                  </div>

                  {/* Introduced Key Techniques */}
                  {selectedPoomsae.taegeukPhilosophy.introducedKeyTechniques?.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <span className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold block">
                        {pt.introducedKeyTechTitle}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedPoomsae.taegeukPhilosophy.introducedKeyTechniques.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 font-sans flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Wang (王) Floor Line & Stepping Law Matrix */}
                  {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines && (
                    <div className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                          <Footprints className="w-4 h-4 text-brand-red" />
                          <span>{pt.wangFloorDynamicsTitle}</span>
                        </div>
                        <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                          Southwick Stepping Rule
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        <div className="lg:col-span-5">
                          <WangFloorPlanVisualizer
                            compact
                            language={language}
                            trigramLines={selectedPoomsae.taegeukPhilosophy.trigramLines}
                            wangFloorPlanLines={selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines}
                            formName={selectedPoomsae.name}
                            trigramSymbol={selectedPoomsae.taegeukPhilosophy.trigramSymbol}
                            elementName={selectedPoomsae.taegeukPhilosophy.naturalElement}
                          />
                        </div>

                        <div className="lg:col-span-7 space-y-2.5 text-xs">
                          {/* Line 1 Top */}
                          <div className="p-3 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-brand-red">Line 1 (Top / Heaven)</span>
                              <span
                                className={`text-[11px] px-1.5 py-0.5 rounded font-bold ${
                                  selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line1Top.isYang
                                    ? 'bg-zinc-500/20 text-zinc-300'
                                    : 'bg-zinc-500/20 text-zinc-300'
                                }`}
                              >
                                {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line1Top.isYang ? pt.solidYangBadge : pt.brokenUmBadge}
                              </span>
                            </div>
                            <span className="text-[11px] text-zinc-600 dark:text-zinc-400 block">
                              {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line1Top.stepsRange}
                            </span>
                            <p className="text-[13px] text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                              {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line1Top.explanation}
                            </p>
                          </div>

                          {/* Line 2 Middle */}
                          <div className="p-3 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Line 2 (Middle / Man)</span>
                              <span
                                className={`text-[11px] px-1.5 py-0.5 rounded font-bold ${
                                  selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line2Middle.isYang
                                    ? 'bg-zinc-500/20 text-zinc-300'
                                    : 'bg-zinc-500/20 text-zinc-300'
                                }`}
                              >
                                {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line2Middle.isYang ? pt.solidYangBadge : pt.brokenUmBadge}
                              </span>
                            </div>
                            <span className="text-[11px] text-zinc-600 dark:text-zinc-400 block">
                              {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line2Middle.stepsRange}
                            </span>
                            <p className="text-[13px] text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                              {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line2Middle.explanation}
                            </p>
                          </div>

                          {/* Line 3 Bottom */}
                          <div className="p-3 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Line 3 (Bottom / Earth)</span>
                              <span
                                className={`text-[11px] px-1.5 py-0.5 rounded font-bold ${
                                  selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.isYang
                                    ? 'bg-zinc-500/20 text-zinc-300'
                                    : 'bg-zinc-500/20 text-zinc-300'
                                }`}
                              >
                                {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.isYang ? pt.solidYangBadge : pt.brokenUmBadge}
                              </span>
                            </div>
                            <span className="text-[11px] text-zinc-600 dark:text-zinc-400 block">
                              {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.stepsRange}
                            </span>
                            <p className="text-[13px] text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                              {selectedPoomsae.taegeukPhilosophy.wangFloorPlanLines.line3Bottom.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Clock Trajectory & Kihap Indicator */}
                  {(selectedPoomsae.taegeukPhilosophy.clockTrajectory || selectedPoomsae.taegeukPhilosophy.kihapSteps) && (
                    <div className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-3">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                          <Compass className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                          <span>{pt.fourPointClockTitle}</span>
                        </div>
                        {selectedPoomsae.taegeukPhilosophy.kihapSteps && (
                          <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-400/10 px-2.5 py-0.5 rounded-full border border-zinc-400/20">
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{pt.kihapStepPrefix} {selectedPoomsae.taegeukPhilosophy.kihapSteps.join(' & ')}</span>
                          </div>
                        )}
                      </div>

                      {selectedPoomsae.taegeukPhilosophy.clockTrajectory && (
                        <ClockCompassDial
                          compact
                          language={language}
                          trajectory={selectedPoomsae.taegeukPhilosophy.clockTrajectory}
                        />
                      )}
                    </div>
                  )}

                  {/* WT Competition Scoring Guidelines */}
                  {selectedPoomsae.taegeukPhilosophy.wtCompetitionScoring && (
                    <div className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                          <Shield className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                          <span>{pt.wtCompetitionScoringTitle}</span>
                        </div>
                        <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                          {pt.targetDurationPrefix} {selectedPoomsae.taegeukPhilosophy.wtCompetitionScoring.targetDuration}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        {/* Major Deductions */}
                        <div className="p-3 rounded-lg bg-red-950/30 border border-red-500/30 space-y-1.5">
                          <span className="text-[11px] font-bold text-red-600 dark:text-red-400 uppercase block">
                            {pt.majorDeductionsTitle}
                          </span>
                          <ul className="space-y-1 text-zinc-700 dark:text-zinc-300 text-[13px]">
                            {selectedPoomsae.taegeukPhilosophy.wtCompetitionScoring.majorDeductions.map((ded, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-red-600 dark:text-red-400 mt-0.5">&bull;</span>
                                <span>{ded}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Minor Deductions */}
                        <div className="p-3 rounded-lg bg-white dark:bg-zinc-950/30 border border-zinc-500/30 space-y-1.5">
                          <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase block">
                            {pt.minorDeductionsTitle}
                          </span>
                          <ul className="space-y-1 text-zinc-700 dark:text-zinc-300 text-[13px]">
                            {selectedPoomsae.taegeukPhilosophy.wtCompetitionScoring.minorDeductions.map((ded, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-zinc-600 dark:text-zinc-400 mt-0.5">&bull;</span>
                                <span>{ded}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 8 Execution Principles Tailored to Form */}
                  {selectedPoomsae.taegeukPhilosophy.executionPrinciples &&
                    selectedPoomsae.taegeukPhilosophy.executionPrinciples.length > 0 && (
                      <div className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-2">
                        <span className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider block">
                          {pt.eightPillarsCuesTitle}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                          {selectedPoomsae.taegeukPhilosophy.executionPrinciples.map((principle, idx) => (
                            <div
                              key={idx}
                              className="p-2 rounded bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 leading-relaxed flex items-start gap-1.5"
                            >
                              <span className="text-brand-red font-bold mt-0.5">&bull;</span>
                              <span>{principle}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              )}

              {/* Black Belt Dan Mastery Specification Dossier (If High Dan) */}
              {selectedPoomsae.danMastery && (
                <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700/80 space-y-5">
                  {/* Banner Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-3">
                      <BlackBeltStripesBadge
                        stripes={selectedPoomsae.danMastery.beltStripes}
                        roman={selectedPoomsae.danMastery.beltStripeRoman}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold">
                            {pt.danMasteryOfficialTitle}
                          </span>
                          <span className="text-zinc-500">&bull;</span>
                          <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-semibold">
                            {selectedPoomsae.danMastery.danRank} ({selectedPoomsae.danMastery.koreanDanRank})
                          </span>
                        </div>
                        <h4 className="text-lg sm:text-xl font-black tracking-tight text-zinc-900 dark:text-white mt-0.5">
                          {selectedPoomsae.danMastery.formName} ({selectedPoomsae.danMastery.koreanFormName})
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider bg-zinc-400/20 text-zinc-700 dark:text-zinc-300 border border-zinc-400/40 shadow-sm">
                        {pt.thDanMasterCharacteristic}: {selectedPoomsae.danMastery.masterCharacteristic}
                      </span>
                    </div>
                  </div>

                  {/* 4-Column Attribute Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1">
                      <span className="text-[11px] text-zinc-600 dark:text-zinc-400 uppercase block">{pt.thDanMeaningOfName}</span>
                      <strong className="text-zinc-900 dark:text-zinc-100 text-xs block">
                        {selectedPoomsae.danMastery.meaningOfName}
                      </strong>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1">
                      <span className="text-[11px] text-zinc-600 dark:text-zinc-400 uppercase block">{pt.thDanFloorPattern}</span>
                      <strong className="text-zinc-600 dark:text-zinc-400 text-xs block font-bold">
                        {selectedPoomsae.danMastery.floorPatternName}
                      </strong>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1">
                      <span className="text-[11px] text-zinc-600 dark:text-zinc-400 uppercase block">{pt.thDanHanjaSymbol}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-black font-serif text-zinc-600 dark:text-zinc-400">
                          {selectedPoomsae.danMastery.symbol}
                        </span>
                        <strong className="text-zinc-800 dark:text-zinc-200 text-xs min-w-0 break-words">
                          {selectedPoomsae.danMastery.meaningOfSymbol}
                        </strong>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1">
                      <span className="text-[11px] text-zinc-600 dark:text-zinc-400 uppercase block">{pt.thDanMasterCharacteristic}</span>
                      <strong className="text-zinc-700 dark:text-zinc-300 text-xs block">
                        {selectedPoomsae.danMastery.masterCharacteristic}
                      </strong>
                    </div>
                  </div>

                  {/* Master's Philosophical Mandate */}
                  <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs">
                    <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-bold text-[11px] uppercase tracking-wider">
                      <Award className="w-3.5 h-3.5" /> {pt.danMasteryDoctrineTitle}
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-[13px]">
                      {selectedPoomsae.danMastery.philosophicalMandate}
                    </p>
                  </div>

                  {/* Ready Stance (Junbi-seogi) Callout */}
                  {selectedPoomsae.danMastery.junbiSeogi && (
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-950/30 border border-zinc-500/30 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-bold text-[11px] uppercase tracking-wider">
                        <Footprints className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400" /> {pt.junbiSeogiTitle}
                      </div>
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-[13px]">
                        {selectedPoomsae.danMastery.junbiSeogi}
                      </p>
                    </div>
                  )}

                  {/* Newly Introduced Key Techniques Chips */}
                  {selectedPoomsae.danMastery.introducedKeyTechniques &&
                    selectedPoomsae.danMastery.introducedKeyTechniques.length > 0 && (
                      <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-2.5 text-xs">
                        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-bold text-[11px] uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5" /> {pt.introducedKeyTechTitle}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedPoomsae.danMastery.introducedKeyTechniques.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-md text-xs bg-zinc-100 dark:bg-zinc-800/90 text-zinc-800 dark:text-zinc-200 border border-zinc-500/20 hover:border-zinc-400/40 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* Movement Characteristics */}
                  {selectedPoomsae.danMastery.movementCharacteristics && (
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-bold text-[11px] uppercase tracking-wider">
                        <Zap className="w-3.5 h-3.5" /> {pt.dynamicMovementCharsTitle}
                      </div>
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-[13px]">
                        {selectedPoomsae.danMastery.movementCharacteristics}
                      </p>
                    </div>
                  )}

                  {/* Classical Origin & Historical Lineage */}
                  {selectedPoomsae.danMastery.historicalEtymology && (
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 font-bold text-[11px] uppercase tracking-wider">
                        <BookOpen className="w-3.5 h-3.5" /> {pt.classicalLineageTitle}
                      </div>
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-[13px]">
                        {selectedPoomsae.danMastery.historicalEtymology}
                      </p>
                    </div>
                  )}

                  {/* Footnote if available */}
                  {selectedPoomsae.danMastery.nameFootnote && (
                    <div className="p-3 rounded-lg bg-zinc-500/10 border border-zinc-500/20 text-[13px] text-zinc-200/90 leading-relaxed">
                      <strong>{pt.etymologyNoteLabel}</strong> {selectedPoomsae.danMastery.nameFootnote}
                    </div>
                  )}
                </div>
              )}

              {/* Kukkiwon New Poomsae Specification Dossier (If New Poomsae) */}
              {selectedPoomsae.newPoomsaeSpec && (
                <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-500/30 space-y-5 relative overflow-hidden">

                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700/60 flex items-center justify-center text-lg font-black text-zinc-600 dark:text-zinc-400 shrink-0">
                        #{selectedPoomsae.newPoomsaeSpec.formNumber.toString().padStart(2, '0')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold">
                            {pt.newPoomsaeBadge}
                          </span>
                          <span className="text-zinc-500">&bull;</span>
                          <span className="text-[11px] text-zinc-700 dark:text-zinc-300 font-semibold">
                            {selectedPoomsae.newPoomsaeSpec.targetAge}
                          </span>
                        </div>
                        <h4 className="text-lg sm:text-xl font-black tracking-tight text-zinc-900 dark:text-white mt-0.5 flex items-center gap-2 flex-wrap">
                          <span>{selectedPoomsae.newPoomsaeSpec.koreanName}</span>
                          <span className="text-zinc-500 text-sm font-normal">({selectedPoomsae.romanized})</span>
                          <span className="text-zinc-600">&bull;</span>
                          <span className="text-zinc-600 dark:text-zinc-400">{selectedPoomsae.newPoomsaeSpec.englishConcept}</span>
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider bg-zinc-500/20 text-zinc-700 dark:text-zinc-300 border border-zinc-500/40 shadow-sm flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {selectedPoomsae.newPoomsaeSpec.officialDuration}
                      </span>
                    </div>
                  </div>

                  {/* 3-Column Attribute Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs relative z-10">
                    <div className="p-3.5 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1">
                      <span className="text-[11px] text-zinc-700 dark:text-zinc-300 uppercase block font-bold">{pt.floorLineSymbolTitle}</span>
                      <strong className="text-zinc-900 dark:text-zinc-100 text-[13px] block leading-relaxed">
                        {selectedPoomsae.newPoomsaeSpec.lineSymbolMeaning}
                      </strong>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1">
                      <span className="text-[11px] text-zinc-700 dark:text-zinc-300 uppercase block font-bold">{pt.officialKukkiwonMeaningTitle}</span>
                      <strong className="text-zinc-800 dark:text-zinc-200 text-[13px] block leading-relaxed">
                        {selectedPoomsae.newPoomsaeSpec.officialMeaning}
                      </strong>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/[0.03] dark:bg-white/5 border border-zinc-900/10 dark:border-white/10 space-y-1">
                      <span className="text-[11px] text-zinc-700 dark:text-zinc-300 uppercase block font-bold">{pt.targetAgeRationaleTitle}</span>
                      <strong className="text-zinc-700 dark:text-zinc-300 text-[13px] block leading-relaxed">
                        {selectedPoomsae.newPoomsaeSpec.developmentRationale || `Engineered specifically for ${selectedPoomsae.newPoomsaeSpec.targetAge}.`}
                      </strong>
                    </div>
                  </div>

                  {/* Technical Characteristics (Kicks & Hands) */}
                  {selectedPoomsae.newPoomsaeSpec.technicalCharacteristics && (
                    <div className="p-4 rounded-xl bg-white dark:bg-zinc-950/30 border border-zinc-200 dark:border-zinc-800/40 space-y-3 relative z-10 text-xs">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 font-bold text-[11px] uppercase tracking-wider">
                          <Zap className="w-3.5 h-3.5" /> {pt.technicalArsenalTitle}
                        </div>
                        {selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.specialtyFocus && (
                          <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-sans">
                            {selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.specialtyFocus}
                          </span>
                        )}
                      </div>

                      {/* Signature Kicks */}
                      {selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.signatureKicks &&
                        selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.signatureKicks.length > 0 && (
                          <div className="space-y-1.5">
                            <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 font-bold block">
                              {pt.signatureKicksTitle}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.signatureKicks.map((kick, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 font-sans flex items-center gap-1.5"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                                  {kick}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                      {/* Signature Hands */}
                      {selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.signatureHands &&
                        selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.signatureHands.length > 0 && (
                          <div className="space-y-1.5 pt-1">
                            <span className="text-[11px] uppercase text-zinc-600 dark:text-zinc-400 font-bold block">
                              {pt.signatureHandsTitle}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {selectedPoomsae.newPoomsaeSpec.technicalCharacteristics.signatureHands.map((hand, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 font-sans flex items-center gap-1.5"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                                  {hand}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>
                  )}

                  {/* Etymology / Classical Origin Note if available */}
                  {selectedPoomsae.newPoomsaeSpec.etymologyOrigin && (
                    <div className="p-3 rounded-lg bg-zinc-500/10 border border-zinc-500/20 text-[13px] text-zinc-200/90 leading-relaxed relative z-10">
                      <strong>{pt.classicalLineageTitle}</strong> {selectedPoomsae.newPoomsaeSpec.etymologyOrigin}
                    </div>
                  )}
                </div>
              )}

              {/* Meaning, Philosophy & Yin-Yang Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-brand-red" />
                    <h4 className="text-xs font-bold uppercase text-zinc-900 dark:text-white">
                      {pt.philosophicalMeaningTitle}
                    </h4>
                  </div>
                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {selectedPoomsae.meaning || selectedPoomsae.summary}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-zinc-500" />
                    <h4 className="text-xs font-bold uppercase text-zinc-900 dark:text-white">
                      {pt.yinYangDynamicsTitle}
                    </h4>
                  </div>
                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {selectedPoomsae.philosophy || selectedPoomsae.yinyangElement || 'Harmonious integration of body and mind.'}
                  </p>
                </div>
              </div>

              {/* Line Geometry & Diagram Notation */}
              <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-zinc-500" />
                    <h4 className="text-xs font-bold uppercase text-zinc-900 dark:text-white">
                      {pt.spatialGeometryTitle}
                    </h4>
                  </div>
                  <span className="text-xs text-zinc-400">
                    {pt.lineSymbolPrefix} {selectedPoomsae.poomsaeLineShape || selectedPoomsae.diagramSymbol}
                  </span>
                </div>
                <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {pt.ringGeometryDescPrefix} ({selectedPoomsae.poomsaeLineShape || selectedPoomsae.diagramSymbol}) {pt.ringGeometryDescSuffix}
                </p>
              </div>

              {/* Modal Sub-Tabs: Sequence | Terminology | Coaching Tips */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
                <button
                  onClick={() => setStepViewMode('list')}
                  aria-pressed={stepViewMode === 'list' || stepViewMode === 'stepper'}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    stepViewMode === 'list' || stepViewMode === 'stepper'
                      ? 'bg-white dark:bg-zinc-900 text-brand-red shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <Footprints className="w-3.5 h-3.5 inline mr-1" /> {pt.movementSequenceTitle} ({totalSteps})
                </button>

                {terminologyList.length > 0 && (
                  <button
                    onClick={() => setStepViewMode('terminology' as any)}
                    aria-pressed={(stepViewMode as string) === 'terminology'}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      (stepViewMode as string) === 'terminology'
                        ? 'bg-white dark:bg-zinc-900 text-brand-red shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 inline mr-1" /> {pt.terminologyTitle} ({terminologyList.length})
                  </button>
                )}

                {coachingTipsList.length > 0 && (
                  <button
                    onClick={() => setStepViewMode('tips' as any)}
                    aria-pressed={(stepViewMode as string) === 'tips'}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      (stepViewMode as string) === 'tips'
                        ? 'bg-white dark:bg-zinc-900 text-brand-red shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 inline mr-1" /> {pt.coachingTipsTitle} ({coachingTipsList.length})
                  </button>
                )}
              </div>

              {/* STEP BREAKDOWN (LIST VS STEPPER) */}
              {(stepViewMode === 'list' || stepViewMode === 'stepper') && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-zinc-500" />
                      <h4 className="text-sm font-black uppercase text-zinc-900 dark:text-white tracking-tight">
                        {pt.stepBreakdownTitle} ({totalSteps} {pt.movesLabel})
                      </h4>
                    </div>

                    {hasSteps && (
                      <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-lg self-start sm:self-auto">
                        <button
                          onClick={() => setStepViewMode('list')}
                          aria-pressed={stepViewMode === 'list'}
                          className={`px-3 py-1 rounded text-xs cursor-pointer transition-colors ${
                            stepViewMode === 'list'
                              ? 'bg-white dark:bg-zinc-900 font-bold text-brand-red shadow-sm'
                              : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                          }`}
                        >
                          {pt.stepperListMode}
                        </button>
                        <button
                          onClick={() => setStepViewMode('stepper')}
                          aria-pressed={stepViewMode === 'stepper'}
                          className={`px-3 py-1 rounded text-xs cursor-pointer transition-colors ${
                            stepViewMode === 'stepper'
                              ? 'bg-white dark:bg-zinc-900 font-bold text-brand-red shadow-sm'
                              : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                          }`}
                        >
                          {pt.stepperInteractiveMode}
                        </button>
                      </div>
                    )}
                  </div>

                  {!hasSteps && (
                    <div className="p-8 text-center rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
                      <Footprints className="w-8 h-8 text-zinc-400 mx-auto" />
                      <p className="text-xs text-zinc-500">
                        {pt.stepsCuratedNotice}
                      </p>
                    </div>
                  )}

                  {/* SEQUENTIAL LIST */}
                  {hasSteps && stepViewMode === 'list' && (
                    <div className="space-y-2">
                      {steps.map((step, index) => {
                        const isKihap = (step || '').toLowerCase().includes('kihap')
                        return (
                          <div
                            key={`step-${selectedPoomsae.id}-${index}`}
                            className={`p-3.5 rounded-xl border text-xs flex items-start gap-3 transition-colors ${
                              isKihap
                                ? 'bg-brand-red/5 dark:bg-brand-red/10 border-brand-red/30 text-zinc-900 dark:text-white'
                                : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-[11px] shrink-0 ${
                                isKihap
                                  ? 'bg-brand-red text-white'
                                  : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                              }`}
                            >
                              {index + 1}
                            </span>
                            <div className="space-y-0.5">
                              <p className="leading-relaxed">{step}</p>
                              {isKihap && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-red uppercase">
                                  <Volume2 className="w-3 h-3" /> {pt.mandatoryKihapLabel}
                                </span>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {/* INTERACTIVE PRACTICE STEPPER */}
                  {hasSteps && stepViewMode === 'stepper' && (
                    <div className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[11px] text-zinc-400 uppercase">
                          <span>
                            {pt.stepperMove} {safeStepIndex + 1} {pt.stepperOf} {totalSteps}
                          </span>
                          <span>{stepProgressPercent}% {pt.completedLabel}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                          <div
                            className="h-full bg-brand-red transition-all duration-300"
                            style={{
                              width: `${stepProgressPercent}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-lg bg-brand-red text-white text-xs font-bold">
                            {pt.stepperMove} #{safeStepIndex + 1}
                          </span>
                          {isCurrentStepKihap && (
                            <span className="px-2.5 py-0.5 rounded bg-brand-red/10 text-brand-red text-[11px] font-bold uppercase inline-flex items-center gap-1">
                              <Volume2 className="w-3 h-3" /> {pt.kihapRequiredBadge}
                            </span>
                          )}
                        </div>

                        <p className="text-sm text-zinc-900 dark:text-white leading-relaxed">
                          {currentStepText}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-2">
                        <button
                          onClick={() => setCurrentStepIndex((prev) => Math.max(0, prev - 1))}
                          disabled={safeStepIndex === 0}
                          className="px-4 py-2 rounded-xl bg-zinc-200 dark:bg-zinc-800 disabled:opacity-40 text-xs font-bold cursor-pointer hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors flex items-center gap-1"
                        >
                          <ChevronLeft className="w-4 h-4" /> {pt.prevMoveBtn}
                        </button>

                        <button
                          onClick={() => setCurrentStepIndex(0)}
                          className="px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> {pt.restartMoveBtn}
                        </button>

                        <button
                          onClick={() =>
                            setCurrentStepIndex((prev) =>
                              Math.min(totalSteps - 1, prev + 1)
                            )
                          }
                          disabled={safeStepIndex >= totalSteps - 1}
                          className="px-4 py-2 rounded-xl bg-brand-red disabled:opacity-40 text-white text-xs font-bold cursor-pointer hover:bg-brand-red/90 transition-colors flex items-center gap-1"
                        >
                          {pt.nextMoveBtn} <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* KOREAN TERMINOLOGY GLOSSARY */}
              {(stepViewMode as string) === 'terminology' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
                    <h4 className="text-sm font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-brand-red" /> {pt.terminologyTitle}
                    </h4>
                    <span className="text-xs text-zinc-400">{terminologyList.length} {pt.termsDocumentedSuffix}</span>
                  </div>

                  {terminologyList.length === 0 ? (
                    <div className="p-8 text-center rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500">
                      {pt.termsCuratedNotice}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {terminologyList.map((term, tIdx) => (
                        <div
                          key={`term-${selectedPoomsae.id}-${tIdx}`}
                          className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <strong className="text-sm font-bold text-zinc-900 dark:text-white">
                              {term.korean}
                            </strong>
                            {term.category && (
                              <span className="text-[11px] uppercase px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold">
                                {term.category}
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-bold text-brand-red">
                            {term.romanized}
                          </div>
                          <p className="text-zinc-600 dark:text-zinc-400 text-[13px]">
                            {term.english}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* MASTER COACHING TIPS */}
              {(stepViewMode as string) === 'tips' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
                    <h4 className="text-sm font-black uppercase text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                      <Zap className="w-4 h-4 text-zinc-500" /> {pt.coachingTipsTitle}
                    </h4>
                    <span className="text-xs text-zinc-400">{pt.officialPracticalPointers}</span>
                  </div>

                  {coachingTipsList.length === 0 ? (
                    <div className="p-8 text-center rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500">
                      {pt.tipsCuratedNotice}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {coachingTipsList.map((tip, tipIdx) => (
                        <div
                          key={`tip-${selectedPoomsae.id}-${tipIdx}`}
                          className="p-4 rounded-xl bg-zinc-500/5 dark:bg-zinc-500/10 border border-zinc-500/20 text-xs space-y-1"
                        >
                          <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-bold">
                            <Check className="w-3.5 h-3.5" /> {pt.coachingInsightPrefix} #{tipIdx + 1}
                          </div>
                          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                            {tip}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Biomechanical Cues & Common Errors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {keyDetailsList.length > 0 && (
                  <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-zinc-500" />
                      <h4 className="text-xs font-bold uppercase text-zinc-900 dark:text-white">
                        {pt.biomechanicalCuesTitle}
                      </h4>
                    </div>
                    <ul className="space-y-1.5 text-[13px] text-zinc-600 dark:text-zinc-400">
                      {keyDetailsList.map((cue, idx) => (
                        <li key={`cue-${selectedPoomsae.id}-${idx}`} className="flex items-start gap-2">
                          <span className="text-zinc-500 font-bold">&bull;</span>
                          <span>{cue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {commonMistakesList.length > 0 && (
                  <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-zinc-500" />
                      <h4 className="text-xs font-bold uppercase text-zinc-900 dark:text-white">
                        {pt.deductionsTitle}
                      </h4>
                    </div>
                    <ul className="space-y-1.5 text-[13px] text-zinc-600 dark:text-zinc-400">
                      {commonMistakesList.map((err, idx) => (
                        <li key={`err-${selectedPoomsae.id}-${idx}`} className="flex items-start gap-2">
                          <span className="text-zinc-500 font-bold">&bull;</span>
                          <span>{err}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-zinc-400 text-center sm:text-left">
                {pt.curriculumStandardFooter}
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => setSelectedPoomsae(null)}
                  className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer flex-1 sm:flex-initial text-center min-h-[44px]"
                >
                  {pt.closeBtn}
                </button>
                <Link
                  href={`/library/poomsae/${selectedPoomsae.slug}`}
                  className="px-4 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold uppercase hover:bg-brand-red/90 transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-initial text-center min-h-[44px]"
                >
                  {pt.fullPageBtn} <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
