'use client'

import Link from '@/components/ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import { Price } from '@/components/pricing/Price'
import { buttonStyles } from '@/components/ui/Button'
import { ACADEMY_APPS } from '@/config/academyApps'
import { useLanguage } from '@/context/LanguageContext'
import { dollars, fill, type MembershipPrices } from '@/lib/membership'

/**
 * The new student offer on the home page: the two prices, what the first one covers, and the way in. The whole story is
 * on /pricing. Nothing at all while no offer is running. Dark in both themes, so it carries the `dark` class.
 */
export function NewStudentOffer({ prices }: { prices: MembershipPrices }) {
  const { t } = useLanguage()
  if (!prices.offerOpen) return null

  const { registration, monthly, classesPerWeek } = prices
  const words = { registration: dollars(registration.now), monthly: dollars(monthly.now), classes: classesPerWeek }

  return (
    <section aria-labelledby="new-student-offer" className="bg-white pt-16 sm:pt-20 dark:bg-black">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="dark grid grid-cols-1 gap-y-6 rounded-2xl bg-zinc-900 p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-16 lg:gap-y-4 lg:p-12">
          <h2 id="new-student-offer" className="self-end text-3xl font-black uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
            {t.pricing.badge}
          </h2>
          <dl className="grid grid-cols-2 gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:grid-cols-1 lg:gap-8 lg:border-l lg:border-white/10 lg:pl-16">
            <div>
              <dt className="text-sm text-zinc-300">{t.pricing.passToday}</dt>
              <dd>
                <Price price={registration} className="text-5xl sm:text-7xl" wasClassName="text-lg sm:text-2xl" />
              </dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-300">{t.pricing.passThen}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-2">
                <Price price={monthly} className="text-5xl sm:text-7xl" wasClassName="text-lg sm:text-2xl" />
                <span className="text-base text-zinc-300">{t.pricing.perMonth}</span>
              </dd>
            </div>
          </dl>
          <div>
            <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">{fill(t.pricing.homeText, words)}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={ACADEMY_APPS.registration} className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                {fill(t.pricing.registerCta, words)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link href="/pricing" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
                {t.pricing.homeCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
