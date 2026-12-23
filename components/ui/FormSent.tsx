'use client'

import * as React from 'react'

interface FormSentProps {
  /** The level that fits the headings around the form. */
  heading: 'h3' | 'h4'
  title: string
  children: React.ReactNode
}

/**
 * Takes the place of a form once it has been sent, and stays: it used to give way to an empty form after a few seconds,
 * and someone who had looked away could not tell whether their message had gone. It takes the keyboard's place too (the
 * button that had it is gone), so a screen reader reads it out.
 */
export function FormSent({ heading: Heading, title, children }: FormSentProps) {
  const box = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => box.current?.focus(), [])

  return (
    <div
      ref={box}
      role="status"
      tabIndex={-1}
      className="p-8 bg-brand-red/10 border border-brand-red/30 rounded-xl text-center space-y-3 focus:outline-none"
    >
      <Heading className="text-xl font-bold uppercase tracking-tight text-brand-red">{title}</Heading>
      <p className="text-sm text-zinc-600 dark:text-zinc-300 font-light">{children}</p>
    </div>
  )
}
