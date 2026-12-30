import type { ReactNode } from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import { buttonStyles } from './Button'
import { cn } from '@/lib/utils'

interface CtaBannerProps {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  href: string
  label: ReactNode
  /** Optional second, quieter action (outline button). */
  secondary?: { href: string; label: ReactNode }
  /** On a phone: less air and no second line, for a page that has said it all above. */
  lowOnPhone?: boolean
  /** h2 on a page that has no other heading between its title and this band. */
  headingLevel?: 'h2' | 'h3'
}

/**
 * Dark call-to-action band used at the end of content pages. It is dark in both themes, so it
 * carries the `dark` class: its text uses the dark-surface colours (see globals.css).
 */
export function CtaBanner({ eyebrow, title, description, href, label, secondary, lowOnPhone = false, headingLevel: Heading = 'h3' }: CtaBannerProps) {
  return (
    <div className={cn('dark relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-white sm:p-12', lowOnPhone && 'max-sm:p-5')}>
      {/* With two actions the row needs more room, so it stacks until the large breakpoint. */}
      <div
        className={cn(
          'relative flex flex-col items-start justify-between gap-6',
          lowOnPhone && 'max-sm:gap-4',
          secondary ? 'lg:flex-row lg:items-center' : 'sm:flex-row sm:items-center'
        )}
      >
        <div className="max-w-xl space-y-2">
          {eyebrow && <span className="block text-xs font-bold uppercase tracking-widest text-brand-red">{eyebrow}</span>}
          <Heading className="text-2xl sm:text-3xl font-black uppercase tracking-tight">{title}</Heading>
          {description && <p className={cn('text-sm font-light leading-relaxed text-zinc-400 sm:text-base', lowOnPhone && 'max-sm:hidden')}>{description}</p>}
        </div>
        <div className={cn('flex w-full flex-col gap-3 sm:w-auto sm:flex-row', secondary ? 'lg:shrink-0' : 'sm:shrink-0')}>
          <Link href={href} className={buttonStyles({ variant: 'primary', size: 'lg', className: 'w-full whitespace-nowrap sm:w-auto' })}>
            {label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className={buttonStyles({ variant: 'outline', size: 'lg', className: 'w-full whitespace-nowrap sm:w-auto' })}
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
