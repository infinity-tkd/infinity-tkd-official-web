'use client'

import * as React from 'react'
import { ErrorScreenLater } from '@/components/ErrorScreenLater'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    // Log error to monitoring console
    console.error('Infinity Taekwondo page error:', error)
  }, [error])

  return <ErrorScreenLater code="500" reset={reset} />
}
