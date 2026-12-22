'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight, ChevronDown, Medal, Pause, Play } from 'lucide-react'
import { HeroLogoMotion } from '@/components/home/HeroLogoMotion'
import { buttonStyles } from '@/components/ui/Button'
import { FREE_TRIAL_HREF } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { SITE_KM } from '@/data/khmer/site'
import { useKhmer } from '@/lib/useKhmer'
import { dollars, fill, type MembershipPrices } from '@/lib/membership'

type Motion = 'auto' | 'playing' | 'paused'

/** The first screen: who we are, the slogan, and the two ways in (a free class, or the new student price). */
export function HeroSection({ prices }: { prices: MembershipPrices }) {
  const { t } = useLanguage()
  const say = useKhmer(SITE_KM)
  const words = { registration: dollars(prices.registration.now) }
  // The logo's light loops without end, so visitors get a pause control (WCAG 2.2.2). "auto" plays unless the
  // system asks for reduced motion; CSS reads that preference, so the logo and the button are right before hydration.
  const [motion, setMotion] = React.useState<Motion>('auto')
  const toggleMotion = () =>
    setMotion((current) => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const running = current === 'playing' || (current === 'auto' && !reduce)
      return running ? 'paused' : 'playing'
    })

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pb-20 pt-16 sm:pt-20 md:min-h-[94vh] md:pt-24 lg:min-h-screen">
      <div className="container relative z-20 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Brand moment: the belt ties itself into the Infinity loop above the name, then a light keeps
            running through it, forming the logo lockup. */}
        <HeroLogoMotion
          motion={motion}
          label={t.hero.badge}
          className="mx-auto mb-5 h-auto w-44 sm:mb-7 sm:w-56 md:w-72 xl:w-80"
        />

        <h1
          className="mb-4 animate-fade-in-up break-words text-4xl font-black uppercase leading-[0.95] tracking-tight text-zinc-900 dark:text-white sm:mb-6 sm:text-6xl sm:leading-none md:text-7xl lg:text-8xl xl:text-9xl"
          style={{ animationDelay: '0.15s' }}
        >
          {t.hero.title1} <span className="text-brand-red">{t.hero.title2}</span>
        </h1>

        <p
          className="mx-auto mb-3 animate-fade-in-up px-2 text-lg font-bold leading-snug text-zinc-900 [text-wrap:balance] dark:text-white sm:mb-4 sm:text-2xl"
          style={{ animationDelay: '0.2s' }}
        >
          {t.common.slogan}
        </p>

        <p
          className="mx-auto mb-4 max-w-2xl animate-fade-in-up px-2 text-[15px] font-light leading-relaxed text-zinc-700 [text-wrap:balance] dark:text-zinc-300 sm:text-base md:text-lg lg:text-xl"
          style={{ animationDelay: '0.25s' }}
        >
          {t.hero.subtitle}
        </p>

        {/* A result anyone can check (Wikipedia, "Taekwondo at the 2023 SEA Games"). */}
        <p
          className="mx-auto mb-7 max-w-xl animate-fade-in-up px-2 text-[13px] font-semibold leading-relaxed text-zinc-800 dark:text-zinc-200 sm:mb-9"
          style={{ animationDelay: '0.3s' }}
        >
          <Medal className="mr-1.5 inline h-4 w-4 -translate-y-px text-brand-red" aria-hidden="true" />
          {t.hero.credential}
        </p>

        <div
          className="mx-auto flex w-full max-w-md animate-fade-in-up flex-col items-center justify-center gap-3.5 px-4 sm:max-w-none sm:flex-row sm:gap-4"
          style={{ animationDelay: '0.35s' }}
        >
          <Link href={FREE_TRIAL_HREF} className={buttonStyles({ variant: 'primary', size: 'lg', className: 'w-full sm:w-auto' })}>
            {t.hero.ctaTrial} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/pricing" className={buttonStyles({ variant: 'outline', size: 'lg', className: 'w-full sm:w-auto' })}>
            {prices.offerOpen ? fill(t.hero.ctaOffer, words) : t.hero.ctaPrices}
          </Link>
        </div>

        {/* What the price on the button covers, while the new student offer runs. */}
        {prices.offerOpen && (
          <p className="mx-auto mt-4 max-w-md animate-fade-in-up px-2 text-[13px] leading-relaxed text-zinc-600 [text-wrap:balance] dark:text-zinc-400" style={{ animationDelay: '0.4s' }}>
            {fill(t.hero.offerNote, words)}
          </p>
        )}
      </div>

      <a
        href="#overview"
        aria-label={say('Scroll to the dojang overview')}
        className="absolute bottom-6 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full text-zinc-400 transition-colors hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:text-zinc-500 dark:hover:text-white"
      >
        <ChevronDown className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* Shows Pause while the logo runs and Play while it rests (CSS picks one, see .hero-motion-toggle). */}
      <button
        type="button"
        data-motion={motion}
        onClick={toggleMotion}
        className="hero-motion-toggle absolute bottom-6 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white sm:right-6 lg:right-8"
      >
        <span className="hm-when-running inline-flex">
          <Pause className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{t.hero.pauseMotion}</span>
        </span>
        <span className="hm-when-paused inline-flex">
          <Play className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{t.hero.playMotion}</span>
        </span>
      </button>
    </section>
  )
}
