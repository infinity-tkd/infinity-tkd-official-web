'use client'

import * as React from 'react'
import { counterAddress, countedVisit, type CountedVisit } from '@/lib/countedVisit'
import { rememberVisitSource } from '@/lib/visitSource'

type VisitQueue = (...args: unknown[]) => void
type WindowWithCounter = Window & { va?: VisitQueue; vaq?: unknown[][] }

/**
 * Counts visits with Vercel Web Analytics, which runs on the website's own address, sets no cookies and does not know
 * who a visitor is (app/privacy says so to visitors). `counting` is true only on the live website: the counter's file
 * does not exist anywhere else.
 *
 * It must be switched on in Vercel (docs/measuring-results.md). Until then the file is missing and nothing is counted;
 * the website itself does not notice.
 */
export function VisitCounter({ counting }: { counting: boolean }) {
  React.useEffect(() => {
    rememberVisitSource()
    if (!counting) return

    const page = window as WindowWithCounter
    // Vercel's own start-up lines: calls made before its file has loaded wait in a list.
    page.va ??= (...args) => {
      ;(page.vaq ??= []).push(args)
    }
    page.va('beforeSend', (visit: CountedVisit) => countedVisit(visit))

    const script = document.createElement('script')
    // Written out in full, because the build replaces it with the value.
    const { src, endpoints } = counterAddress(process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG)
    script.src = src
    Object.assign(script.dataset, endpoints)
    script.defer = true
    document.head.appendChild(script)
  }, [counting])

  return null
}
