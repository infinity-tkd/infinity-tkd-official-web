'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import {
  Award,
  Users,
  Trophy,
  GraduationCap,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Flame,
  Star,
  CheckCircle2,
  X,
  Quote,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Target,
  Zap,
  Clock,
  Heart,
  Medal,
  Search,
  RotateCcw,
} from 'lucide-react'
import { coachFaculty, type CoachProfile } from '@/data/coaches'
import { athleteSpotlights, recentPromotions } from '@/data/students'
import { useLanguage } from '@/context/LanguageContext'
import { SafeGrid } from '@/components/SafeGrid'
import { SafeImage } from '@/components/SafeImage'
import { TeamCards } from '@/components/team/TeamCards'
import { Card3D } from '@/components/ui/Card3D'
import { pressable, useDialogFocus } from '@/lib/a11y'
import { useEarlySearch } from '@/lib/earlyTyping'

type CommunityTab = 'all' | 'coaches' | 'students' | 'promotions'

// Each part of the page shows only when it has something to show. The lists stay empty until real profiles are added
// (content/coaches.json, content/students.json), and with all three empty the page says the profiles are coming.
const HAS_COACHES = coachFaculty.length > 0
const HAS_STUDENTS = athleteSpotlights.length > 0
const HAS_PROMOTIONS = recentPromotions.length > 0
const PART_COUNT = [HAS_COACHES, HAS_STUDENTS, HAS_PROMOTIONS].filter(Boolean).length
/** While only the coaches are on the page it is called "Coaches", like its link in the menu (config/navigation.ts). */
const ONLY_COACHES = HAS_COACHES && PART_COUNT === 1
/** A small team whose cards say everything there is: no search box, and no window that would only repeat the card. */
const PLAIN_TEAM = coachFaculty.length <= 6 && coachFaculty.every((coach) => !coach.philosophy && coach.specialties.length + coach.certifications.length === 0)

export default function CommunityPage() {
  const { t, localizeList } = useLanguage()
  const [activeTab, setActiveTab] = React.useState<CommunityTab>('all')

  const localizedCoaches = React.useMemo(() => {
    return localizeList(coachFaculty)
  }, [localizeList])

  const localizedStudents = React.useMemo(() => {
    return localizeList(athleteSpotlights)
  }, [localizeList])

  const localizedPromotions = React.useMemo(() => {
    return localizeList(recentPromotions)
  }, [localizeList])

  // Search and filter states
  const [coachSearch, setCoachSearch] = React.useState('')
  const coachSearchBox = useEarlySearch(setCoachSearch)
  const [selectedCoachDivision, setSelectedCoachDivision] = React.useState<string>('All')

  const [studentSearch, setStudentSearch] = React.useState('')
  const [selectedStudentCategory, setSelectedStudentCategory] = React.useState<string>('All')

  // Coach profile modal (student entries are short cards with nothing more to open)
  const [selectedCoach, setSelectedCoach] = React.useState<CoachProfile | null>(null)
  const coachDialogRef = React.useRef<HTMLDivElement>(null)
  useDialogFocus(Boolean(selectedCoach), coachDialogRef)

  // Body scroll lock & Escape key listener on modal open
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCoach(null)
    }
    if (selectedCoach) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCoach])

  // Dynamic Coach Divisions with automatic count calculation
  const coachDivisions = React.useMemo(() => {
    const uniqueDivisions = Array.from(new Set(localizedCoaches.map((c) => c.division)))
    return [
      { id: 'All', label: 'All Divisions', count: localizedCoaches.length },
      ...uniqueDivisions.map((div) => ({
        id: div,
        label: div,
        count: localizedCoaches.filter((c) => c.division === div).length,
      })),
    ]
  }, [localizedCoaches])

  // Filtered Coaches with search
  const filteredCoaches = React.useMemo(() => {
    return localizedCoaches.filter((c) => {
      const matchesDivision =
        selectedCoachDivision === 'All' || c.division === selectedCoachDivision
      const q = coachSearch.toLowerCase().trim()
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.bio?.toLowerCase().includes(q) ||
        c.specialties.some((s) => s.toLowerCase().includes(q))
      return matchesDivision && matchesSearch
    })
  }, [selectedCoachDivision, coachSearch, localizedCoaches])

  // Dynamic Student Categories with automatic count calculation
  const studentCategories = React.useMemo(() => {
    const uniqueCats = Array.from(new Set(localizedStudents.map((s) => s.category)))
    return [
      { id: 'All', label: 'All Spotlights', count: localizedStudents.length },
      ...uniqueCats.map((cat) => ({
        id: cat,
        label: cat,
        count: localizedStudents.filter((s) => s.category === cat).length,
      })),
    ]
  }, [localizedStudents])

  // Filtered Students with search
  const filteredStudents = React.useMemo(() => {
    return localizedStudents.filter((s) => {
      const matchesCat =
        selectedStudentCategory === 'All' || s.category === selectedStudentCategory
      const q = studentSearch.toLowerCase().trim()
      const matchesSearch =
        !q || s.name.toLowerCase().includes(q) || s.note.toLowerCase().includes(q) || s.beltRank.toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })
  }, [selectedStudentCategory, studentSearch, localizedStudents])

  return (
    <div className="bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white min-h-screen pt-20 sm:pt-24 pb-20 font-sans selection:bg-brand-red selection:text-white transition-colors duration-500 overflow-x-hidden">
      {/* Hero Header */}
      <section className="relative pt-4 pb-10 sm:pb-14 px-4 sm:px-6 text-center overflow-hidden">

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-4">
            <Users className="w-3.5 h-3.5" /> {t.community.badge}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-4 sm:mb-6 leading-none text-zinc-900 dark:text-white break-words">
            {ONLY_COACHES ? (
              t.community.tabCoaches
            ) : (
              <>
                {t.community.heroTitle1} <span className="text-brand-red">{t.community.heroTitle2}</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed px-2">
            {ONLY_COACHES ? t.about.facultySubtitle : t.community.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Nothing to show yet: a calm note with the two useful next steps, instead of an empty page. */}
      {PART_COUNT === 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl animate-fade-in">
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center sm:p-12 dark:border-zinc-800 dark:bg-zinc-900/40">
            <Users className="mx-auto mb-3 h-8 w-8 text-zinc-400" aria-hidden="true" />
            <h2 className="mb-1 text-lg font-bold text-zinc-900 dark:text-white">{t.community.emptyTitle}</h2>
            <p className="mx-auto mb-6 max-w-md text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{t.community.emptyText}</p>
            <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-300 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-700 transition-colors hover:border-brand-red hover:text-brand-red dark:border-zinc-700 dark:text-zinc-300"
              >
                {t.nav.about}
              </Link>
              <Link
                href="/free-class"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brand-red px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-700"
              >
                {t.nav.bookTrial} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Main Tab Switcher (12px radius, responsive scroll on mobile). Only useful with more than one part to switch between. */}
      {PART_COUNT > 1 && (
        <section className="container mx-auto px-4 sm:px-6 mb-10 sm:mb-14 max-w-7xl">
          <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 scrollbar-none pb-1 sm:pb-0 snap-x touch-pan-x -mx-4 px-4 sm:mx-0 sm:px-0">
            {[
              { id: 'all', label: `${t.community.tabAll} (${coachFaculty.length + athleteSpotlights.length})` },
              ...(HAS_COACHES ? [{ id: 'coaches', label: `${t.community.tabCoaches} (${coachFaculty.length})` }] : []),
              ...(HAS_STUDENTS ? [{ id: 'students', label: `${t.community.tabStudents} (${athleteSpotlights.length})` }] : []),
              ...(HAS_PROMOTIONS ? [{ id: 'promotions', label: `${t.community.tabPromotions} (${recentPromotions.length})` }] : []),
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as CommunityTab)}
                aria-pressed={activeTab === tab.id}
                className={`px-4 sm:px-5 py-2 min-h-[44px] rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest transition-all duration-300 touch-press cursor-pointer shrink-0 snap-center whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-brand-red text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 1: COACHES */}
      {HAS_COACHES && PLAIN_TEAM && (activeTab === 'all' || activeTab === 'coaches') && (
        <section aria-labelledby="coaches" className="container mx-auto mb-16 max-w-3xl px-4 sm:mb-24 sm:px-6 lg:px-8">
          <h2 id="coaches" className={ONLY_COACHES ? 'sr-only' : 'mb-8 text-2xl font-black uppercase tracking-tight sm:text-3xl'}>
            {t.community.tabCoaches}
          </h2>
          <TeamCards team={coachFaculty} />
          <div className="mt-10 flex flex-col items-stretch gap-3 border-t border-zinc-200 pt-8 sm:flex-row sm:items-center dark:border-zinc-800">
            <Link
              href="/free-class"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brand-red px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-700"
            >
              {t.nav.bookTrial} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-300 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-700 transition-colors hover:border-brand-red hover:text-brand-red dark:border-zinc-700 dark:text-zinc-300"
            >
              {t.nav.about}
            </Link>
          </div>
        </section>
      )}
      {HAS_COACHES && !PLAIN_TEAM && (activeTab === 'all' || activeTab === 'coaches') && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 max-w-7xl animate-fade-in">
          {/* Header & Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-1">
                World Taekwondo &amp; Kukkiwon Faculty
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                {t.community.tabCoaches}{' '}
                <span className="text-xs text-zinc-400 align-middle">
                  ({filteredCoaches.length} of {coachFaculty.length})
                </span>
              </h2>
            </div>

            {/* Division Filters & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Box */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  ref={coachSearchBox}
                  type="text"
                  placeholder="Search coach or specialty..."
                  value={coachSearch}
                  onChange={(e) => setCoachSearch(e.target.value)}
                  aria-label="Search coaches and specialties"
                  className="w-full sm:w-64 pl-9 pr-3 py-2 text-base lg:text-sm min-h-[44px] rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>

              {/* Division Filter Pills (with a single division they would only repeat the total) */}
              {coachDivisions.length > 2 && (
                <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 scrollbar-none pb-1 sm:pb-0 snap-x touch-pan-x">
                  {coachDivisions.map((div) => (
                    <button
                      key={div.id}
                      onClick={() => setSelectedCoachDivision(div.id)}
                      aria-pressed={selectedCoachDivision === div.id}
                      className={`px-3 py-1.5 min-h-[38px] rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 touch-press cursor-pointer shrink-0 snap-center whitespace-nowrap ${
                        selectedCoachDivision === div.id
                          ? 'bg-brand-red text-white'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {div.label} ({div.count})
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Coach Grid (14px radius) */}
          {filteredCoaches.length > 0 ? (
            <SafeGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" isolateItems>
              {filteredCoaches.map((coach) => (
                <Card3D key={coach.id} max={5} depth={4} className="h-full">
                  <div
                    {...pressable(() => setSelectedCoach(coach))}
                    className="group relative rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 hover:border-brand-red/50 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between cursor-pointer h-full"
                  >
                    <div>
                      {/* Coach Image with Tag Overlay */}
                      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-zinc-950">
                        <SafeImage
                          src={coach.image}
                          alt={coach.name}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                        <div className="absolute top-4 left-4">
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-widest bg-brand-red text-white shadow-sm">
                            {coach.division}
                          </span>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4">
                          {coach.koreanName && (
                            <span className="text-[11px] font-bold text-zinc-300 uppercase tracking-widest block mb-0.5">
                              {coach.koreanName}
                            </span>
                          )}
                          <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-brand-red transition-colors">
                            {coach.name}
                          </h3>
                          <p className="text-xs text-zinc-300 font-medium">
                            {[coach.role, coach.danRank].filter(Boolean).join(' • ')}
                          </p>
                        </div>
                      </div>

                      {/* Coach Content */}
                      <div className="p-5 sm:p-6 space-y-4">
                        <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                          {coach.bio}
                        </p>

                        {/* Specialties Pill Badges */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {coach.specialties.slice(0, 3).map((spec, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="p-5 sm:p-6 pt-0 flex items-center justify-between border-t border-zinc-200/60 dark:border-zinc-800/60 mt-4 text-xs">
                      <span className="text-zinc-500 font-medium">{coach.experience}</span>
                      <span className="font-bold text-brand-red flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        View Profile <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Card3D>
              ))}
            </SafeGrid>
          ) : (
            /* Empty State for Coaches */
            <div className="p-12 text-center rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 max-w-xl mx-auto">
              <Search className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                No Coaches Found
              </h3>
              <p className="text-[13px] text-zinc-500 mb-4">
                No coach matches your search.
              </p>
              <button
                onClick={() => {
                  setCoachSearch('')
                  setSelectedCoachDivision('All')
                }}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
              </button>
            </div>
          )}
        </section>
      )}

      {/* SECTION 2: STUDENT SPOTLIGHTS */}
      {HAS_STUDENTS && (activeTab === 'all' || activeTab === 'students') && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 max-w-7xl animate-fade-in">
          {/* Header & Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-1">
                Athlete Transformations &amp; Champions
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                {t.community.tabStudents}{' '}
                <span className="text-xs text-zinc-400 align-middle">
                  ({filteredStudents.length} of {athleteSpotlights.length})
                </span>
              </h2>
            </div>

            {/* Category Filters & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Box */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  aria-label="Search students"
                  className="w-full sm:w-64 pl-9 pr-3 py-2 text-base lg:text-sm min-h-[44px] rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>

              {/* Category Filter Pills (with a single category they would only repeat the total) */}
              {studentCategories.length > 2 && (
                <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 scrollbar-none pb-1 sm:pb-0 snap-x touch-pan-x">
                  {studentCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedStudentCategory(cat.id)}
                      aria-pressed={selectedStudentCategory === cat.id}
                      className={`px-3 py-1.5 min-h-[38px] rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer shrink-0 snap-center whitespace-nowrap ${
                        selectedStudentCategory === cat.id
                          ? 'bg-brand-red text-white'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Students Grid (14px radius) */}
          {filteredStudents.length > 0 ? (
            <SafeGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" isolateItems>
              {filteredStudents.map((student) => (
                <article
                  key={student.id}
                  className="relative rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col h-full"
                >
                  {/* A short entry: first name or initials, photo, belt and a short note. Nothing more is shown. */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-zinc-950">
                    <SafeImage src={student.image} alt={student.name} className="w-full h-full object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-widest bg-brand-red text-white shadow-sm">
                        {student.category}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-3 h-3 rounded-full border border-white/40 shadow-sm" style={{ backgroundColor: student.beltHex }} />
                        <span className="text-xs font-bold text-zinc-300 uppercase">{student.beltRank}</span>
                      </div>
                      <h3 className="text-xl font-black uppercase tracking-tight text-white">{student.name}</h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{student.note}</p>
                  </div>
                </article>
              ))}
            </SafeGrid>
          ) : (
            /* Empty State for Students */
            <div className="p-12 text-center rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 max-w-xl mx-auto">
              <Search className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                No Athletes Found
              </h3>
              <p className="text-[13px] text-zinc-500 mb-4">
                No student matches your search.
              </p>
              <button
                onClick={() => {
                  setStudentSearch('')
                  setSelectedStudentCategory('All')
                }}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors inline-flex items-center justify-center gap-1.5 touch-press cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
              </button>
            </div>
          )}
        </section>
      )}

      {/* SECTION 3: RECENT BELT PROMOTIONS (14px radius) */}
      {HAS_PROMOTIONS && (activeTab === 'all' || activeTab === 'promotions') && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 max-w-7xl animate-fade-in">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-1">
                Official Kukkiwon &amp; Dojang Certifications
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                {t.community.tabPromotions}{' '}
                <span className="text-xs text-zinc-400 align-middle">
                  ({recentPromotions.length} Graduates)
                </span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {localizedPromotions.map((promo) => (
              <Card3D key={promo.id} max={4} depth={3} className="h-full">
                <div
                  className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-zinc-400">{promo.date}</span>
                      <div
                        className="w-3.5 h-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: promo.beltHex }}
                      />
                    </div>
                    <h3 className="text-base font-black uppercase text-zinc-900 dark:text-white">
                      {promo.studentName}
                    </h3>
                    <p className="text-xs font-bold text-brand-red uppercase mt-0.5 mb-2">
                      {promo.promotedTo}
                    </p>
                    <p className="text-[13px] text-zinc-500 leading-relaxed">
                      Form: {promo.poomsaeDemonstrated}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-800/60 text-xs text-zinc-400 font-medium">
                    Examined by: {promo.examiningMaster}
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </section>
      )}

      {/* MODAL: COACH FULL PROFILE (Responsive Sheet on Mobile, Centered on Desktop) */}
      {selectedCoach && (
        <div
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fade-in"
          onClick={() => setSelectedCoach(null)}
          ref={coachDialogRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-labelledby="coach-modal-title"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl" />

          <div
            className="relative w-full max-w-4xl bg-white dark:bg-zinc-950 shadow-2xl rounded-t-2xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden max-h-[92dvh] sm:max-h-[90dvh] flex flex-col md:flex-row z-10 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCoach(null)}
              className="absolute top-4 right-4 z-30 p-2.5 rounded-xl bg-black/40 text-white hover:bg-brand-red transition-colors backdrop-blur-md cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Col: Master Photo */}
            <div className="w-full md:w-5/12 relative h-56 sm:h-64 md:h-auto min-h-[220px] md:min-h-[260px] bg-zinc-950 shrink-0">
              <SafeImage
                src={selectedCoach.image}
                alt={selectedCoach.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent md:hidden" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                {selectedCoach.danRank && (
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-widest bg-brand-red text-white">
                    {selectedCoach.danRank}
                  </span>
                )}
                <h3 id="coach-modal-title" className="text-2xl font-black uppercase tracking-tight mt-2">
                  {selectedCoach.name}
                </h3>
              </div>
            </div>

            {/* Right Col: Details */}
            <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-10 overflow-y-auto space-y-6 touch-scroll">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-red block mb-1">
                  {[selectedCoach.division, selectedCoach.experience].filter(Boolean).join(' • ')}
                </span>
                <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                  {selectedCoach.role}
                </h4>
              </div>

              {/* In their own words */}
              {selectedCoach.philosophy && (
                <div className="p-4 sm:p-5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border-l-4 border-brand-red">
                  <div className="flex gap-2 items-start">
                    <Quote className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                    <p className="text-[13px] sm:text-sm text-zinc-700 dark:text-zinc-300 italic leading-relaxed">
                      &ldquo;{selectedCoach.philosophy}&rdquo;
                    </p>
                  </div>
                </div>
              )}

              {/* Biography */}
              <div hidden={!selectedCoach.bio}>
                <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">
                  Story
                </h5>
                <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {selectedCoach.bio}
                </p>
              </div>

              {/* Specialties */}
              <div hidden={selectedCoach.specialties.length === 0}>
                <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
                  Teaches
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCoach.specialties.map((spec, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-red shrink-0" />
                      <span className="min-w-0 break-words">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div hidden={selectedCoach.certifications.length === 0}>
                <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
                  Certificates
                </h5>
                <div className="flex flex-wrap gap-2">
                  {selectedCoach.certifications.map((cert, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider bg-brand-red/10 text-brand-red border border-brand-red/20"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                <span>Coach</span>
                <Link
                  href="/contact"
                  className="px-4 py-2.5 rounded-xl bg-brand-red text-white font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors"
                >
                  Contact Dojang
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
