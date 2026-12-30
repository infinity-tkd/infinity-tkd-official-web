import { BadgeCheck } from 'lucide-react'
import { formatDay } from '@/components/seo/localized'
import { KhmerOrEnglish } from '@/components/ui/KhmerText'
import { formatPostDate } from '@/lib/blog'

/**
 * Says that our coach has read the article, and when. The day comes from the article itself (the field "Checked by Coach
 * Chon Sovan on" in the editor). An article without it shows nothing: the line is a statement about a real person.
 */
export function CheckedByCoach({ date }: { date?: string }) {
  if (!date) return null
  return (
    <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
      <BadgeCheck className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
      <span>
        <KhmerOrEnglish en="Checked by Coach Chon Sovan" km="ពិនិត្យដោយគ្រូបង្វឹក Chon Sovan" />,{' '}
        <time dateTime={date}>
          <KhmerOrEnglish en={formatPostDate(date)} km={formatDay(date, 'km')} />
        </time>
      </span>
    </p>
  )
}
