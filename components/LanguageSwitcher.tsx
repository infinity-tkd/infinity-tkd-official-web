'use client'

import * as React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { type Language } from '@/data/translations'
import { hasKhmerPage, isKhmerAddress, khmerPath, withoutKhmerPrefix } from '@/lib/khmerAddress'
import { carryForms } from '@/lib/useCarriedForm'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  variant?: 'header' | 'footer' | 'mobile'
  className?: string
}

/**
 * A page with a Khmer address (lib/khmerAddress.ts) has one address per language, so choosing a language there also
 * goes to that language's address. Every other page has a single address and changes language where it is (null).
 */
function addressFor(language: Language, pathname: string): string | null {
  if (isKhmerAddress(pathname)) return language === 'km' ? null : withoutKhmerPrefix(pathname)
  if (language !== 'km') return null
  if (hasKhmerPage(pathname)) return khmerPath(pathname)
  // Only an article with a published Khmer version names it in its <head>. The <head> changes a moment after the page
  // does, so a line left over from the page before does not count.
  const khmer = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="km"]')
  return khmer && new URL(khmer.href).pathname === khmerPath(pathname) ? khmerPath(pathname) : null
}

export function LanguageSwitcher({ variant = 'header', className }: LanguageSwitcherProps) {
  const { language, setLanguage, currentLanguageOption, availableLanguages } = useLanguage()
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  // Close the dropdown on an outside click or tap, or on Escape (focus goes back to the button). `pointerdown`, not
  // `mousedown`: a tap on an empty part of the page sends no mouse events on iOS, so the list would stay open. Escape does
  // not ask where the focus is: in Safari a click on the button leaves it on the page.
  React.useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const choose = (code: Language) => {
    const address = addressFor(code, pathname)
    setLanguage(code)
    if (!address) return
    // The same page in the other language: what a link asked for (?subject=...) and what is typed in a form go along.
    carryForms()
    router.push(`${address}${window.location.search}${window.location.hash}`)
  }

  if (variant === 'mobile') {
    return (
      <div className={cn('w-full grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800', className)}>
        {availableLanguages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            lang={lang.code}
            aria-pressed={language === lang.code}
            onClick={() => choose(lang.code)}
            className={cn(
              'min-h-[44px] py-2 px-3 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer touch-press',
              language === lang.code
                ? 'bg-white dark:bg-zinc-800 text-brand-red shadow-sm'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            )}
          >
            <span aria-hidden="true">{lang.flag}</span>
            <span className="truncate">{lang.nativeName}</span>
          </button>
        ))}
      </div>
    )
  }

  if (variant === 'footer') {
    return (
      <div className={cn('inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm', className)}>
        <div className="pl-2.5 text-zinc-400">
          <Globe className="w-3.5 h-3.5" />
        </div>
        {availableLanguages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            lang={lang.code}
            aria-pressed={language === lang.code}
            onClick={() => choose(lang.code)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1 cursor-pointer touch-press',
              language === lang.code
                ? 'bg-brand-red text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-brand-red'
            )}
          >
            <span aria-hidden="true">{lang.flag}</span>
            <span>{lang.nativeName}</span>
          </button>
        ))}
      </div>
    )
  }

  // Header Dropdown Variant (Default)
  return (
    <div className={cn('relative inline-block text-left', className)} ref={dropdownRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        // Down opens the list on the language in use; from there the arrow keys go on (hooks/useArrowKeys.ts).
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown') return
          event.preventDefault()
          setIsOpen(true)
          requestAnimationFrame(() => dropdownRef.current?.querySelector<HTMLElement>('button[aria-pressed="true"]')?.focus())
        }}
        className="flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/80 hover:border-zinc-400 hover:bg-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 transition-colors duration-300 text-xs font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer touch-press"
        aria-expanded={isOpen}
        // The name starts with the visible language name (WCAG 2.5.3), then says what the button does.
        aria-label={`${currentLanguageOption.nativeName} - Select language / ជ្រើសរើសភាសា / 选择语言 / 언어 선택`}
      >
        {/* The globe is only decoration: it makes way on the narrowest phones and in the tight desktop header (1024-1279px). */}
        <Globe className="w-3.5 h-3.5 text-zinc-500 shrink-0 max-[21.25em]:hidden lg:max-xl:hidden" aria-hidden="true" />
        <span className="mr-0.5" aria-hidden="true">{currentLanguageOption.flag}</span>
        <span className="hidden sm:inline-block font-semibold">{currentLanguageOption.nativeName}</span>
        <ChevronDown
          className={cn('w-3 h-3 text-zinc-400 transition-transform duration-300 shrink-0', isOpen && '-rotate-180')}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-1.5 z-50 animate-fade-in">
          {availableLanguages.map((lang) => {
            const isSelected = language === lang.code
            return (
              <button
                key={lang.code}
                type="button"
                lang={lang.code}
                aria-pressed={isSelected}
                onClick={() => {
                  choose(lang.code)
                  setIsOpen(false)
                }}
                className={cn(
                  'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left',
                  isSelected
                    ? 'bg-brand-red/10 text-brand-red dark:bg-brand-red/20'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base" aria-hidden="true">{lang.flag}</span>
                  <div>
                    <span className="block font-bold">{lang.nativeName}</span>
                    <span className="text-[11px] text-zinc-400 font-normal">{lang.label}</span>
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-brand-red" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
