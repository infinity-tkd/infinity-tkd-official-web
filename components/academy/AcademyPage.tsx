'use client'

import * as React from 'react'
import { useDialogFocus } from '@/lib/a11y'
import { useEarlySearch } from '@/lib/earlyTyping'
import Link from '@/components/ui/SiteLink'
import { COURSE_WORDS, academyCourses, type AcademyCourse } from '@/data/academy'
import { BeltProgressionGuide } from '@/components/BeltProgressionGuide'
import { ClassScheduleTable } from '@/components/ClassScheduleTable'
import { AgeDivisionsAndFormats, type AgeDivisionsAndFormatsProps } from '@/components/academy/AgeDivisionsAndFormats'
import { PillarsSection } from '@/components/PillarsSection'
import { SafeGrid } from '@/components/SafeGrid'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { useLanguage } from '@/context/LanguageContext'
import { ACADEMY_BOOK } from '@/data/khmer/books'
import { useKhmer } from '@/lib/useKhmer'
import { useLocalized } from '@/lib/useWords'
import { cn } from '@/lib/utils'
import {
  BookOpen,
  CheckCircle2,
  X,
  ArrowRight,
  Sparkles,
  Award,
  CalendarRange,
  Search,
  RotateCcw,
  Users,
} from 'lucide-react'

type View = 'courses' | 'ages' | 'belts' | 'schedule'

/** The parts of the page a link can open. */
const VIEW_OF_LINK: Partial<Record<string, View>> = { courses: 'courses', ages: 'ages', belts: 'belts', timetable: 'schedule' }

/**
 * Brings the row of tabs, and with it the start of the part below, to the top of the screen. It goes to a point just
 * above the row: the row itself sticks to the top, so a reader further down would be "there" already.
 */
const showViews = () => document.getElementById('academy-parts')?.scrollIntoView({ block: 'start' })

export function AcademyPage({ ageGroups, formats }: AgeDivisionsAndFormatsProps) {
  const { t } = useLanguage()
  const say = useKhmer(ACADEMY_BOOK)
  const [selectedDivision, setSelectedDivision] = React.useState<string>('all')
  const [searchQuery, setSearchQuery] = React.useState<string>('')
  const searchBox = useEarlySearch(setSearchQuery)
  const [activeCourse, setActiveCourse] = React.useState<AcademyCourse | null>(null)
  const courseDialogRef = React.useRef<HTMLDivElement>(null)
  useDialogFocus(Boolean(activeCourse), courseDialogRef)
  const [currentView, setCurrentView] = React.useState<View>('courses')
  /** On a phone the course search waits behind its button; from `sm` on it is always there. */
  const [searchOpen, setSearchOpen] = React.useState(false)

  // A link can open a part of the page: /academy#timetable. The part is not in the page before, so it is scrolled to here.
  React.useEffect(() => {
    let frame = 0
    const follow = () => {
      const view = VIEW_OF_LINK[window.location.hash.slice(1)]
      if (!view) return
      setCurrentView(view)
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(showViews)
      })
    }
    follow()
    window.addEventListener('hashchange', follow)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', follow)
    }
  }, [])

  // Opened on a phone: ready to type, also for a reader who was already far down the list.
  React.useEffect(() => {
    if (!searchOpen) return
    showViews()
    document.querySelector<HTMLInputElement>('#course-search input')?.focus({ preventScroll: true })
  }, [searchOpen])

  const localizedCourses = useLocalized(academyCourses, COURSE_WORDS)

  // Lock body scroll and handle Escape key when course modal is open
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCourse(null)
      }
    }
    if (activeCourse) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeCourse])

  const views: { id: View; icon: React.ElementType; name: React.ReactNode; short: string }[] = [
    { id: 'courses', icon: BookOpen, name: `${t.academy.tabCourses} (${academyCourses.length})`, short: t.academy.shortCourses },
    { id: 'ages', icon: Users, name: say('All Ages & Formats'), short: t.academy.shortAges },
    { id: 'belts', icon: Award, name: t.academy.tabBelts, short: t.academy.shortBelts },
    { id: 'schedule', icon: CalendarRange, name: t.academy.tabSchedule, short: t.academy.shortSchedule },
  ]

  // Dynamic division categories with exact auto-calculated counts
  const divisions = React.useMemo(() => {
    return [
      { id: 'all', label: t.academy.allPrograms, count: localizedCourses.length },
      {
        id: 'taekwondo',
        label: t.academy.wtForms,
        count: localizedCourses.filter((c) => c.division === 'taekwondo').length,
      },
      {
        id: 'science',
        label: t.academy.biomechanics,
        count: localizedCourses.filter((c) => c.division === 'science').length,
      },
    ]
  }, [t, localizedCourses])

  // Filter courses dynamically based on division and live search query
  const filteredCourses = React.useMemo(() => {
    return localizedCourses.filter((course) => {
      const matchesDivision = selectedDivision === 'all' || course.division === selectedDivision
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.learningObjectives.some((obj) => obj.toLowerCase().includes(q))
      return matchesDivision && matchesSearch
    })
  }, [selectedDivision, searchQuery, localizedCourses])

  return (
    <div className="bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white min-h-screen pt-20 sm:pt-24 pb-20 font-sans selection:bg-brand-red selection:text-white transition-colors duration-500 clip-x">
      {/* Hero Header */}
      <section className="relative pt-1 pb-5 sm:pt-4 sm:pb-14 px-4 sm:px-6 text-center overflow-hidden">

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4">
            <BookOpen className="w-3.5 h-3.5" /> {t.academy.badge}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-3 sm:mb-6 leading-none text-zinc-900 dark:text-white break-words">
            {t.academy.heroTitle1} <span className="text-brand-red">{t.academy.heroTitle2}</span>
          </h1>

          <p className="text-sm sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 font-light max-w-3xl mx-auto leading-relaxed px-2">
            {t.academy.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main View Switcher Bar (12px radius, responsive scroll on mobile). Stays under the header while reading. */}
      <div id="academy-parts" />
      <section id="academy-views" className="py-2 sm:py-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/95 dark:bg-zinc-950/95 sticky-under-header z-30 backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* On a phone: one row that always fits, with short names under the icons, and the search as its last button. */}
          <div className="grid grid-cols-[repeat(4,minmax(0,1fr))_44px] gap-1.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-2.5">
            {views.map(({ id, icon: Icon, name, short }) => (
              <button
                key={id}
                type="button"
                onClick={() => setCurrentView(id)}
                aria-pressed={currentView === id}
                className={cn(
                  'flex min-h-[48px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 text-[11px] font-bold leading-tight transition-all duration-300 sm:min-h-[44px] sm:flex-row sm:gap-2 sm:whitespace-nowrap sm:px-5 sm:py-2.5 sm:text-xs sm:font-black sm:uppercase sm:tracking-widest',
                  currentView === id
                    ? 'bg-brand-red text-white'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                )}
              >
                <Icon className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                <span className="sm:hidden">{short}</span>
                <span className="max-sm:hidden">{name}</span>
              </button>
            ))}
            <button
              type="button"
              aria-expanded={currentView === 'courses' && searchOpen}
              aria-controls="course-search"
              aria-label={say('Search courses')}
              onClick={() => {
                const opening = !(currentView === 'courses' && searchOpen)
                setCurrentView('courses')
                setSearchOpen(opening)
                // A closed search must not go on hiding courses.
                if (!opening) {
                  setSearchQuery('')
                  setSelectedDivision('all')
                }
              }}
              className={cn(
                'flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border transition-colors sm:hidden',
                currentView === 'courses' && searchOpen
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-black'
                  : 'border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
              )}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* VIEW 1: COURSES & CURRICULA */}
      {currentView === 'courses' && (
        <section className="pb-12 pt-4 sm:py-16 animate-fade-in">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Division Filters & Search Bar */}
            <div
              id="course-search"
              className={cn('mb-5 flex flex-col items-stretch justify-between gap-3 sm:mb-12 sm:flex-row sm:items-center sm:gap-4', !searchOpen && 'max-sm:hidden')}
            >
              {/* Filter Sub-pills */}
              <div className="flex flex-wrap justify-start gap-2">
                {divisions.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedDivision(tab.id)}
                    aria-pressed={selectedDivision === tab.id}
                    className={`px-3.5 py-2 min-h-[38px] rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                      selectedDivision === tab.id
                        ? 'bg-brand-red text-white'
                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </div>

              {/* Live Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  ref={searchBox}
                  type="text"
                  placeholder={say('Search courses...')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={say('Search courses')}
                  className="w-full pl-9 pr-3 py-2 text-base lg:text-sm min-h-[44px] rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>
            </div>

            {/* Courses Responsive Grid (14px radius) */}
            {filteredCourses.length > 0 ? (
              <SafeGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" isolateItems>
                {filteredCourses.map((course, index) => {
                  return (
                    <div key={course.id} className="h-full">
                      <div
                        // Mouse: the whole card opens the course. Keyboard: the "View syllabus" button inside.
                        onClick={() => setActiveCourse(course)}
                        className="group h-full rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-zinc-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 flex flex-col justify-between cursor-pointer"
                      >
                        <div>
                          {/* The photo stays free of text, so nothing covers the person in it. */}
                          <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                            <PhotoOrPlate
                              src={course.image}
                              plateName={course.plate}
                              alt={course.title}
                              // The first row is on screen at load: fetch it early (it is the page's largest image).
                              priority={index < 3}
                              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] motion-reduce:transition-none"
                            />
                          </div>

                          {/* Body */}
                          <div className="p-5 sm:p-6 space-y-4">
                            <div className="flex flex-wrap gap-2">
                              <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-widest bg-brand-red text-white">
                                {course.badge}
                              </span>
                              {course.beltRequirement && (
                                <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-widest bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 flex items-center gap-1">
                                  <Award className="w-3 h-3" aria-hidden="true" /> {course.beltRequirement}
                                </span>
                              )}
                            </div>

                            <div>
                              <h2 className="text-lg sm:text-xl font-black uppercase text-zinc-900 dark:text-white tracking-tight leading-tight break-words">
                                {course.title}
                              </h2>
                              <p className="mt-1 text-sm font-semibold text-zinc-600 dark:text-zinc-400">{course.subtitle}</p>
                            </div>
                            <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2 break-words">
                              {course.description}
                            </p>

                            <p className="border-t border-zinc-100 pt-3 text-xs font-semibold text-zinc-500 dark:border-zinc-800">{course.level}</p>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6 pt-0">
                          <button
                            type="button"
                            aria-haspopup="dialog"
                            className="w-full min-h-[44px] py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-white group-hover:border-zinc-400 dark:group-hover:border-zinc-600 transition-colors flex items-center justify-center gap-2 cursor-pointer touch-press"
                          >
                            {t.academy.viewSyllabus} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </SafeGrid>
            ) : (
              /* Empty State */
              <div className="p-12 text-center rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 max-w-xl mx-auto">
                <Search className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                  {say('No courses found')}
                </h2>
                <p className="text-[13px] text-zinc-500 mb-4">
                  {say('No courses match your current search query.')}
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedDivision('all')
                  }}
                  className="px-4 py-2 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> {say('Reset Filters')}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* What the courses add up to: the art, its science, and competing. */}
      {currentView === 'courses' && <PillarsSection />}

      {/* VIEW 2: ALL AGES & CLASS FORMATS */}
      {currentView === 'ages' && (
        <section className="py-12 sm:py-16 animate-fade-in">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AgeDivisionsAndFormats ageGroups={ageGroups} formats={formats} />
          </div>
        </section>
      )}

      {/* VIEW 3: BELT PROGRESSION ROADMAP */}
      {currentView === 'belts' && (
        <section className="py-12 sm:py-16 animate-fade-in">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BeltProgressionGuide />
          </div>
        </section>
      )}

      {/* VIEW 4: CLASS SCHEDULE */}
      {currentView === 'schedule' && (
        <section className="py-12 sm:py-16 animate-fade-in">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ClassScheduleTable />
          </div>
        </section>
      )}

      {/* Interactive Course Detail Modal (Responsive Sheet on Mobile, Centered on Desktop) */}
      {activeCourse && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fade-in"
          onClick={() => setActiveCourse(null)}
          ref={courseDialogRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-labelledby="course-modal-title"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl" />

          <div
            className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 shadow-2xl rounded-t-2xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden max-h-[92dvh] sm:max-h-[90dvh] flex flex-col z-10 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Drag Indicator Bar */}
            <div className="sm:hidden w-12 h-1.5 bg-zinc-400/60 dark:bg-zinc-600 rounded-full mx-auto my-2 shrink-0 z-30" />

            {/* Modal Header */}
            {/* On a phone held sideways the title alone stays, so the text below has room. */}
            <div className="relative h-56 sm:h-72 short:h-24 w-full overflow-hidden shrink-0 bg-zinc-900">
              <PhotoOrPlate
                src={activeCourse.image}
                plateName={activeCourse.plate}
                alt={activeCourse.title}
                sizes="(min-width: 768px) 768px, 100vw"
                className="w-full h-full object-cover object-[50%_12%] short:hidden"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <button
                onClick={() => setActiveCourse(null)}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-xl bg-black/50 text-white hover:bg-brand-red transition-colors backdrop-blur-md cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={say('Close modal')}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 z-20 short:bottom-4 short:right-20">
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-widest inline-block mb-2 bg-brand-red text-white short:hidden">
                  {activeCourse.badge}
                </span>
                <p className="text-xs text-zinc-300 font-bold uppercase tracking-wider">
                  {activeCourse.subtitle}
                </p>
                <h3
                  id="course-modal-title"
                  className="text-2xl sm:text-3xl short:text-xl font-black uppercase text-white tracking-tight leading-tight mt-1 break-words"
                >
                  {activeCourse.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 touch-scroll">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">
                  {say('About this course')}
                </h4>
                <p className="text-[13px] sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed break-words">
                  {activeCourse.description}
                </p>
              </div>

              {/* Learning Objectives */}
              {activeCourse.learningObjectives && activeCourse.learningObjectives.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
                    {say('What you learn')}
                  </h4>
                  <div className="space-y-2.5">
                    {activeCourse.learningObjectives.map((obj, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-medium break-words">{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Who it is for, and where the class times are */}
              <div className="grid grid-cols-1 gap-3 pt-2 text-xs sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
                  <span className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-zinc-400">{say('Before you start')}</span>
                  <p className="break-words font-bold text-zinc-900 dark:text-white">{activeCourse.prerequisites}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveCourse(null)
                    setCurrentView('schedule')
                    window.scrollTo({ top: 0 })
                  }}
                  className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-left font-bold text-zinc-900 transition-colors hover:border-zinc-400 touch-press dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:hover:border-zinc-600"
                >
                  <span className="inline-flex items-center gap-2">
                    <CalendarRange className="h-4 w-4 text-zinc-400" aria-hidden="true" /> {t.academy.tabSchedule}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Action CTA */}
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-end gap-4">
                <Link
                  href={`/contact?subject=Enrollment%20in%20${encodeURIComponent(activeCourse.title)}`}
                  className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-widest hover:bg-zinc-900 transition-all text-center flex items-center justify-center gap-2"
                >
                  {say('Ask about this course')} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
