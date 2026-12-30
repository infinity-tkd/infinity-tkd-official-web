'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight, Check, ChevronDown, ClipboardList, Flag, Globe, Medal } from 'lucide-react'
import { PickTwoDays } from '@/components/PickTwoDays'
import { NewStudentPass } from '@/components/pricing/NewStudentPass'
import { PaymentChoices } from '@/components/pricing/PaymentChoices'
import { StudentAppSection } from '@/components/pricing/StudentAppSection'
import { AnswerBox } from '@/components/seo/AnswerBox'
import { buttonStyles } from '@/components/ui/Button'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { FoldOnPhone } from '@/components/ui/FoldOnPhone'
import { Eyebrow } from '@/components/ui/PageHero'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ACADEMY_APPS } from '@/config/academyApps'
import { FREE_TRIAL_HREF } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import type { PricingFaq } from '@/data/pricing'
import type { AnswerEntry } from '@/data/searchQuestions'
import { dollars, fill, type MembershipPrices } from '@/lib/membership'
import { cn } from '@/lib/utils'

const textLinkClass =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-brand-red dark:text-white dark:decoration-zinc-700'

/** Something every member gets: an open card from `md` on; on a phone one folded line of a list that <StudentAppSection> ends. */
const cardClass =
  'flex flex-col border border-zinc-200 bg-white max-md:border-b-0 max-md:first:rounded-t-2xl md:rounded-2xl md:p-8 dark:border-zinc-800 dark:bg-zinc-900/40'

interface PricingPageClientProps {
  /** Worked out on the server from content/pricing.json (app/pricing/page.tsx). */
  prices: MembershipPrices
  faqs: PricingFaq[]
  /** "How much do Taekwondo classes cost in Phnom Penh?", from the same prices. */
  answer: AnswerEntry
}

export function PricingPageClient({ prices, faqs, answer }: PricingPageClientProps) {
  const { t, language } = useLanguage()
  const { offerOpen } = prices
  const words = { registration: dollars(prices.registration.now), monthly: dollars(prices.monthly.now), classes: prices.classesPerWeek }

  const steps = [
    { title: t.pricing.step1Title, text: t.pricing.step1Text },
    { title: fill(t.pricing.step2Title, words), text: offerOpen ? t.pricing.step2Text : t.pricing.step2TextRegular },
    { title: t.pricing.step3Title, text: fill(t.pricing.step3Text, words) },
  ]

  return (
    <div className="overflow-x-hidden pb-12 sm:pb-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* The offer, with the pass that shows what the first payment covers. */}
        <section className="grid grid-cols-1 items-center gap-6 pb-12 pt-24 sm:gap-10 sm:pb-20 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16 lg:pt-32">
          <div>
            <Eyebrow className="mb-4 sm:mb-5">{offerOpen ? t.pricing.badge : t.pricing.badgeRegular}</Eyebrow>
            <h1 className="break-words text-4xl font-black uppercase leading-[1] tracking-tight text-zinc-900 [text-wrap:balance] sm:text-6xl xl:text-7xl dark:text-white">
              {fill(t.pricing.heroTitle1, words)}{' '}
              <span className="block text-brand-red [text-wrap:balance]">{fill(offerOpen ? t.pricing.heroTitle2 : t.pricing.heroTitle2Regular, words)}</span>
            </h1>
            {/* On a phone the pass comes next and lists the same three things, with the price. */}
            <p className={cn('mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400', offerOpen && 'max-sm:hidden')}>
              {fill(offerOpen ? t.pricing.heroText : t.pricing.heroTextRegular, words)}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <a href={ACADEMY_APPS.registration} className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                {fill(t.pricing.registerCta, words)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link href={FREE_TRIAL_HREF} className={buttonStyles({ variant: 'outline', size: 'lg' })}>
                {t.pricing.trialCta}
              </Link>
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {[t.pricing.firstClassFree, t.pricing.noLock].map((promise) => (
                <li key={promise} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                  {promise}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center lg:justify-end">
            {offerOpen ? <NewStudentPass prices={prices} /> : <RegularPrices prices={prices} />}
          </div>
        </section>

        {/* From the second month */}
        <section className="sm:mt-12">
          <SectionHeader
            size="md"
            title={t.pricing.payTitle1}
            accent={t.pricing.payTitle2}
            description={fill(t.pricing.payText, words)}
          />
          <div className="mt-7 sm:mt-10">
            <PaymentChoices prices={prices} />
          </div>
          <PickTwoDays summary className="mt-9 sm:mt-12" />
        </section>

        {/* What a member gets */}
        <section className="mt-12 sm:mt-32">
          <SectionHeader size="md" title={t.pricing.benefitsTitle1} accent={t.pricing.benefitsTitle2} />
          <div className="mt-5 grid grid-cols-1 sm:mt-10 md:gap-5 lg:grid-cols-2 lg:gap-6">
            <article className={cardClass}>
              <FoldOnPhone icon={Globe} title={t.pricing.competeTitle} contentClassName="px-5 pb-5 md:p-0">
                <h3 className="text-xl font-bold text-zinc-900 max-md:hidden sm:text-2xl dark:text-white">{t.pricing.competeTitle}</h3>
                <p className="mt-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{t.pricing.competeText}</p>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    { icon: Flag, name: t.pricing.competeNational },
                    { icon: Globe, name: t.pricing.competeInternational },
                  ].map(({ icon: Icon, name }) => (
                    <li
                      key={name}
                      className="flex items-center gap-3 rounded-xl bg-zinc-100 p-4 text-sm font-bold text-zinc-900 sm:flex-col sm:items-start sm:gap-5 sm:p-5 sm:text-base dark:bg-zinc-800/70 dark:text-white"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-brand-red sm:h-7 sm:w-7" aria-hidden="true" />
                      {name}
                    </li>
                  ))}
                </ul>
                {/* Checked: Wikipedia, "Taekwondo at the 2023 SEA Games" (see lib/structuredData.ts). */}
                <p className="mt-auto flex items-start gap-2.5 pt-6 text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                  <Medal className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                  {t.pricing.competeProof}
                </p>
              </FoldOnPhone>
            </article>

            <article className={cardClass}>
              <FoldOnPhone icon={ClipboardList} title={t.pricing.transcriptTitle} contentClassName="px-5 pb-5 md:p-0">
                <h3 className="text-xl font-bold text-zinc-900 max-md:hidden sm:text-2xl dark:text-white">{t.pricing.transcriptTitle}</h3>
                <p className="mt-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{t.pricing.transcriptText}</p>
                <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                  {t.pricing.transcriptItems.map((item) => (
                    <li key={item} className="flex items-center gap-3 py-3 text-sm font-semibold text-zinc-900 dark:text-white">
                      <Check className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FoldOnPhone>
            </article>
          </div>
        </section>

        {/* On a phone this is the last line of the same list. */}
        <div className="md:mt-24 lg:mt-32">
          <StudentAppSection />
        </div>

        {/* How to join */}
        <section className="mt-12 sm:mt-32">
          <SectionHeader size="md" title={t.pricing.joinTitle1} accent={t.pricing.joinTitle2} />
          <ol className="mt-5 grid grid-cols-1 gap-3 sm:mt-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 border-t border-zinc-200 pt-3 md:block md:border-t-2 md:border-zinc-900 md:pt-5 dark:border-zinc-800 md:dark:border-white">
                <span aria-hidden="true" className="w-6 shrink-0 text-3xl font-black leading-none tabular-nums tracking-tight text-brand-red md:text-5xl">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-snug text-zinc-900 md:mt-3 dark:text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 md:mt-1.5 md:text-base dark:text-zinc-400">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-col gap-x-8 gap-y-3 md:mt-10 md:flex-row md:items-center">
            {/* On a phone the page already has this button at its top and at its end. */}
            <a href={ACADEMY_APPS.registration} className={buttonStyles({ variant: 'primary', size: 'lg', className: 'shrink-0 max-md:hidden' })}>
              {fill(t.pricing.registerCta, words)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p>{t.pricing.ageNote}</p>
              {/* The age groups and class types have their home on the Academy page; they are linked, not repeated. */}
              <Link href="/academy" className={textLinkClass}>
                {t.pricing.agesLink} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Questions: the price question first, whole and in plain words, then the rest. */}
        <section className="mx-auto mt-12 max-w-3xl sm:mt-32">
          <SectionHeader size="md" title={t.pricing.faqTitle1} accent={t.pricing.faqTitle2} />
          <AnswerBox entry={answer} as="h3" small className="mt-5 sm:mt-10" />
          <Questions faqs={faqs} language={language} />
        </section>

        <div className="mt-12 sm:mt-32">
          <CtaBanner
            lowOnPhone
            title={fill(offerOpen ? t.pricing.closeTitle : t.pricing.closeTitleRegular, words)}
            description={offerOpen ? t.pricing.closeText : t.pricing.closeTextRegular}
            href={ACADEMY_APPS.registration}
            label={fill(t.pricing.registerCta, words)}
            secondary={{ href: FREE_TRIAL_HREF, label: t.pricing.trialCta }}
          />
        </div>
      </div>
    </div>
  )
}

/** While no offer is running: the two prices, and nothing the regular registration is not known to include. */
function RegularPrices({ prices }: { prices: MembershipPrices }) {
  const { t } = useLanguage()
  return (
    <dl className="w-full max-w-md divide-y divide-zinc-200 rounded-2xl border border-zinc-200 px-6 sm:px-8 dark:divide-zinc-800 dark:border-zinc-800">
      {[
        { name: t.pricing.passRegistration, amount: prices.registration.now, unit: null, note: null },
        {
          name: t.pricing.passThen,
          amount: prices.monthly.now,
          unit: t.pricing.perMonth,
          note: fill(t.pricing.classesAWeek, { classes: prices.classesPerWeek }),
        },
      ].map(({ name, amount, unit, note }) => (
        <div key={name} className="py-7">
          <dt className="text-sm text-zinc-600 dark:text-zinc-400">{name}</dt>
          <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-7xl font-black tabular-nums tracking-tight text-zinc-900 dark:text-white">{dollars(amount)}</span>
            {unit && <span className="text-base text-zinc-600 dark:text-zinc-400">{unit}</span>}
          </dd>
          {note && <dd className="mt-2 text-base font-semibold text-zinc-900 dark:text-white">{note}</dd>}
        </div>
      ))}
    </dl>
  )
}

function Questions({ faqs, language }: { faqs: PricingFaq[]; language: string }) {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null)
  return (
    <div className="mt-5 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {faqs.map((faq, idx) => {
        const open = openFaq === idx
        const translated = language === 'en' ? undefined : faq.translations?.[language as 'km' | 'zh' | 'ko']
        // A question the editor has not translated is shown in English, and says so.
        const mark = (text: string | undefined) => (language !== 'en' && !text ? 'en' : undefined)
        return (
          <div key={faq.q}>
            <h3>
              <button
                type="button"
                id={`faq-question-${idx}`}
                onClick={() => setOpenFaq(open ? null : idx)}
                aria-expanded={open}
                aria-controls={`faq-answer-${idx}`}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red sm:min-h-[56px] sm:px-6 sm:py-4 sm:text-base dark:text-white dark:hover:bg-zinc-900/60"
              >
                <span lang={mark(translated?.q)}>{translated?.q ?? faq.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn('h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ease-out-expo', open && 'rotate-180')}
                />
              </button>
            </h3>
            {/* Opens smoothly: the row animates from 0fr to 1fr; closed answers are inert. */}
            <div
              className={cn(
                'grid transition-[grid-template-rows] duration-300 ease-out-expo motion-reduce:transition-none',
                open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div id={`faq-answer-${idx}`} role="region" aria-labelledby={`faq-question-${idx}`} inert={!open} className="overflow-hidden">
                <p lang={mark(translated?.a)} className="px-5 pb-5 text-sm leading-relaxed text-zinc-600 sm:px-6 dark:text-zinc-400">
                  {translated?.a ?? faq.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
