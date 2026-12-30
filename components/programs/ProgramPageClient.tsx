'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight, Clock, GraduationCap, MapPin } from 'lucide-react'
import { ClassTime } from '@/components/ui/ClassTime'
import { PageHero } from '@/components/ui/PageHero'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { buttonStyles } from '@/components/ui/Button'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { AnswerBox } from '@/components/seo/AnswerBox'
import { QuestionLinks } from '@/components/seo/QuestionLinks'
import { prefetchFor } from '@/config/navigation'
import { classTimesByDays, classTimesForChildren, freeClassHref, nameDays, type TimesByDays } from '@/lib/freeClass'
import { readableTime } from '@/lib/classTime'
import { dollars, fill, type MembershipPrices } from '@/lib/membership'
import { useLanguage } from '@/context/LanguageContext'
import { BRANCH_WORDS, dojangBranches } from '@/data/locations'
import { AGE_GROUP_WORDS } from '@/data/contentWords'
import { PROGRAM_PAGE_COPY } from '@/data/programPageCopy'
import { useLocalized, useWords } from '@/lib/useWords'
import { branchPagePath } from '@/data/branchPages'
import type { StudentAgeDivision } from '@/data/ageDivisions'
import type { Program } from '@/data/programs'
import type { AnswerEntry, Localized, QuestionLink } from '@/data/searchQuestions'

const headingClass = 'text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white'
const panelClass = 'rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40'
const textLinkClass =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white'

interface ProgramPageClientProps {
  program: Program
  /** The age groups the program names (content/ageDivisions.json), in English; the visitor's language is applied here. */
  divisions: StudentAgeDivision[]
  /** The answer to the question this page is the one home of, shown under the title. */
  answer?: AnswerEntry
  /** The questions a visitor may ask next, each linked to the page that answers it. */
  questionLinks: QuestionLink[]
  /** For the button to the prices (content/pricing.json). */
  prices: MembershipPrices
}

/** Class times by days: the same timetable as everywhere else, in the visitor's own language even where the page is in English. */
function Times({ groups, lang, compact = false }: { groups: TimesByDays[]; lang?: string; compact?: boolean }) {
  const { t } = useLanguage()
  return (
    <dl lang={lang} className="space-y-3 text-sm">
      {groups.map(({ days, slots }) => (
        <div key={days[0]}>
          <dt className="font-semibold text-zinc-900 dark:text-white">{nameDays(days, t.schedule.days, t.schedule)}</dt>
          <dd className="mt-1">
            <ul className="space-y-0.5 tabular-nums leading-relaxed text-zinc-700 dark:text-zinc-300">
              {slots.map((slot) => (
                <li key={slot}>{compact ? readableTime(slot) : <ClassTime slot={slot} />}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** For parents: the classes that are for children only stand first, set apart, then the ones all ages share. */
function ChildrenFirst({ branchId, kidsOnlyLabel, allAgesLabel, lang }: { branchId: string; kidsOnlyLabel: string; allAgesLabel: string; lang?: string }) {
  const { kidsOnly, allAges } = classTimesForChildren(branchId)
  return (
    <div className="space-y-4">
      {kidsOnly.length > 0 && (
        <div className="rounded-xl border border-brand-red/25 bg-brand-red/5 p-4">
          <h4 className="mb-2 text-sm font-bold text-brand-red">{kidsOnlyLabel}</h4>
          <Times groups={kidsOnly} lang={lang} compact />
        </div>
      )}
      {allAges.length > 0 && (
        <div>
          <h4 className="mb-2 text-sm font-bold text-zinc-500 dark:text-zinc-400">{allAgesLabel}</h4>
          <Times groups={allAges} lang={lang} compact />
        </div>
      )}
    </div>
  )
}

/**
 * One programme page (kids, teenagers, adults). The page says who the classes are for and what is taught, shows the age groups from
 * the academy's own data, when each dojang has classes for them, what it costs to start, and links to the pages that hold
 * the rest: every price, safety, what the first class is like. Khmer is written; Chinese and Korean visitors read the English, marked as English.
 */
export function ProgramPageClient({ program, divisions, answer, questionLinks, prices }: ProgramPageClientProps) {
  const { t, language, localizeList } = useLanguage()
  const km = language === 'km'
  const ui = useWords(PROGRAM_PAGE_COPY)
  const say = (value: Localized) => (km && value.km ? value.km : value.en)
  // The content of this page is English or Khmer. For a Chinese or Korean visitor it is English, and says so.
  const contentLang = language === 'zh' || language === 'ko' ? 'en' : undefined

  const khmerGroups = useLocalized(divisions, AGE_GROUP_WORDS)
  const khmerBranches = useLocalized(dojangBranches, BRANCH_WORDS)
  const groups = km ? khmerGroups : divisions
  const branches = km ? khmerBranches : dojangBranches
  const trialHref = freeClassHref({ age: program.cta.age })

  return (
    <div lang={contentLang} className="pb-20 sm:pb-28">
      <PageHero
        eyebrow={say(program.hero.eyebrow)}
        eyebrowIcon={GraduationCap}
        title={say(program.hero.title)}
        accent={say(program.hero.accent)}
        description={say(program.hero.intro)}
      >
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={trialHref} className={buttonStyles({ variant: 'primary', size: 'lg' })}>
            <span lang={contentLang && language}>{t.nav.bookTrial}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/pricing" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
            {prices.offerOpen ? fill(ui.startFor, { registration: dollars(prices.registration.now) }) : ui.prices}
          </Link>
        </div>
      </PageHero>

      <div className="container mx-auto max-w-5xl space-y-14 px-4 sm:space-y-16 sm:px-6 lg:px-8">
        {answer && <AnswerBox entry={answer} className="mx-auto max-w-3xl" />}

        {program.photo && (
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 sm:aspect-[16/9]">
            <PhotoOrPlate src={program.photo} alt="" priority={!answer} sizes="(min-width: 1024px) 960px, (min-width: 640px) 100vw, 133vw" className="h-full w-full object-cover" />
          </div>
        )}

        {/* Two small pictures with a line each. On a phone they share one row, so the class times stay near. */}
        {program.photoPair && (
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {program.photoPair.map(({ src, caption }) => (
              <figure key={src}>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 sm:aspect-[3/2]">
                  <PhotoOrPlate src={src} alt="" sizes="(min-width: 1024px) 470px, 50vw" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-2 text-sm leading-snug text-zinc-600 dark:text-zinc-400">{say(caption)}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <section aria-labelledby="age-groups">
          <h2 id="age-groups" className={headingClass}>
            {ui.groups}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{say(program.groupsIntro)}</p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {groups.map((group) => {
              // The age range and class length come from content/ageDivisions.json. Where it has no Khmer for them, a Khmer page shows the English: say so.
              const english = divisions.find((division) => division.id === group.id)
              const langOf = (field: 'ageRange' | 'classDuration') => (km && english && english[field] === group[field] ? 'en' : undefined)
              return (
                <li key={group.id} className={panelClass}>
                  <p className="text-base font-bold text-zinc-900 dark:text-white">{group.name}</p>
                  <p lang={langOf('ageRange')} className="mt-1 text-sm font-semibold text-brand-red">
                    {group.ageRange}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {ui.minutes}: <span lang={langOf('classDuration')}>{group.classDuration}</span>
                    </span>
                  </p>
                </li>
              )
            })}
          </ul>
          <p className="mt-4">
            <Link href="/academy" className={textLinkClass}>
              {ui.fullSyllabus} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </Link>
          </p>
        </section>

        <section aria-labelledby="where-to-train">
          <h2 id="where-to-train" className={headingClass}>
            {ui.where}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{ui.whereIntro}</p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {branches.map((branch) => (
              <li key={branch.id} className={`${panelClass} flex flex-col`}>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">{branch.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {branch.address.district}, {branch.address.city}
                </p>
                <div className="mb-3 mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                  {program.kidsClassesFirst ? (
                    <ChildrenFirst branchId={branch.id} kidsOnlyLabel={ui.kidsOnly} allAgesLabel={ui.allAges} lang={contentLang && language} />
                  ) : (
                    <Times groups={classTimesByDays(branch.id, program.cta.age)} lang={contentLang && language} />
                  )}
                </div>
                <Link href={branchPagePath(branch.id)} aria-label={`${ui.viewDojang}: ${branch.name}`} className={`${textLinkClass} mt-auto`}>
                  {ui.viewDojang} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {program.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id} className={headingClass}>
              {say(section.heading)}
            </h2>
            <div className="mt-3 max-w-3xl space-y-3 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{say(paragraph)}</p>
              ))}
            </div>
            {section.links && section.links.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-6">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={prefetchFor(link.href)} className={textLinkClass}>
                      {say(link.label)} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <QuestionLinks links={questionLinks} />

        <CtaBanner title={say(program.cta.title)} description={say(program.cta.text)} href={trialHref} label={<span lang={contentLang && language}>{t.nav.bookTrial}</span>} />
      </div>
    </div>
  )
}
