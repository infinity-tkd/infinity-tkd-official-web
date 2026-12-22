'use client'

import type * as React from 'react'
import { useLanguage } from '@/context/LanguageContext'

/**
 * The page's <html> element. Its `lang` says what language the page is in: the one the visitor chose, and Khmer on a
 * Khmer address (/km/...), already in the HTML that search engines and screen readers get before any script runs.
 */
export function HtmlDocument({ className, children }: { className: string; children: React.ReactNode }) {
  const { language } = useLanguage()
  return (
    <html lang={language} suppressHydrationWarning className={className}>
      {children}
    </html>
  )
}
