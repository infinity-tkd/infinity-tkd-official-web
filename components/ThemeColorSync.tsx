'use client'

import * as React from 'react'
import { useTheme } from 'next-themes'
import { THEME_COLOR } from '@/lib/themeColor'

/**
 * Keeps the browser's own toolbar (the address bar in Android Chrome, the status area in Safari) in step with the page.
 * The two `theme-color` tags in the HTML follow the phone's light/dark setting, so a visitor who picks the other theme
 * with the page's own button got a white bar above a black page, or the reverse. Both tags are given the colour of the
 * theme in use.
 */
export function ThemeColorSync() {
  const { resolvedTheme } = useTheme()

  React.useEffect(() => {
    if (resolvedTheme !== 'light' && resolvedTheme !== 'dark') return
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
      .forEach((tag) => tag.setAttribute('content', THEME_COLOR[resolvedTheme]))
  }, [resolvedTheme])

  return null
}
