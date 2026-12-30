'use client'

import { Check } from 'lucide-react'
import { InfinityMotion } from '@/components/InfinityMotion'
import { Price } from '@/components/pricing/Price'
import { useLanguage } from '@/context/LanguageContext'
import { dollars, fill, pricePerClass, type MembershipPrices } from '@/lib/membership'
import './NewStudentPass.css'

/**
 * The new student offer as a tear-off pass: what the first payment covers, then what it costs and what comes after it.
 * Dark in both themes, like the rank card in the student portal, so it carries the `dark` class. The notches where the
 * two halves meet are cut with a mask (.pass-top and .pass-stub in globals.css), so they show the page behind.
 */
export function NewStudentPass({ prices }: { prices: MembershipPrices }) {
  const { t } = useLanguage()
  const { registration, monthly, classesPerWeek } = prices
  const covered = [
    { name: t.pricing.passRegistration },
    { name: t.pricing.passUniform },
    // What a month costs without the offer: the one part of the pass whose worth the price list itself gives.
    { name: t.pricing.passFirstMonth, worth: monthly.was },
  ]

  return (
    <section aria-labelledby="pass-title" className="dark w-full max-w-md text-white">
      <div className="pass-top p-6 pb-7 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 id="pass-title" className="text-lg font-bold">
            {t.pricing.passTitle}
          </h2>
          <InfinityMotion highlight="once" className="w-14 shrink-0" />
        </div>
        <ul className="mt-5 space-y-4">
          {covered.map(({ name, worth }) => (
            <li key={name} className="flex items-start justify-between gap-4 text-base">
              <span className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                <span>{name}</span>
              </span>
              <span className="shrink-0 text-right text-zinc-300">
                {worth !== undefined && (
                  <>
                    <span className="sr-only">{t.pricing.regularPrice} </span>
                    <s className="mr-2 text-zinc-500 decoration-1">{dollars(worth)}</s>
                  </>
                )}
                {t.pricing.included}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pass-stub p-6 pt-7 sm:p-8">
        <p className="text-sm text-zinc-300">{t.pricing.passToday}</p>
        <Price reveal price={registration} className="text-7xl sm:text-8xl" wasClassName="text-3xl" />

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-sm text-zinc-300">{t.pricing.passThen}</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <Price price={monthly} className="text-3xl" wasClassName="text-lg" />
            <span className="text-base text-zinc-300">{t.pricing.perMonth}</span>
          </p>
          <p className="mt-2 text-base font-semibold text-white">{fill(t.pricing.classesAWeek, { classes: classesPerWeek })}</p>
          <p className="mt-1 text-sm text-zinc-300">{fill(t.pricing.perClass, { each: dollars(pricePerClass(prices)) })}</p>
          <p className="mt-0.5 text-sm text-zinc-300">{t.pricing.passForLife}</p>
        </div>

        {registration.was !== undefined && monthly.was !== undefined && (
          <p className="mt-5 text-sm leading-relaxed text-zinc-400">
            {fill(t.pricing.passAfter, { registration: dollars(registration.was), monthly: dollars(monthly.was) })}
          </p>
        )}
      </div>
    </section>
  )
}
