'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'
import { buttonStyles } from '@/components/ui/Button'
import { SITE_BOOK } from '@/data/khmer/books'
import { useKhmer } from '@/lib/useKhmer'

/**
 * The error page, downloaded only when there is an error. Every page of the site carries its error and "not found" pages
 * with it, so whatever they import is downloaded by everybody: this small part is all that is.
 *
 * On a wrong address the server writes the whole error page into the HTML, as before.
 */
const ErrorScreen = dynamic(() => import('@/components/ErrorScreen').then((file) => file.ErrorScreen), { loading: () => <div className="min-h-[85vh]" /> })

interface ErrorScreenLaterProps {
  code: '404' | '500'
  reset?: () => void
}

export function ErrorScreenLater(props: ErrorScreenLaterProps) {
  return (
    <WithoutConnection plain={<PlainError />}>
      <ErrorScreen {...props} />
    </WithoutConnection>
  )
}

/** When the connection is what failed, the error page cannot be fetched either. These words are already here. */
function PlainError() {
  const say = useKhmer(SITE_BOOK)
  return (
    <div className="flex min-h-[85vh] flex-col items-center justify-center gap-6 bg-white px-4 text-center text-zinc-900 dark:bg-black dark:text-white">
      <h1 className="text-2xl font-black uppercase tracking-tight sm:text-4xl">{say('The page could not load')}</h1>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className={buttonStyles({ size: 'lg' })}
      >
        {say('Try Again')}
      </button>
    </div>
  )
}

class WithoutConnection extends React.Component<{ plain: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.plain : this.props.children
  }
}
