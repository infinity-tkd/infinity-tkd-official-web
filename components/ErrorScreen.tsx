'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import {
  AlertTriangle,
  Compass,
  Home,
  RotateCcw,
  ShieldAlert,
  WifiOff,
  ServerCrash,
  Clock,
  Hammer,
  ArrowRight,
} from 'lucide-react'
import { buttonStyles } from '@/components/ui/Button'
import { SITE_BOOK } from '@/data/khmer/books'
import type { ErrorText } from '@/data/words/types'
import { useKhmer } from '@/lib/useKhmer'
import { useWords } from '@/lib/useWords'
import { wordPack } from '@/lib/words'

export type ErrorType = '404' | '500' | '501' | '502' | '503' | '504' | 'server-error'

interface ErrorScreenProps {
  code: ErrorType
  customTitle?: string
  customMessage?: string
  reset?: () => void
}

interface ErrorConfig {
  code: string
  badge: string
  title: string
  message: string
  icon: React.ElementType
  actionType: 'home' | 'retry' | 'contact'
}

const errorConfigs: Record<ErrorType, ErrorConfig> = {
  '404': {
    code: '404',
    badge: 'Page not found',
    title: 'Page Not Found',
    message: 'This page has moved or does not exist. Check the address, or start again from the home page.',
    icon: Compass,
    actionType: 'home',
  },
  '500': {
    code: '500',
    badge: 'Something went wrong',
    title: 'Something Went Wrong',
    message: 'The page could not load. Please try again. If it keeps happening, call or message us.',
    icon: ServerCrash,
    actionType: 'retry',
  },
  '501': {
    code: '501',
    badge: 'Not ready yet',
    title: 'Not Ready Yet',
    message: 'We are still working on this part of the website.',
    icon: Hammer,
    actionType: 'home',
  },
  '502': {
    code: '502',
    badge: 'Connection problem',
    title: 'Connection Problem',
    message: 'The website did not get an answer in time. Please try again in a minute.',
    icon: ShieldAlert,
    actionType: 'retry',
  },
  '503': {
    code: '503',
    badge: 'Back soon',
    title: 'Back Soon',
    message: 'We are updating the website. Please come back in a few minutes.',
    icon: AlertTriangle,
    actionType: 'retry',
  },
  '504': {
    code: '504',
    badge: 'Too slow',
    title: 'This Took Too Long',
    message: 'The website took too long to answer. Check your connection and try again.',
    icon: Clock,
    actionType: 'retry',
  },
  'server-error': {
    code: 'OFFLINE',
    badge: 'No connection',
    title: 'No Connection',
    message: 'We could not reach the website. Check your internet connection and try again.',
    icon: WifiOff,
    actionType: 'retry',
  },
}

/** The errors in the other languages. */
const ERROR_WORDS = wordPack<Record<string, ErrorText>>({}, {
  km: () => import('@/data/words/errors.km'),
  zh: () => import('@/data/words/errors.zh'),
  ko: () => import('@/data/words/errors.ko'),
})

export function ErrorScreen({ code, customTitle, customMessage, reset }: ErrorScreenProps) {
  const say = useKhmer(SITE_BOOK)
  const config = errorConfigs[code] || errorConfigs['404']
  const Icon = config.icon

  const own = useWords(ERROR_WORDS)[code]
  const displayBadge = own?.badge ?? config.badge
  const displayTitle = customTitle || (own?.title ?? config.title)
  const displayMessage = customMessage || (own?.message ?? config.message)

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-white dark:bg-black text-zinc-900 dark:text-white px-4 py-20 relative overflow-hidden font-sans selection:bg-brand-red selection:text-white transition-colors duration-500">
      <div className="container mx-auto max-w-2xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-6">
          <Icon className="w-4 h-4" /> {displayBadge}
        </div>

        {/* Large Code & Title */}
        <div className="mb-6">
          <span className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter text-brand-red block leading-none">
            {config.code}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-zinc-900 dark:text-white mt-3">
            {displayTitle}
          </h1>
        </div>

        {/* Descriptive Message */}
        <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-300 font-light leading-relaxed mb-10 max-w-xl mx-auto px-2">
          {displayMessage}
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto mb-12">
          {reset ? (
            <button
              onClick={() => reset()}
              className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}
            >
              <RotateCcw className="w-4 h-4" /> {say('Try Again')}
            </button>
          ) : (
            <Link
              href="/"
              className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}
            >
              <Home className="w-4 h-4" /> {say('Return to Homepage')}
            </Link>
          )}

          <Link
            href="/academy"
            className={buttonStyles({ variant: 'outline', size: 'lg', className: 'w-full sm:w-auto' })}
          >
            {say('See our classes')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Quick Route Directory Helper */}
        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 block mb-4">
            {say('Go to')}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs">
            <Link href="/about" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('About us')}
            </Link>
            <Link href="/academy" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Courses and belts')}
            </Link>
            <Link href="/achievements" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Medals and results')}
            </Link>
            <Link href="/locations" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Branches')}
            </Link>
            <Link href="/pricing" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Memberships')}
            </Link>
            <Link href="/contact" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Contact us')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
