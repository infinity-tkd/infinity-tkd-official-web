'use client'

import Link from 'next/link'
import { Languages } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

/**
 * The link between the two addresses of one article or policy ("read this in Khmer", "read this in English"). Following it is
 * choosing that language, so the menus follow.
 */
export function LanguageVersionLink({ href, lang, label, className }: { href: string; lang: 'en' | 'km'; label: string; className?: string }) {
  const { setLanguage } = useLanguage()
  return (
    <p className={className}>
      <Link
        href={href}
        hrefLang={lang}
        lang={lang}
        onClick={(event) => {
          // Opening it in a new tab or window leaves this page as it is.
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey) setLanguage(lang)
        }}
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[color:var(--color-brand-text)] underline decoration-brand-red/30 underline-offset-4 hover:decoration-brand-red"
      >
        <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
        {label}
      </Link>
    </p>
  )
}
