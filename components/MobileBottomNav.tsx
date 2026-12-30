'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { usePathname } from 'next/navigation'
import {
  Home,
  GraduationCap,
  CreditCard,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { FREE_TRIAL_HREF, isPathActive } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { SITE_BOOK } from '@/data/khmer/books'
import { useKhmer } from '@/lib/useKhmer'
import { useScrollNavContext } from '@/context/ScrollNavContext'

export function MobileBottomNav() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const say = useKhmer(SITE_BOOK)
  const { isNavVisible, revealNav } = useScrollNavContext()

  // Labels per language for bottom tabs
  const labels = {
    home: language === 'km' ? 'ទំព័រដើម' : language === 'zh' ? '首页' : language === 'ko' ? '홈' : 'Home',
    academy: language === 'km' ? 'កម្មវិធី' : language === 'zh' ? '课程' : language === 'ko' ? '아카데미' : 'Academy',
    prices: language === 'km' ? 'តម្លៃ' : language === 'zh' ? '价格' : language === 'ko' ? '수련비' : 'Prices',
    locations: language === 'km' ? 'ទីតាំង' : language === 'zh' ? '道馆' : language === 'ko' ? '도장위치' : 'Locations',
    trial: language === 'km' ? 'សាកល្បង' : language === 'zh' ? '免费课' : language === 'ko' ? '무료 수업' : 'Free class',
  }

  const isHome = isPathActive(pathname, '/')
  const isAcademy = ['/academy', '/programs', '/belt-journey', '/incubator'].some((href) => isPathActive(pathname, href))
  const isPrices = isPathActive(pathname, '/pricing')
  const isLocations = isPathActive(pathname, '/locations')
  const isTrial = isPathActive(pathname, FREE_TRIAL_HREF)

  const navItems = [
    {
      href: '/',
      label: labels.home,
      icon: Home,
      isActive: isHome,
    },
    {
      href: '/academy',
      label: labels.academy,
      icon: GraduationCap,
      isActive: isAcademy,
    },
    {
      href: '/pricing',
      label: labels.prices,
      icon: CreditCard,
      isActive: isPrices,
    },
    {
      href: '/locations',
      label: labels.locations,
      icon: MapPin,
      isActive: isLocations,
    },
    {
      href: FREE_TRIAL_HREF,
      label: labels.trial,
      icon: Sparkles,
      isActive: isTrial,
      isSpecial: true,
    },
  ]

  // Native-style tab bar: frosted glass, hairline edge, tint-only active state, sentence-case labels.
  return (
    <nav
      aria-label={say('Mobile navigation')}
      // Keyboard focus on a tab brings the bar back if it is tucked away.
      onFocus={revealNav}
      className={cn(
        'lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200/70 dark:border-white/[0.06] bg-white/85 dark:bg-black/80 backdrop-blur-xl backdrop-saturate-150 pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)] transition-transform duration-300 ease-out-expo',
        isNavVisible ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="mx-auto grid h-[var(--tabbar-h)] max-w-lg grid-cols-5 items-center px-1 short:max-w-2xl">
        {navItems.map((item) => {
          const Icon = item.icon
          // 10px under 340px wide (a Galaxy Fold's cover display): "Academy" and "Locations" no longer end in "...".
          const labelClass = cn(
            'mt-1 max-w-full truncate px-1 short:mt-0 text-[11px] font-semibold leading-none transition-colors max-[21.25em]:px-0 max-[21.25em]:text-[10px]',
            // Deeper than the brand red on white: 11px text needs the stronger contrast.
            item.isActive ? 'text-brand-700 dark:text-brand-red' : 'text-zinc-500 dark:text-zinc-400'
          )

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              className="group flex min-h-[44px] cursor-pointer flex-col items-center justify-center touch-press short:flex-row short:gap-1"
            >
              {/* Every icon sits in the same 28px box, so all five labels share one baseline. */}
              {item.isSpecial ? (
                <span
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-xl transition-colors duration-200',
                    item.isActive ? 'bg-brand-red text-white' : 'bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-white'
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              ) : (
                <span className="flex h-7 w-7 items-center justify-center">
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      'h-[22px] w-[22px] transition-colors duration-200',
                      item.isActive ? 'text-brand-red' : 'text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white'
                    )}
                    strokeWidth={item.isActive ? 2.25 : 1.75}
                  />
                </span>
              )}
              <span className={labelClass}>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
