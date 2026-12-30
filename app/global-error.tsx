'use client'

import * as React from 'react'
import { LanguageProvider } from '@/context/LanguageContext'
import { ThemeProvider } from '@/components/ThemeProvider'
import { ErrorScreenLater } from '@/components/ErrorScreenLater'
import './globals.css'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error('Infinity Taekwondo site error:', error)
  }, [error])

  return (
    <html lang="en">
      <body className="bg-black text-white antialiased font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider>
            <ErrorScreenLater code="500" reset={reset} />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
