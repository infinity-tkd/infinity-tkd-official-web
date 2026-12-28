'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { PageHelpers } from '@/components/PageHelpers'
import { isEditorPath } from '@/lib/editorPath'

/**
 * The menus, footer and banners around every public page. The content editor at /keystatic brings its own
 * navigation and needs the whole window, so it gets none of this. Public pages render exactly as before.
 */
export function SiteChrome({ before, after, children }: { before: ReactNode; after: ReactNode; children: ReactNode }) {
  const pathname = usePathname()
  if (isEditorPath(pathname)) return <>{children}</>

  return (
    <>
      {before}
      <main id="main-content" className="flex-grow min-h-screen">
        {children}
      </main>
      {after}
      <PageHelpers />
    </>
  )
}
