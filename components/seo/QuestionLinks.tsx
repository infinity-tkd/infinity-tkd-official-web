'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { prefetchFor } from '@/config/navigation'
import type { QuestionLink } from '@/data/searchQuestions'
import { cn } from '@/lib/utils'
import { langAttribute, pick } from '@/components/seo/localized'

const HEADING = { en: 'Related questions', km: 'សំណួរពាក់ព័ន្ធ' }

/**
 * Links to the questions a visitor is likely to ask next, each written as the question itself and pointing at the one
 * page that answers it. They only link: the answer is never copied here (data/searchQuestions.ts keeps one home per
 * question), and a link whose text is the question tells a search engine exactly what the target page answers.
 */
export function QuestionLinks({
  links,
  heading = HEADING,
  lang,
  className,
}: {
  links: QuestionLink[]
  /** The label above the list, when "Related questions" is not the right one. */
  heading?: { en: string; km: string }
  /** For a page written in one language (a Khmer article): the list is in it from the first paint, whatever the menus say. */
  lang?: 'en' | 'km'
  className?: string
}) {
  const { language: chosen } = useLanguage()
  const language = lang ?? chosen
  const headingId = React.useId()
  if (links.length === 0) return null

  return (
    <nav aria-labelledby={headingId} className={cn(className)}>
      <h2
        id={headingId}
        // Chinese and Korean visitors read this label in English: mark it, like the questions below it.
        lang={langAttribute(language === 'km' ? 'km' : 'en', language)}
        className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500"
      >
        {language === 'km' ? heading.km : heading.en}
      </h2>
      <ul className="mt-3 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {links.map((link) => {
          const question = pick(link.question, language)
          const href = (language === 'km' && link.hrefKm) || link.href
          return (
            <li key={link.id}>
              <Link
                href={href}
                prefetch={prefetchFor(href)}
                lang={langAttribute(question.lang, language)}
                className="group flex min-h-[52px] items-center justify-between gap-4 px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 hover:text-brand-red sm:text-base dark:text-white dark:hover:bg-zinc-900/60"
              >
                <span>{question.text}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-red" aria-hidden="true" />
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
