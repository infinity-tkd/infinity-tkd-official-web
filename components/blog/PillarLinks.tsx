import Link from '@/components/ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import type { Pillar } from '@/data/searchQuestions'
import { prefetchFor } from '@/config/navigation'
import { BLOG_KM } from '@/data/khmer/blog'
import { khmerText, khmerWords } from '@/lib/khmerText'

const say = khmerText(BLOG_KM)
const page = khmerWords(BLOG_KM)

/**
 * Where a post leads on to: the pages its content pillar is meant to feed (data/searchQuestions.ts), so a reader who has
 * just learned something finds the page that helps them act on it, and a search engine finds the link.
 */
export function PillarLinks({ pillar }: { pillar: Pillar }) {
  if (pillar.linksInto.length === 0) return null
  return (
    <nav aria-labelledby="pillar-links-heading" className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
      <h2 id="pillar-links-heading" className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
        {say('Where to go next')}
      </h2>
      <ul className="mt-3 space-y-0.5">
        {pillar.linksInto.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              prefetch={prefetchFor(link.href)}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-brand-red dark:text-white dark:decoration-zinc-700"
            >
              {page(link.label)} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
