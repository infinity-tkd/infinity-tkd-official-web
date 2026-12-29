import type { ReactNode } from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import { buttonStyles } from '@/components/ui/Button'

/** One quiet line in the middle of an article for a reader who would like to try. The big invitation stays at the end. */
export function ArticleInvitation({ text, label }: { text: ReactNode; label: ReactNode }) {
  return (
    <aside className="my-10 flex flex-col items-start gap-4 border-y border-zinc-200 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
      <p className="text-base font-semibold leading-relaxed text-zinc-900 dark:text-white">{text}</p>
      <Link href="/free-class" className={buttonStyles({ variant: 'outline', size: 'md', className: 'shrink-0' })}>
        {label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </aside>
  )
}
