'use client'

import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FoldOnPhoneProps {
  /** The line that stays on a phone. The part's own heading is only shown from `md` on, so nothing is said twice. */
  title: React.ReactNode
  icon?: React.ElementType
  children: React.ReactNode
  className?: string
  /** On the box around the content, for example its padding on a phone. */
  contentClassName?: string
}

/**
 * Details that would make a page very long on a phone: folded behind their title there, always open from `md` on. The
 * content is in the page either way, and without JavaScript it is simply open.
 */
export function FoldOnPhone({ title, icon: Icon, children, className, contentClassName }: FoldOnPhoneProps) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  return (
    <div className={cn('flex flex-1 flex-col', className)}>
      <h3 className="md:hidden">
        <button
          type="button"
          onClick={() => setOpen((now) => !now)}
          aria-expanded={open}
          aria-controls={id}
          className="flex min-h-[56px] w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-bold text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red dark:text-white"
        >
          {Icon && <Icon className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />}
          <span className="min-w-0 flex-1">{title}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn('h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ease-out-expo motion-reduce:transition-none', open && 'rotate-180')}
          />
        </button>
      </h3>
      {/* Opens smoothly: the row grows from 0fr to 1fr. While folded, nothing in it can be reached with the keyboard. */}
      <div
        className={cn(
          'grid flex-1 transition-[grid-template-rows] duration-300 ease-out-expo motion-reduce:transition-none md:grid-rows-[1fr] [@media(scripting:none)]:!grid-rows-[1fr]',
          open ? 'max-md:grid-rows-[1fr]' : 'max-md:grid-rows-[0fr]'
        )}
      >
        <div
          id={id}
          className={cn(
            'min-w-0 transition-[visibility] duration-300 motion-reduce:transition-none max-md:overflow-hidden [@media(scripting:none)]:!visible',
            !open && 'max-md:invisible'
          )}
        >
          <div className={cn('flex h-full flex-col', contentClassName)}>{children}</div>
        </div>
      </div>
    </div>
  )
}
