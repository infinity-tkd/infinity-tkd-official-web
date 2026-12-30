'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight, ChevronDown, Medal, Pause, Play } from 'lucide-react'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { HeroLogoMotion } from '@/components/home/HeroLogoMotion'
import { buttonStyles } from '@/components/ui/Button'
import { FREE_TRIAL_HREF } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { PHOTO_WORDS, sitePhoto } from '@/data/sitePhotos'
import { SITE_BOOK } from '@/data/khmer/books'
import { useKhmer } from '@/lib/useKhmer'
import { useWords } from '@/lib/useWords'
import { dollars, fill, type MembershipPrices } from '@/lib/membership'

type Motion = 'auto' | 'playing' | 'paused'

/** The owner chose this photo out of four on 2026-12-28. The kick must stay whole at every width, see object-position. */
const PHOTO = '/photos/high-kick-at-sunset.jpg'

/** The first screen: who we are, the slogan, and the two ways in (a free class, or the new student price). */
export function HeroSection({ prices }: { prices: MembershipPrices }) {
  const { t, language } = useLanguage()
  const say = useKhmer(SITE_BOOK)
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

  const photo = sitePhoto(PHOTO)
  const alts = useWords(PHOTO_WORDS)

  return (
    <section className="relative overflow-hidden pt-16 sm:pt-20 lg:flex lg:min-h-screen lg:items-center lg:pb-16 lg:pt-24">
      <div className="container relative mx-auto grid max-w-7xl grid-cols-1 items-center px-4 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 xl:gap-16">
        <div className="pt-4 text-center lg:pt-0 lg:text-left">
          {/* Brand moment: the belt ties itself into the Infinity loop above the name, then a light keeps
              running through it, forming the logo lockup. */}
          <div className="relative mx-auto mb-4 w-40 sm:mb-6 sm:w-52 lg:mx-0 lg:w-56 xl:w-64">
            <HeroLogoMotion motion={motion} label={t.hero.badge} className="h-auto w-full" />
            {/* Beside the logo it stops. Shows Pause while the logo runs and Play while it rests (CSS picks one, see
                .hero-motion-toggle). */}
            <button
              type="button"
              data-motion={motion}
              onClick={toggleMotion}
              className="hero-motion-toggle absolute -right-14 max-[18em]:-right-11 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 transition-colors hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:text-zinc-500 dark:hover:text-white"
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
          </div>

          <h1
            className="mb-3 animate-fade-in-up break-words text-4xl font-black uppercase leading-[0.95] tracking-tight text-zinc-900 dark:text-white sm:mb-5 sm:text-6xl md:text-7xl lg:text-6xl xl:text-[5rem]"
            style={{ animationDelay: '0.15s' }}
          >
            {t.hero.title1} <span className="text-brand-red">{t.hero.title2}</span>
          </h1>

          <p
            className="mx-auto mb-3 animate-fade-in-up px-2 text-lg font-bold leading-snug text-zinc-900 [text-wrap:balance] dark:text-white sm:mb-4 sm:text-2xl lg:mx-0 lg:px-0"
            style={{ animationDelay: '0.2s' }}
          >
            {t.common.slogan}
          </p>

          <p
            className="mx-auto mb-6 max-w-xl animate-fade-in-up px-2 text-[15px] leading-relaxed text-zinc-700 [text-wrap:balance] dark:text-zinc-300 sm:mb-8 sm:text-lg lg:mx-0 lg:px-0"
            style={{ animationDelay: '0.25s' }}
          >
            {t.hero.subtitle}
          </p>

          <div
            className="mx-auto flex w-full max-w-md animate-fade-in-up flex-col items-center justify-center gap-3 px-4 sm:max-w-none sm:flex-row sm:gap-4 lg:mx-0 lg:justify-start lg:px-0"
            style={{ animationDelay: '0.3s' }}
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
            <p className="mx-auto mt-4 max-w-md animate-fade-in-up px-2 text-[13px] leading-relaxed text-zinc-600 [text-wrap:balance] dark:text-zinc-400 lg:mx-0 lg:px-0" style={{ animationDelay: '0.35s' }}>
              {fill(t.hero.offerNote, words)}
            </p>
          )}

          {/* A result anyone can check (Wikipedia, "Taekwondo at the 2023 SEA Games"). It stays away from the photo: the
              people in it are not named, and a line under them would read like their names. */}
          <p className="mx-auto mt-4 max-w-md animate-fade-in-up px-2 text-[13px] font-semibold leading-relaxed text-zinc-800 dark:text-zinc-200 lg:mx-0 lg:px-0" style={{ animationDelay: '0.4s' }}>
            <Medal className="mr-1.5 inline h-4 w-4 -translate-y-px text-brand-red" aria-hidden="true" />
            {t.hero.credential}
          </p>
        </div>

        {/* Our own black belts. On a phone the picture runs edge to edge under the buttons, and its top already shows. */}
        <div className="-mx-4 mt-7 sm:-mx-6 sm:mt-10 lg:mx-0 lg:mt-0">
          <div className="relative aspect-[4/3] overflow-hidden bg-zinc-200 sm:aspect-[16/9] lg:aspect-[4/5] lg:max-h-[72vh] lg:w-full lg:rounded-2xl dark:bg-zinc-900">
            <OptimizedImage
              src={PHOTO}
              alt={alts[PHOTO] ?? photo?.alt ?? ''}
              fill
              priority
              // From 1024px the frame is upright and at most 72vh or 670px high; the photo fills that height, so it is drawn
              // 1.4 times as wide as the frame is high.
              sizes="(min-width: 1024px) min(101vh, 940px), 100vw"
              quality={90}
              className="object-cover object-[50%_13%] lg:object-[62%_50%]"
            />
          </div>
        </div>
      </div>

      <a
        href="#overview"
        aria-label={say('Scroll to the dojang overview')}
        className="mx-auto flex h-11 w-11 items-center justify-center rounded-full text-zinc-400 transition-colors hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:text-zinc-500 dark:hover:text-white lg:absolute lg:bottom-4 lg:left-1/2 lg:-translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6" aria-hidden="true" />
      </a>
    </section>
  )
}
