'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight, Building2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SafeGrid } from '@/components/SafeGrid'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { ClassTime } from '@/components/ui/ClassTime'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { buttonStyles } from '@/components/ui/Button'
import { AnswerBox } from '@/components/seo/AnswerBox'
import { dojangBranches } from '@/data/locations'
import { branchPagePath } from '@/data/branchPages'
import type { AnswerEntry } from '@/data/searchQuestions'
import { useLanguage } from '@/context/LanguageContext'
import { classTimesByDays, freeClassHref, nameDays } from '@/lib/freeClass'

interface BranchesSectionProps {
  /** "Where can I learn Taekwondo in Phnom Penh?", answered above the branches (app/page.tsx). */
  answer?: AnswerEntry
}

export function BranchesSection({ answer }: BranchesSectionProps) {
  const { t, localizeList } = useLanguage()
  const branches = React.useMemo(() => localizeList(dojangBranches), [localizeList])

  return (
    <section className="border-t border-zinc-200 bg-white py-16 sm:py-20 lg:py-24 dark:border-zinc-900 dark:bg-black">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.locations.badge}
          eyebrowIcon={Building2}
          title={t.locations.heroTitle1}
          accent={t.locations.heroTitle2}
          description={t.locations.heroSubtitle}
          className={answer ? 'mb-8 sm:mb-10' : 'mb-12 sm:mb-16'}
        />

        {answer && <AnswerBox entry={answer} as="h3" className="mx-auto mb-12 max-w-3xl sm:mb-16" />}

        <SafeGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {branches.map((branch) => (
            <article
              key={branch.id}
              className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40"
            >
                {/* Cover */}
                <div className="dark relative aspect-[16/9] overflow-hidden bg-zinc-900 sm:aspect-[21/9]">
                  <PhotoOrPlate
                    src={branch.image}
                    plateLines={[branch.isHeadquarters ? '본관' : '올림픽']}
                    alt={branch.name}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover object-[60%_25%]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <PhotoCredit src={branch.image} className="absolute right-3 top-3 z-10 rounded-md bg-black/70 px-2 py-1 text-[11px] text-zinc-200" />

                  <div className="absolute inset-x-4 bottom-4 z-10">
                    <span className="mb-1.5 inline-block rounded-lg bg-brand-red px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                      {branch.isHeadquarters ? t.common.headquarters : t.common.branch02}
                    </span>
                    <h3 className="text-xl font-black uppercase leading-tight tracking-tight text-white sm:text-2xl">
                      {branch.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 min-w-0 break-words text-[13px] text-zinc-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {branch.address.district}, {branch.address.city}
                    </p>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between space-y-4 p-5 sm:p-6">
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white">
                      <Clock className="h-4 w-4 text-zinc-400" aria-hidden="true" /> {t.locations.operatingHours}
                    </h4>
                    {/* Days with the same times are put together: Tuesday to Friday, then the weekend. */}
                    <dl className="space-y-4">
                      {classTimesByDays(branch.id).map(({ days, slots }) => (
                        <div key={days[0]}>
                          <dt className="text-[15px] font-semibold text-zinc-900 dark:text-white">{nameDays(days, t.schedule.days, t.schedule)}</dt>
                          <dd className="mt-1">
                            <ul className="space-y-0.5 text-[15px] tabular-nums leading-relaxed text-zinc-700 dark:text-zinc-300">
                              {slots.map((slot) => (
                                <li key={slot}>
                                  <ClassTime slot={slot} />
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-4 flex flex-wrap gap-x-6 border-t border-zinc-200 pt-2 text-sm dark:border-zinc-800">
                      <a href={`tel:${branch.phone.replace(/\s+/g, '')}`} className="inline-flex min-h-[44px] items-center gap-2 font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white">
                        <Phone className="h-4 w-4 text-zinc-400" aria-hidden="true" /> {branch.phone}
                      </a>
                      <a href={`mailto:${branch.email}`} className="inline-flex min-h-[44px] items-center gap-2 break-all text-zinc-600 transition-colors hover:text-brand-red dark:text-zinc-400">
                        <Mail className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" /> {branch.email}
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 pt-4 min-[22em]:grid-cols-2">
                    <Link
                      href={branchPagePath(branch.id)}
                      aria-label={`${t.common.viewDetails}: ${branch.name}`}
                      className={buttonStyles({ variant: 'outline', size: 'md', className: 'px-2 text-xs tracking-wide lg:px-3 lg:tracking-widest' })}
                    >
                      {t.common.viewDetails}
                    </Link>
                    <Link
                      href={freeClassHref({ branch: branch.id })}
                      className={buttonStyles({ variant: 'primary', size: 'md', className: 'px-2 text-xs tracking-wide lg:px-3 lg:tracking-widest' })}
                    >
                      {t.nav.bookTrial} <ArrowRight className="hidden h-3 w-3 lg:block" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
            </article>
          ))}
        </SafeGrid>
      </div>
    </section>
  )
}
