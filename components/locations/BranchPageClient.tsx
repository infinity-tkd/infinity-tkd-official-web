'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight, Building2, Calendar, Check, Mail, MessageCircle, Navigation, Phone, Send } from 'lucide-react'
import { BRANCH_WORDS, dojangBranches } from '@/data/locations'
import { BRANCH_PAGE_COPY } from '@/data/branchPageCopy'
import { branchPagePath, type BranchPageId } from '@/data/branchPages'
import type { CoachProfile } from '@/data/coaches'
import { DOJANG_VISIT, WAY_IN, type VisitNote } from '@/data/dojangVisit'
import { LIBRARY_CATEGORY_WORDS, libraryCategoriesMeta } from '@/data/library/categories'
import { MESSAGING_LINKS } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { PHOTO_WORDS, sitePhoto } from '@/data/sitePhotos'
import type { ClosedDay } from '@/lib/closedDays'
import { fill } from '@/lib/membership'
import { useLocalized, useWords } from '@/lib/useWords'
import { freeClassHref } from '@/lib/freeClass'
import { ClosedDaysNotice } from '@/components/locations/ClosedDaysNotice'
import { TeamCards } from '@/components/team/TeamCards'
import { ClassTime } from '@/components/ui/ClassTime'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { PageHero } from '@/components/ui/PageHero'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { buttonStyles } from '@/components/ui/Button'

/** The library sections that match what is taught in class. */
const LESSON_SECTIONS = ['poomsae', 'kicking-fundamentals', 'hosinsul', 'tricking-acrobatics']

const headingClass = 'text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white'
const panelClass = 'rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40'
const textLinkClass =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white'

/** Short notes in two columns, each under a thin line. */
/** iPhones only call a number that is a link, so {phone} in a sentence becomes one. */
function WithPhone({ text, words }: { text: string; words: Record<string, string | number> }) {
  const phone = String(words.phone)
  const parts = fill(text, { ...words, phone: '{phone}' }).split('{phone}')
  return parts.map((part, index) => (
    <React.Fragment key={index}>
      {index > 0 && (
        <a href={`tel:${phone.replace(/\s+/g, '')}`} className="whitespace-nowrap font-semibold text-zinc-900 underline underline-offset-2 hover:text-brand-red dark:text-white">
          {phone}
        </a>
      )}
      {part}
    </React.Fragment>
  ))
}

function NoteList({ notes, words }: { notes: VisitNote[]; words: Record<string, string | number> }) {
  return (
    <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
      {notes.map((note) => (
        <div key={note.title} className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <dt className="text-sm font-bold text-zinc-900 dark:text-white">{note.title}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"><WithPhone text={note.text} words={words} /></dd>
        </div>
      ))}
    </dl>
  )
}

interface BranchPageProps {
  branchId: BranchPageId
  /** From content/pricing.json, so that this page and the prices never disagree. */
  classesPerWeek: number
  /** The article about a first class: its Khmer version on a Khmer address, once that is published. */
  firstClassHref: string
  /** The holidays and other days without classes that are still to come (content/closed-days.json). */
  closed: ClosedDay[]
  /** The day the page was built, YYYY-MM-DD in Phnom Penh. */
  builtOn: string
  /** The coaches in the editor; none yet hides the section. */
  team: CoachProfile[]
  /** "/review/olympic" once this dojang's Google review link is known (data/reviewLinks.json). */
  reviewHref?: string
}

export function BranchPageClient({ branchId, classesPerWeek, firstClassHref, closed, builtOn, team, reviewHref }: BranchPageProps) {
  const { t, language, localizeList } = useLanguage()
  const copy = useWords(BRANCH_PAGE_COPY)
  const page = copy.pages[branchId]
  const visit = useWords(DOJANG_VISIT)
  const alts = useWords(PHOTO_WORDS)

  const branches = useLocalized(dojangBranches, BRANCH_WORDS)
  const branch = branches.find((b) => b.id === branchId) ?? branches[0]
  const other = branches.find((b) => b.id !== branchId)
  const sections = useLocalized(libraryCategoriesMeta, LIBRARY_CATEGORY_WORDS).filter((c) => LESSON_SECTIONS.includes(c.id))
  const photo = sitePhoto(branch.pageImage)
  const words = { classes: classesPerWeek, phone: branch.phone }
  const trialHref = freeClassHref({ branch: branch.id })
  const wayIn = WAY_IN[branchId]

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero
        eyebrow={branch.isHeadquarters ? t.common.headquarters : t.common.branch02}
        eyebrowIcon={Building2}
        title={page.title}
        accent={page.accent}
        description={page.intro}
      >
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={trialHref} className={buttonStyles({ variant: 'primary', size: 'lg' })}>
            {t.locations.bookTrialAtBranch} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={branch.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles({ variant: 'outline', size: 'lg' })}
          >
            <Navigation className="h-4 w-4" aria-hidden="true" /> {copy.openMaps}
          </a>
        </div>
      </PageHero>

      <div className="container mx-auto max-w-5xl space-y-14 px-4 sm:space-y-16 sm:px-6 lg:px-8">
        <section aria-labelledby="class-times">
          <h2 id="class-times" className={headingClass}>
            {t.locations.operatingHours}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {branch.scheduleGroups.map((group) => (
              <li key={group.label} className={panelClass}>
                <p className="flex items-start gap-2 text-sm font-bold text-zinc-900 dark:text-white">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                  {group.label}
                </p>
                <ul className="mt-3 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {group.slots.map((slot) => (
                    <li key={slot}>
                      <ClassTime slot={slot} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <ClosedDaysNotice days={closed} builtOn={builtOn} />
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            {visit.basics.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                {fill(fact, words)}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="good-to-know">
          <h2 id="good-to-know" className={headingClass}>
            {visit.notesTitle}
          </h2>
          {branch.pageImage && photo && (
            <figure className="mt-6">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-900">
                <OptimizedImage
                  src={branch.pageImage}
                  alt={alts[branch.pageImage!] ?? photo.alt}
                  fill
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover"
                />
              </div>
              {photo.credit && (
                <figcaption>
                  <PhotoCredit src={branch.pageImage} className="mt-2 text-zinc-500 dark:text-zinc-400" />
                </figcaption>
              )}
            </figure>
          )}
          <NoteList notes={visit.notes[branchId]} words={words} />
        </section>

        <section aria-labelledby="first-visit">
          <h2 id="first-visit" className={headingClass}>
            {visit.firstTitle}
          </h2>
          <NoteList notes={visit.first} words={words} />
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {[
              { href: firstClassHref, label: visit.firstClassLink },
              { href: '/blog/what-to-bring-to-taekwondo', label: visit.packingLink },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLinkClass}>
                  {link.label} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {team.length > 0 && (
          <section aria-labelledby="coaches">
            <h2 id="coaches" className={headingClass}>
              {copy.team}
            </h2>
            <TeamCards team={team} className="mt-6" />
          </section>
        )}

        <section aria-labelledby="get-there">
          <h2 id="get-there" className={headingClass}>
            {copy.getThere}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className={panelClass}>
              <address className="text-base not-italic leading-relaxed text-zinc-700 dark:text-zinc-300">
                {branch.address.street}
                <br />
                {branch.address.district}, {branch.address.city}, {branch.address.country}
              </address>

              <h3 className="mt-6 text-[11px] font-bold uppercase tracking-widest text-zinc-500">{t.locations.directContact}</h3>
              <ul className="mt-2">
                <li>
                  <a href={`tel:${branch.phone.replace(/\s+/g, '')}`} className={textLinkClass}>
                    <Phone className="h-4 w-4 text-zinc-400" aria-hidden="true" /> {branch.phone}
                  </a>
                </li>
                <li>
                  <a href={MESSAGING_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                    <MessageCircle className="h-4 w-4 text-zinc-400" aria-hidden="true" /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href={MESSAGING_LINKS.telegram} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                    <Send className="h-4 w-4 text-zinc-400" aria-hidden="true" /> Telegram
                  </a>
                </li>
                <li>
                  <a href={`mailto:${branch.email}`} className={`${textLinkClass} break-all`}>
                    <Mail className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" /> {branch.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
              <iframe
                src={branch.mapEmbedUrl}
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${branch.name} Google Map`}
                className="h-full min-h-[320px] w-full grayscale contrast-125 dark:invert dark:hue-rotate-180"
              />
            </div>
          </div>

          {wayIn.length > 0 && (
            <>
              <h3 className="mt-10 text-lg font-bold text-zinc-900 dark:text-white">{copy.wayIn}</h3>
              <ol className="mt-4 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {wayIn.map((step, index) => (
                  <li key={step.photo}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-900">
                      <OptimizedImage
                        src={step.photo}
                        alt={alts[step.photo] ?? sitePhoto(step.photo)?.alt ?? ''}
                        fill
                        sizes="(min-width: 1024px) 304px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-3 flex gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      <span className="font-black text-brand-red">{index + 1}</span>
                      {step.text[language]}
                    </p>
                  </li>
                ))}
              </ol>
            </>
          )}
        </section>

        <section aria-labelledby="learn">
          <h2 id="learn" className={headingClass}>
            {copy.learn}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{copy.learnIntro}</p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <Link
                  href={`/library/${section.id}`}
                  className={`${panelClass} group flex h-full items-start justify-between gap-3 transition-colors touch-press hover:border-zinc-400 dark:hover:border-zinc-600`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-zinc-900 dark:text-white">{section.title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-zinc-500">{section.subtitle}</span>
                  </span>
                  <ArrowRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-brand-red"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {[
              { href: '/academy', label: t.footer.syllabus },
              { href: '/belt-journey', label: t.footer.beltJourney },
              { href: '/pricing', label: t.footer.pricing },
              { href: '/safeguarding', label: t.footer.safeguarding },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLinkClass}>
                  {link.label} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {reviewHref && (
          <section aria-labelledby="review" className="flex flex-col items-start gap-4 border-y border-zinc-200 py-6 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
            <div>
              <h2 id="review" className="text-base font-bold text-zinc-900 dark:text-white">
                {copy.reviewTitle}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{copy.reviewText}</p>
            </div>
            <a href={reviewHref} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: 'outline', className: 'shrink-0' })}>
              {copy.reviewLink}
            </a>
          </section>
        )}

        <CtaBanner
          title={copy.ctaTitle}
          description={copy.ctaText}
          href={trialHref}
          label={t.nav.bookTrial}
          secondary={other ? { href: branchPagePath(other.id), label: copy.otherDojang } : undefined}
        />
      </div>
    </div>
  )
}
