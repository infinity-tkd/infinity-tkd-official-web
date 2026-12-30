'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { usePathname } from 'next/navigation'
import { ArrowRight, BookOpen, ChevronDown, CreditCard, Flame, Layers, Shield, Sparkles, X, Zap } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { InfinityLogo } from './InfinityLogo'
import { LanguageSwitcher } from './LanguageSwitcher'
import { useLanguage } from '@/context/LanguageContext'
import { khmerDigits } from '@/components/seo/localized'
import { SITE_BOOK } from '@/data/khmer/books'
import { useKhmer, useKhmerWords } from '@/lib/useKhmer'
import { useLocalized } from '@/lib/useWords'
import { useScrollNavContext } from '@/context/ScrollNavContext'
import { ACADEMY_APPS } from '@/config/academyApps'
import { FREE_TRIAL_HREF, getNavGroups, isGroupActive, prefetchFor, type LinkedPages, type NavGroup } from '@/config/navigation'
// The small categories module, not the '@/data/library' barrel (which assembles the full technique list).
import { LIBRARY_CATEGORY_WORDS, libraryCategoriesMeta } from '@/data/library/categories'
import { cn } from '@/lib/utils'
import { useDialogFocus } from '@/lib/a11y'
import { neighbour } from '@/lib/arrowFocus'

const categoryIcons: Record<string, React.ElementType> = { BookOpen, Zap, Flame, Shield, Layers, Sparkles }

// coarse: this header also shows on an iPad held sideways, where the titles are pressed with a finger.
// The `after:` strip is an invisible 16px bridge under each title: the library panel starts at the bottom of the header,
// and without the bridge the pointer crossed a dead gap on its way down and the panel closed under it.
const triggerClass =
  "relative flex items-center gap-1.5 py-2 whitespace-nowrap text-xs font-bold uppercase tracking-wider transition-colors duration-300 hover:text-brand-red coarse:min-h-[44px] after:absolute after:inset-x-0 after:top-full after:h-4 after:content-['']"

/** `linked`: which of the pages that can be empty have something to show, so the menu links to them (see getNavGroups). */
export function Navbar({ linked }: { linked: LinkedPages }) {
  const { isNavVisible, isScrolled, revealNav, isMobileMenuOpen, setIsMobileMenuOpen } = useScrollNavContext()
  const navGroups = React.useMemo(() => getNavGroups(linked), [linked])
  const [openMenu, setOpenMenu] = React.useState<NavGroup['id'] | null>(null)
  const menuWasOpenOnTouch = React.useRef(true)
  const navRef = React.useRef<HTMLElement>(null)
  const triggerRefs = React.useRef<Partial<Record<NavGroup['id'], HTMLAnchorElement | null>>>({})
  const menuTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const restoringFocus = React.useRef(false)
  const pathname = usePathname()
  const { t, language, localizeList } = useLanguage()
  const say = useKhmer(SITE_BOOK)
  const helperLine = useKhmerWords(SITE_BOOK)

  const categories = useLocalized(libraryCategoriesMeta, LIBRARY_CATEGORY_WORDS)

  // How the menus follow a mouse. A menu opens at once when none is open. Closing waits a moment after the pointer
  // leaves (it may be crossing a gap on its way to the panel). Switching from one open menu to the next waits until
  // the pointer slows down on the new title: a mouse heading for a link at the far end of the "Library" panel passes
  // over the title beside it, and must not swap the menu under itself. Keyboard focus and taps outside act at once.
  const openMenuRef = React.useRef<NavGroup['id'] | null>(null)
  React.useEffect(() => {
    openMenuRef.current = openMenu
  }, [openMenu])

  const clearTimer = React.useCallback(() => {
    if (menuTimer.current) clearTimeout(menuTimer.current)
    menuTimer.current = null
  }, [])
  const openGroup = React.useCallback(
    (id: NavGroup['id']) => {
      clearTimer()
      setOpenMenu(id)
    },
    [clearTimer]
  )
  // Where the pointer is, kept in a ref: no re-render for every mouse move.
  const pointer = React.useRef({ x: 0, y: 0 })
  const trackPointer = React.useCallback((event: React.MouseEvent) => {
    pointer.current = { x: event.clientX, y: event.clientY }
  }, [])
  const hoverGroup = React.useCallback(
    (id: NavGroup['id'], event: React.MouseEvent) => {
      clearTimer()
      const current = openMenuRef.current
      if (!current || current === id) {
        setOpenMenu(id)
        return
      }
      // Another menu is open: look every 100ms and swap only once the pointer has moved less than 7px since the last
      // look (the usual "hover intent" check). A tap on a touch screen does not move, so it swaps after 100ms.
      trackPointer(event)
      let last = pointer.current
      const look = () => {
        const now = pointer.current
        if (Math.hypot(now.x - last.x, now.y - last.y) < 7) {
          menuTimer.current = null
          setOpenMenu(id)
        } else {
          last = now
          menuTimer.current = setTimeout(look, 100)
        }
      }
      menuTimer.current = setTimeout(look, 100)
    },
    [clearTimer, trackPointer]
  )
  const closeGroupNow = React.useCallback(() => {
    clearTimer()
    setOpenMenu(null)
  }, [clearTimer])
  const closeGroupSoon = React.useCallback(() => {
    clearTimer()
    menuTimer.current = setTimeout(() => setOpenMenu(null), 200)
  }, [clearTimer])
  React.useEffect(() => clearTimer, [clearTimer])

  // Close every menu on navigation. Not when the page itself becomes ready: on a slow tablet a tap made just before that
  // has already opened a menu.
  const shownPath = React.useRef(pathname)
  React.useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    setOpenMenu(null)
    setIsMobileMenuOpen(false)
  }, [pathname, setIsMobileMenuOpen])

  // Escape closes menus; growing past the mobile breakpoint closes the drawer.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setIsMobileMenuOpen(false)
      }
    }
    // The same breakpoint as Tailwind's `lg` (64em), so the drawer closes exactly when the desktop header appears.
    const desktop = window.matchMedia('(min-width: 64em)')
    const onBreakpoint = () => {
      if (desktop.matches) setIsMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [setIsMobileMenuOpen])

  // A tap or click anywhere outside the menu bar closes an open panel. A touch screen has no pointer that "leaves", and
  // iOS does not send mouse events for a tap on an empty part of the page, so this is the one way to dismiss it.
  React.useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) closeGroupNow()
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [openMenu, closeGroupNow])

  // Lock page scroll while the mobile drawer is open.
  React.useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  // Say whether the header is on screen: bars that stick under it (`--sticky-top`, globals.css) slide up with it, so no
  // strip of page shows between the top edge and the bar while the header is tucked away on phones and tablets.
  React.useEffect(() => {
    const root = document.documentElement
    if (!isNavVisible && !isMobileMenuOpen) root.dataset.header = 'hidden'
    else delete root.dataset.header
    return () => {
      delete root.dataset.header
    }
  }, [isNavVisible, isMobileMenuOpen])

  // While the drawer is open, the page behind it cannot be reached with the keyboard or a screen reader (Tab used to
  // walk into the covered page). Everything on the page except the header, which holds the drawer, goes inert.
  React.useEffect(() => {
    if (!isMobileMenuOpen) return
    const behind = Array.from(document.body.children).filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement &&
        element.tagName !== 'HEADER' &&
        // Scripts and styles, and widgets the framework or the host adds (custom elements), are left alone.
        !/^(SCRIPT|STYLE|LINK|TEMPLATE|NOSCRIPT)$/.test(element.tagName) &&
        !element.tagName.includes('-') &&
        !element.hasAttribute('inert')
    )
    behind.forEach((element) => element.setAttribute('inert', ''))
    return () => behind.forEach((element) => element.removeAttribute('inert'))
  }, [isMobileMenuOpen])

  // Opening the drawer moves focus to its first link; closing it returns focus to the menu button.
  const drawerRef = React.useRef<HTMLDivElement>(null)
  useDialogFocus(isMobileMenuOpen, drawerRef, { trap: false })

  // Arrow keys in the desktop menus: left and right between the titles, down into the open panel, and to the nearest link
  // inside it. The children of the menu bar are the titles in the order of navGroups.
  const onMenuKeys = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!event.key.startsWith('Arrow') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const from = document.activeElement as HTMLElement
    const boxes = [...event.currentTarget.children] as HTMLElement[]
    const index = boxes.findIndex((box) => box.contains(from))
    if (index < 0) return
    const titles = boxes.map((box) => (box.matches('a') ? box : box.querySelector<HTMLElement>('a')))
    const linksIn = (box: HTMLElement) => [...box.querySelectorAll<HTMLElement>('a')].filter((link) => link !== titles[index])
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    const nextTitle = step ? titles[(index + step + titles.length) % titles.length] : null

    let target: HTMLElement | null | undefined
    if (from === titles[index]) {
      const group = navGroups[index]
      if (step) target = nextTitle
      else if (event.key === 'ArrowDown' && group.kind !== 'link') {
        event.preventDefault()
        openGroup(group.id)
        requestAnimationFrame(() => linksIn(boxes[index])[0]?.focus())
        return
      }
    } else {
      target = neighbour(linksIn(boxes[index]), from, event.key) ?? (event.key === 'ArrowUp' ? titles[index] : nextTitle)
      // At the last link the page must not start to scroll under the open menu.
      event.preventDefault()
    }
    if (!target) return
    event.preventDefault()
    target.focus()
  }

  const closeMobile = () => setIsMobileMenuOpen(false)

  const renderCategoryGrid = (variant: 'desktop' | 'mobile') =>
    categories.map((cat) => {
      const Icon = categoryIcons[cat.iconName] || BookOpen

      if (variant === 'desktop') {
        return (
          <Link
            key={cat.id}
            href={`/library/${cat.id}`}
            prefetch={false}
            onClick={() => setOpenMenu(null)}
            className="group/item flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 p-2.5 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            <div className="mb-1 flex items-center gap-2">
              <div className="shrink-0 rounded-lg bg-zinc-100 p-1.5 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <span className="type-hangul min-w-0 break-words text-zinc-500">{cat.koreanTitle.split('(')[0]}</span>
            </div>
            <h5 className="min-w-0 break-words text-[11px] font-bold uppercase leading-tight text-zinc-900 dark:text-white transition-colors group-hover/item:text-brand-red">
              {cat.title}
            </h5>
          </Link>
        )
      }

      return (
        <Link
          key={cat.id}
          href={`/library/${cat.id}`}
          prefetch={false}
          onClick={closeMobile}
          className="flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-200 bg-white p-2.5 last:odd:col-span-full dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="shrink-0 rounded-md bg-zinc-100 p-1 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <span className="min-w-0 text-[11px] font-bold uppercase leading-snug text-zinc-900 dark:text-white">{cat.title}</span>
        </Link>
      )
    })

  return (
    <header
      // Keyboard focus (or a screen reader's cursor) reaching a header control brings the header back if it is tucked away.
      onFocus={revealNav}
      className={cn(
        'fixed inset-x-0 top-0 z-50 pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)] pt-[env(safe-area-inset-top,0px)] border-b transition-[background-color,border-color,transform] duration-300 ease-out-expo',
        isScrolled
          ? 'border-zinc-200/70 dark:border-white/[0.06] bg-white/80 dark:bg-black/75 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent bg-gradient-to-b from-white/70 to-transparent dark:from-black/40 dark:via-black/10',
        !isNavVisible && !isMobileMenuOpen ? '-translate-y-full lg:translate-y-0' : 'translate-y-0'
      )}
    >
      {/* Side padding steps down on the very narrowest screens (a Galaxy Fold's cover display is 280px wide). */}
      <div className="container relative mx-auto max-w-7xl px-3 min-[21.25em]:px-4 sm:px-6 lg:px-8">
        {/* 64px bar at every breakpoint, 48px on a phone held sideways (globals.css). */}
        <div className="flex h-[var(--header-h)] items-center justify-between">
          {/* Logo: the link is 44px tall for a finger, the picture inside stays the same size. */}
          <Link
            href="/"
            className="group flex min-h-[44px] shrink-0 items-center gap-2 transition-transform duration-300 hover:scale-[1.02] sm:gap-3"
            aria-label={say('Infinity Taekwondo Home')}
          >
            <InfinityLogo
              variant="full"
              className="h-7 w-auto transition-opacity duration-300 group-hover:opacity-90 min-[21.25em]:h-8 sm:h-9"
            />
          </Link>

          {/* Desktop navigation */}
          {/* Tighter titles from 1024px: Khmer titles are long and used to touch the logo and the language button. */}
          <nav ref={navRef} aria-label={say('Primary')} onKeyDown={onMenuKeys} className="hidden items-center gap-4 lg:flex min-[68.75em]:gap-6 xl:gap-8">
            {navGroups.map((group) => {
              const isOpen = openMenu === group.id
              const active = isGroupActive(pathname, group)
              const isMega = group.kind === 'mega'

              // A title with no panel (Prices): an ordinary link.
              if (group.kind === 'link') {
                return (
                  <Link
                    key={group.id}
                    href={group.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(triggerClass, active ? 'font-black text-brand-red' : 'text-zinc-700 dark:text-zinc-300')}
                  >
                    <span>{group.label(t)}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        '-bottom-0.5 absolute inset-x-0 h-0.5 rounded-full bg-brand-red transition-opacity duration-300',
                        active ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                  </Link>
                )
              }

              return (
                <div
                  key={group.id}
                  // The mega menu is positioned against the header container (not its trigger),
                  // so its wrapper must not establish a containing block.
                  className={isMega ? 'static' : 'relative'}
                  onMouseEnter={(event) => hoverGroup(group.id, event)}
                  onMouseMove={trackPointer}
                  onMouseLeave={closeGroupSoon}
                  onFocus={() => {
                    if (!restoringFocus.current) openGroup(group.id)
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) closeGroupNow()
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== 'Escape' || openMenu !== group.id) return
                    closeGroupNow()
                    const title = triggerRefs.current[group.id]
                    if (title && document.activeElement !== title) {
                      // Focus was inside the panel, which is about to go: hand it back to the title (without reopening).
                      restoringFocus.current = true
                      title.focus()
                      restoringFocus.current = false
                    }
                  }}
                >
                  <Link
                    ref={(element) => {
                      triggerRefs.current[group.id] = element
                    }}
                    href={group.href}
                    prefetch={prefetchFor(group.href)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    // Touch screens wide enough for this header (iPads, large tablets) have no hover. A tap fires
                    // an emulated hover (which opens the menu) and then the click: the first tap must only open
                    // the menu, and a second tap on the title follows the link. Mouse and keyboard are unaffected.
                    onPointerDown={(event) => {
                      if (event.pointerType === 'touch') menuWasOpenOnTouch.current = openMenu === group.id
                    }}
                    onClick={(event) => {
                      if (!menuWasOpenOnTouch.current) {
                        event.preventDefault()
                        // Open it here too: Safari on an iPad sends no emulated hover when its last "mouse" position was
                        // already this title (after a tap on an empty part of the page), and the tap did nothing at all.
                        openGroup(group.id)
                      }
                      menuWasOpenOnTouch.current = true
                    }}
                    className={cn(
                      triggerClass,
                      active ? 'font-black text-brand-red' : 'text-zinc-700 dark:text-zinc-300'
                    )}
                  >
                    <span>{group.label(t)}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'h-3.5 w-3.5 opacity-60 transition-transform duration-300',
                        isOpen && 'rotate-180 text-brand-red opacity-100'
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        '-bottom-0.5 absolute inset-x-0 h-0.5 rounded-full bg-brand-red transition-opacity duration-300',
                        active ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                  </Link>

                  {isOpen && isMega && (
                    // Centered with auto margins (not a translate): the fade-in-up animation owns `transform`.
                    <div className="pointer-events-auto absolute inset-x-0 top-full z-50 mx-auto w-[min(680px,calc(100vw-2rem))] animate-fade-in-up pt-2">
                      <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-2xl backdrop-blur-2xl">
                        <div className="mb-3 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                          <div>
                            <span className="block text-[11px] font-bold uppercase tracking-widest text-brand-red">
                              {say('Techniques, step by step')}
                            </span>
                            <h4 className="text-sm font-black uppercase text-zinc-900 dark:text-white">{say('Technique library')}</h4>
                          </div>
                          <Link
                            href="/library"
                            prefetch={false}
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand-red hover:underline"
                          >
                            {language === 'km' ? `មើលទាំង ${khmerDigits(categories.length)} ផ្នែក` : `View all ${categories.length} disciplines`} <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-3 gap-2">{renderCategoryGrid('desktop')}</div>
                      </div>
                    </div>
                  )}

                  {isOpen && !isMega && (
                    <div
                      className={cn(
                        'pointer-events-auto absolute top-full z-50 w-80 animate-fade-in-up pt-2',
                        // Keep right-most menu on-screen at narrow desktop widths.
                        group.id === 'about' ? 'right-0' : 'left-0'
                      )}
                    >
                      <ul className="space-y-1 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 shadow-2xl backdrop-blur-2xl">
                        {group.items.map((item) => {
                          const Icon = item.icon
                          return (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                prefetch={prefetchFor(item.href)}
                                onClick={() => setOpenMenu(null)}
                                className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
                              >
                                <span className="shrink-0 rounded-lg bg-brand-red/10 p-2 text-brand-red transition-transform group-hover:scale-105">
                                  <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span>
                                  <span className="block text-xs font-bold uppercase text-zinc-900 dark:text-white transition-colors group-hover:text-brand-red">
                                    {item.label(t)}
                                  </span>
                                  <span className="block text-[13px] leading-snug text-zinc-500">{helperLine(item.description)}</span>
                                </span>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
            <LanguageSwitcher variant="header" />
            <ThemeToggle />
            <Link
              href={FREE_TRIAL_HREF}
              className="group flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand-red px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-brand-700 touch-press coarse:min-h-[44px]"
            >
              {t.nav.bookTrial}
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile / tablet actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            <LanguageSwitcher variant="header" />
            <ThemeToggle />
            <Link
              href={FREE_TRIAL_HREF}
              className="hidden min-h-[44px] items-center gap-1.5 rounded-xl bg-brand-red px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-300 hover:bg-brand-700 sm:inline-flex touch-press"
            >
              <span>{t.nav.bookTrial}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-2.5 text-zinc-900 dark:text-white transition-colors touch-press"
              aria-label={isMobileMenuOpen ? say('Close menu') : say('Open menu')}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                // Drawn as lines, not as filled boxes: Windows high-contrast mode repaints every background, which
                // used to leave this button empty. Strokes keep the text colour there.
                <svg
                  width="16"
                  height="14"
                  viewBox="0 0 16 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 1H15M1 7H15M5 13H15" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      {isMobileMenuOpen && (
        <div
          ref={drawerRef}
          id="mobile-menu"
          tabIndex={-1}
          className="fixed inset-x-0 top-[calc(var(--header-h)+env(safe-area-inset-top,0px))] z-50 h-[calc(100dvh-var(--header-h)-env(safe-area-inset-top,0px))] animate-fade-in overflow-y-auto border-t border-zinc-200 dark:border-zinc-900 bg-white dark:bg-black pb-28 pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)] touch-scroll lg:hidden"
        >
          <nav aria-label={say('Mobile')} className="container mx-auto space-y-6 px-4 py-6">
            <div className="divide-y divide-zinc-100 dark:divide-zinc-900">
              {/* Titles with no panel come first, as rows of their own. */}
              {navGroups.filter((group) => group.kind === 'link').map((group) => (
                <div key={group.id} className="pb-2">
                  <Link
                    href={group.href}
                    onClick={closeMobile}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-xl p-3 text-xs font-bold uppercase text-zinc-800 transition-colors hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900 sm:text-sm"
                  >
                    <CreditCard className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    {group.label(t)}
                  </Link>
                </div>
              ))}
              {navGroups.filter((group) => group.kind === 'dropdown').map((group) => (
                <div key={group.id} className="space-y-1 py-2">
                  <span className="block px-3 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    {group.label(t)}
                  </span>
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={prefetchFor(item.href)}
                        onClick={closeMobile}
                        className="flex min-h-[44px] items-center gap-2.5 rounded-xl p-3 text-xs font-bold uppercase text-zinc-800 dark:text-zinc-200 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900 sm:text-sm"
                      >
                        <Icon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                        {item.label(t)}
                      </Link>
                    )
                  })}
                </div>
              ))}
            </div>

            {/* Curriculum library */}
            <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-red">
                  {t.nav.library} ({categories.length})
                </span>
                <Link
                  href="/library"
                  prefetch={false}
                  onClick={closeMobile}
                  className="-mr-2 inline-flex min-h-[44px] items-center px-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500 hover:text-brand-red"
                >
                  {say('View all')} →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-2 min-[22em]:grid-cols-2">{renderCategoryGrid('mobile')}</div>
            </div>

            <Link
              href={FREE_TRIAL_HREF}
              onClick={closeMobile}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red p-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-700 touch-press"
            >
              {t.nav.bookTrial} <ArrowRight className="h-4 w-4" />
            </Link>

            {/* For those who already train here: the way to their own app was only on the prices page. */}
            <a
              href={ACADEMY_APPS.studentPortal}
              className="flex min-h-[44px] items-center justify-center text-sm font-semibold text-zinc-600 underline decoration-zinc-300 underline-offset-4 hover:text-brand-red dark:text-zinc-400 dark:decoration-zinc-700"
            >
              {t.pricing.portalSignIn}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
