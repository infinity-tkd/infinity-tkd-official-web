'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { Facebook, Instagram, Linkedin, MessageCircle, Rss, Send, Youtube } from 'lucide-react'
import { InfinityLogo } from './InfinityLogo'
import { siteSettings } from '@/config/siteSettings'
import { ACADEMY_APPS } from '@/config/academyApps'
import { getFooterColumns, MESSAGING_LINKS, prefetchFor, type LinkedPages } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { SITE_BOOK } from '@/data/khmer/books'
import { useKhmer } from '@/lib/useKhmer'
import { cn } from '@/lib/utils'

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

/** Icons are matched by platform NAME, so reordering `siteSettings.socials` can never mislabel a link. */
const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Instagram,
  Facebook,
  YouTube: Youtube,
  LinkedIn: Linkedin,
  TikTok: TikTokIcon,
}

const iconLinkClass =
  'flex h-11 w-11 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-colors hover:bg-brand-red hover:text-white touch-press'

/** `linked`: which of the pages that can be empty have something to show, so the footer links to them (see getNavGroups).
 * `builtIn`: the year the site was built. The first drawing must match the page as sent, so on 1 January the new year comes
 * right after it. */
export function Footer({ linked, builtIn }: { linked: LinkedPages; builtIn: number }) {
  const { t, language } = useLanguage()
  const say = useKhmer(SITE_BOOK)
  const columns = getFooterColumns(linked)
  const [year, setYear] = React.useState(builtIn)
  React.useEffect(() => setYear(new Date().getFullYear()), [])

  const channels = [
    { label: 'WhatsApp', href: MESSAGING_LINKS.whatsapp, icon: MessageCircle },
    { label: 'Telegram', href: MESSAGING_LINKS.telegram, icon: Send },
    ...siteSettings.socials
      .filter((social) => SOCIAL_ICONS[social.platform])
      .map((social) => ({ label: social.platform, href: social.url, icon: SOCIAL_ICONS[social.platform] })),
  ]

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-900 bg-white dark:bg-black pb-[calc(6rem+env(safe-area-inset-bottom,0px))] pt-12 font-sans transition-colors duration-300 sm:pt-16 lg:pb-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-zinc-200/80 dark:border-zinc-900 pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand + channels */}
          <div className="col-span-2 space-y-4 lg:col-span-4">
            <Link href="/" className="group inline-flex items-center coarse:min-h-[44px]" aria-label={say('Infinity Taekwondo Home')}>
              <InfinityLogo
                variant="full"
                className="h-8 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            <p className="max-w-sm text-sm font-bold leading-relaxed text-zinc-900 dark:text-white">
              {t.common.slogan}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.footer.tagline}
            </p>

            <ul className="flex flex-wrap items-center gap-2 pt-2">
              {channels.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={iconLinkClass} aria-label={label}>
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
              <li>
                <a href="/blog/feed.xml" className={iconLinkClass} aria-label={say('Blog RSS feed')}>
                  <Rss className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {columns.map((column, index) => (
            <div
              key={column.title(t)}
              className={cn('space-y-3', column.wide ? 'col-span-2 lg:col-span-3' : index === 0 ? 'lg:col-span-2' : 'lg:col-span-3')}
            >
              <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                {column.title(t)}
              </span>
              {/* Touch screens: each link is a full 44px row (the gaps move into the links), so a thumb never misses. */}
              <ul
                className={cn(
                  'space-y-2 text-xs text-zinc-600 dark:text-zinc-400 coarse:space-y-0',
                  column.wide && 'max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-6 max-lg:space-y-0'
                )}
              >
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={prefetchFor(link.href)} className="block py-1.5 transition-colors hover:text-brand-red dark:hover:text-white coarse:py-3.5">
                      {link.label(t)}
                    </Link>
                  </li>
                ))}
                {/* The student app, last in the academy's own column. */}
                {index === 0 && (
                  <li>
                    <a href={ACADEMY_APPS.studentPortal} className="block py-1.5 transition-colors hover:text-brand-red dark:hover:text-white coarse:py-3.5">
                      {t.pricing.portalSignIn}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* The side padding keeps these lines clear of the floating back-to-top button at the page end: it sits in the
            bottom-right corner on every screen size (phones: both sides, so the centred lines stay centred). */}
        <div className="flex flex-col items-center justify-between gap-3 text-balance px-14 pt-8 text-center text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:pl-0 sm:pr-16 sm:text-left">
          <p>
            © {year} {language === 'km' ? `${siteSettings.brand.khmerName}។` : 'Infinity Taekwondo.'} {t.footer.copyright}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 text-[11px] text-zinc-500">
            <span>{say('Kukkiwon curriculum')}</span>
            <span aria-hidden="true">&bull;</span>
            <span>{say('World Taekwondo rules')}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
