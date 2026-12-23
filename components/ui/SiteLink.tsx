'use client'

import * as React from 'react'
import NextLink from 'next/link'
import { prefetchFor } from '@/config/navigation'
import { useReadingLanguage } from '@/context/LanguageContext'
import { khmerHref } from '@/lib/khmerAddress'

/**
 * The link to use for pages of this site. For a Khmer reader it leads to the page's Khmer address when it has one
 * (lib/khmerAddress.ts), so they stay in Khmer and a search engine reading /km finds the other Khmer pages. Every other
 * link is an ordinary next/link. A link that chooses a language itself (LanguageVersionLink) uses next/link directly.
 *
 * Next.js fetches a page as soon as a link to it scrolls into view. Library pages are too big for that: reading the
 * Library's front page to the end fetched 141 of them, 975 KB of a phone's data. Those wait until someone points at the
 * link, touches it or reaches it with the keyboard, which is still a moment before the page is asked for.
 */
export default function SiteLink({ href, prefetch, onPointerEnter, onFocus, ...props }: React.ComponentProps<typeof NextLink>) {
  const language = useReadingLanguage()
  const [meant, setMeant] = React.useState(false)
  const waits = typeof href === 'string' && prefetchFor(href) === false

  return (
    <NextLink
      href={language === 'km' && typeof href === 'string' ? khmerHref(href) : href}
      prefetch={waits ? (meant ? null : false) : prefetch}
      onPointerEnter={(event) => {
        if (waits) setMeant(true)
        onPointerEnter?.(event)
      }}
      onFocus={(event) => {
        if (waits) setMeant(true)
        onFocus?.(event)
      }}
      {...props}
    />
  )
}
