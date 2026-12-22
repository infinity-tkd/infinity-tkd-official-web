'use client'

import type { ComponentProps } from 'react'
import NextLink from 'next/link'
import { useReadingLanguage } from '@/context/LanguageContext'
import { khmerHref } from '@/lib/khmerAddress'

/**
 * The link to use for pages of this site. For a Khmer reader it leads to the page's Khmer address when it has one
 * (lib/khmerAddress.ts), so they stay in Khmer and a search engine reading /km finds the other Khmer pages. Every other
 * link is an ordinary next/link. A link that chooses a language itself (LanguageVersionLink) uses next/link directly.
 */
export default function SiteLink({ href, ...props }: ComponentProps<typeof NextLink>) {
  const language = useReadingLanguage()
  return <NextLink href={language === 'km' && typeof href === 'string' ? khmerHref(href) : href} {...props} />
}
