'use client'

import type * as React from 'react'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { isKhmerAddress } from '@/lib/khmerAddress'

/**
 * The page's <html> element. Its `lang` says what language the page is in: the one the visitor chose, and Khmer on a
 * Khmer address (/km/...), already in the HTML that search engines and screen readers get before any script runs.
 */
export function HtmlDocument({ className, children }: { className: string; children: React.ReactNode }) {
  const { language } = useLanguage()
  const pathname = usePathname()
  return (
    <html lang={language === 'en' && isKhmerAddress(pathname) ? 'km' : language} suppressHydrationWarning className={className}>
      {children}
    </html>
  )
}
