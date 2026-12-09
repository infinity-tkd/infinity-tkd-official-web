import { SafeImage } from '@/components/SafeImage'
import { initialsOf } from '@/lib/initials'
import { cn } from '@/lib/utils'

interface AvatarProps {
  src?: string
  name: string
  /** The picture's text for screen readers; the name by default. Pass "" when the name is written right beside it. */
  alt?: string
  sizes?: string
  className?: string
}

/**
 * A person's picture. With no photo it shows their initials on a quiet panel. It never swaps in a stock photo, so a
 * name is never shown beside someone else's face. Give it the size and shape in `className` (for example
 * "h-10 w-10 rounded-xl text-xs"); the initials are hidden from screen readers because the name is written beside them.
 */
export function Avatar({ src, name, alt = name, sizes, className }: AvatarProps) {
  if (src?.trim()) {
    return <SafeImage src={src} alt={alt} sizes={sizes} className={cn('object-cover', className)} />
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center bg-zinc-200 font-black uppercase tracking-tight text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300',
        className
      )}
    >
      {initialsOf(name)}
    </span>
  )
}
