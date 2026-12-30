'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { MapPin, Phone, Clock, CheckCircle2, ArrowRight, Building2, Navigation, MessageCircle, Calendar } from 'lucide-react'
import { BRANCH_WORDS, dojangBranches } from '@/data/locations'
import { branchPagePath } from '@/data/branchPages'
import { useLanguage } from '@/context/LanguageContext'
import { SafeGrid } from '@/components/SafeGrid'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { ClassTime } from '@/components/ui/ClassTime'
import { PageHero } from '@/components/ui/PageHero'
import { buttonStyles } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { freeClassHref } from '@/lib/freeClass'
import { LOCATIONS_BOOK } from '@/data/khmer/books'
import { useKhmer } from '@/lib/useKhmer'
import { useLocalized } from '@/lib/useWords'

const labelClass =
  'mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 sm:mb-4'
const contactBoxClass = 'rounded-xl border border-zinc-200 p-4 dark:border-zinc-800'
const contactTermClass = 'mb-1 block text-[11px] font-bold uppercase text-zinc-500'
const contactLinkClass =
  'inline-flex min-h-[32px] coarse:min-h-[44px] max-w-full items-center text-sm font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white'

export default function LocationsPage() {
  const { t, localizeList } = useLanguage()
  const say = useKhmer(LOCATIONS_BOOK)
  const localizedBranches = useLocalized(dojangBranches, BRANCH_WORDS)
  const [activeBranchId, setActiveBranchId] = React.useState<string>(dojangBranches[0].id)

  const activeBranch = React.useMemo(() => {
    return localizedBranches.find((b) => b.id === activeBranchId) || localizedBranches[0]
  }, [localizedBranches, activeBranchId])

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero
        eyebrow={t.locations.badge}
        eyebrowIcon={Building2}
        title={t.locations.heroTitle1}
        accent={t.locations.heroTitle2}
        description={t.locations.heroSubtitle}
      />

      {/* Branch choice */}
      <section aria-label={say('Choose a branch')} className="container mx-auto mb-10 max-w-5xl px-4 sm:mb-12 sm:px-6 lg:px-8">
        <SafeGrid
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
          isEmpty={!localizedBranches || localizedBranches.length === 0}
          emptyTitle={say('No Branches Available')}
          emptyMessage={say('Branch locations are currently updating. Please check back shortly.')}
        >
          {localizedBranches.map((branch) => {
            const isSelected = activeBranch?.id === branch.id
            return (
              <div key={branch.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveBranchId(branch.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'flex w-full flex-1 cursor-pointer flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-colors duration-300 touch-press sm:p-6 dark:bg-zinc-900/40',
                    isSelected
                      ? 'border-brand-red'
                      : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600'
                  )}
                >
                  <span className="block">
                    <span
                      className={cn(
                        'inline-block rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest',
                        branch.isHeadquarters
                          ? 'bg-brand-red text-white'
                          : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                      )}
                    >
                      {branch.isHeadquarters ? t.common.headquarters : t.common.branch02}
                    </span>
                    <span className="mt-3 block text-lg font-black uppercase tracking-tight text-zinc-900 sm:text-xl dark:text-white">
                      {branch.name}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{branch.tagline}</span>
                  </span>

                  <span className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-200 pt-3 text-xs text-zinc-500 dark:border-zinc-800">
                    <span className="flex items-center gap-1.5 font-medium">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {branch.address.district}
                    </span>
                    <span className={cn('text-[11px] font-bold uppercase tracking-wider', isSelected ? 'text-brand-red' : 'text-zinc-500')}>
                      {isSelected ? say('Viewing Branch') : say('Select Branch')}
                    </span>
                  </span>
                </button>
                <Link
                  href={branchPagePath(branch.id)}
                  aria-label={`${t.common.viewDetails}: ${branch.name}`}
                  className="mt-1 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-600 transition-colors hover:text-brand-red dark:text-zinc-400"
                >
                  {t.common.viewDetails} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )
          })}
        </SafeGrid>
      </section>

      {/* The chosen branch */}
      {activeBranch && (
        <section key={activeBranch.id} className="container mx-auto max-w-6xl animate-fade-in px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40">
            {/* Cover. On phones the words stand under the photo, so that nothing covers a face. */}
            <div className="dark relative overflow-hidden bg-zinc-900 sm:aspect-[16/9] md:aspect-[21/9]">
              <div className="aspect-[16/9] sm:absolute sm:inset-0 sm:aspect-auto">
              <PhotoOrPlate src={activeBranch.image} plateLines={[activeBranch.isHeadquarters ? '본관' : '올림픽']} alt={activeBranch.name} sizes="(min-width: 1152px) 1088px, 100vw" className="h-full w-full object-cover object-[60%_25%]" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-t from-black/90 via-black/30 to-transparent sm:block" />
              <PhotoCredit src={activeBranch.image} className="absolute right-3 top-3 z-10 rounded-md bg-black/70 px-2 py-1 text-[11px] text-zinc-200" />

              <div className="relative z-10 flex flex-col justify-between gap-4 p-6 sm:absolute sm:inset-x-8 sm:bottom-8 sm:p-0 md:flex-row md:items-end">
                <div>
                  <span className="mb-2 inline-block rounded-lg bg-brand-red px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                    {activeBranch.isHeadquarters ? t.common.headquarters : t.common.branch02}
                  </span>
                  <h2 className="text-2xl font-black uppercase leading-none tracking-tight text-white sm:text-3xl md:text-5xl">
                    {activeBranch.name}
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-300">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {activeBranch.address.street}, {activeBranch.address.district}, {activeBranch.address.city}
                  </p>
                </div>

                <a
                  href={activeBranch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-2 self-start rounded-xl bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-900 transition-colors hover:bg-zinc-200 touch-press md:self-auto"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> {say('Open in Google Maps')}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:p-12 lg:grid-cols-12 lg:gap-12">
              {/* Schedule and contacts */}
              <div className="space-y-8 lg:col-span-6">
                <div>
                  <h3 className={labelClass}>
                    <Clock className="h-4 w-4" aria-hidden="true" /> {t.locations.operatingHours}
                  </h3>
                  <div className="space-y-3">
                    {activeBranch.scheduleGroups.map((group, idx) => (
                      <div key={idx} className="rounded-xl border border-zinc-200 p-4 sm:p-5 dark:border-zinc-800">
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white">
                            <Calendar className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                            {group.label}
                          </span>
                          <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            {group.badge}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {group.slots.map((slot, sIdx) => (
                            <span
                              key={sIdx}
                              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                            >
                              <ClassTime slot={slot} />
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className={labelClass}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> {t.locations.directContact}
                  </h3>
                  <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className={contactBoxClass}>
                      <dt className={contactTermClass}>{say('Desk Phone')}</dt>
                      <dd>
                        <a href={`tel:${activeBranch.phone.replace(/\s+/g, '')}`} className={contactLinkClass}>
                          {activeBranch.phone}
                        </a>
                      </dd>
                    </div>
                    <div className={contactBoxClass}>
                      <dt className={contactTermClass}>{say('Admissions Email')}</dt>
                      <dd className="min-w-0">
                        <a href={`mailto:${activeBranch.email}`} className={cn(contactLinkClass, 'block min-w-0 break-words leading-8')}>
                          {activeBranch.email}
                        </a>
                      </dd>
                    </div>
                    <div className={cn(contactBoxClass, 'sm:col-span-2')}>
                      <dt className={contactTermClass}>{say('WhatsApp Hotline')}</dt>
                      <dd>
                        <a
                          href={`https://wa.me/${activeBranch.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(contactLinkClass, 'gap-1.5')}
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                          {activeBranch.whatsapp}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Highlights, map and booking */}
              <div className="flex flex-col justify-between space-y-8 lg:col-span-6">
                <div>
                  <h3 className={labelClass}>{t.locations.facilityHighlights}</h3>
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeBranch.features.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 rounded-xl border border-zinc-200 p-4 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
                    <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                      <span className="min-w-0 break-words">
                        {say('Map')}: {activeBranch.name}
                      </span>
                    </span>
                    <a
                      href={activeBranch.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] shrink-0 items-center gap-1 whitespace-nowrap pl-3 text-xs font-bold text-brand-red hover:underline"
                    >
                      {say('Full Map')} <Navigation className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                  <iframe
                    src={activeBranch.mapEmbedUrl}
                    width="100%"
                    height="230"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${activeBranch.name} Google Map`}
                    className="w-full grayscale contrast-125 dark:invert dark:hue-rotate-180"
                  />
                </div>

                <div className="dark space-y-4 rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-white sm:p-8">
                  <div>
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-zinc-400">{say('Free class')}</span>
                    <h3 className="text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                      {say('Train At')} {activeBranch.name.split(' (')[0]}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                      {t.locations.trialText}
                    </p>
                  </div>

                  <Link
                    href={freeClassHref({ branch: activeBranch.id })}
                    className={buttonStyles({ variant: 'primary', size: 'lg', className: 'w-full' })}
                  >
                    {t.locations.bookTrialAtBranch} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
