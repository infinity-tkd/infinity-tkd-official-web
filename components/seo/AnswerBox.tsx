'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { prefetchFor } from '@/config/navigation'
import type { AnswerEntry } from '@/data/searchQuestions'
import { cn } from '@/lib/utils'
import { formatDay, langAttribute, pick } from '@/components/seo/localized'

const UI = {
  en: { label: 'Short answer', updated: 'Updated' },
  km: { label: 'ចម្លើយខ្លី', updated: 'ធ្វើបច្ចុប្បន្នភាព' },
}

/** "What is Taekwondo?" and "What Is Taekwondo" are the same title: compare without case, spaces and punctuation. */
const plain = (text: string) => text.toLowerCase().replace(/[\s?？!.,:;]+/g, '')

interface AnswerBoxProps {
  entry: AnswerEntry
  /** The heading level of the question: h2 right under a page title, h3 inside a section that has its own h2. */
  as?: 'h2' | 'h3'
  /**
   * The title (h1) of the page the box sits on. When that title already IS the question, the question is not shown a
   * second time as a heading: it stays in the page for screen readers, and the box starts at the answer.
   */
  pageTitle?: string
  /** Smaller words on a phone, for a page where the box is one of many parts. */
  small?: boolean
  className?: string
}

/**
 * A question and its direct answer, in plain words, near the top of the page that owns it. This is the passage a
 * search engine quotes in its answer box and an AI assistant repeats, so it is real text in the page (not a
 * picture, not behind a tap), written once in data/searchQuestions.ts. The id of the box is the question's id, so the
 * answer has an address other pages can link to (for example /pricing#class-cost).
 */
export function AnswerBox({ entry, as: Heading = 'h2', pageTitle, small = false, className }: AnswerBoxProps) {
  const { language } = useLanguage()
  const ui = language === 'km' ? UI.km : UI.en
  const question = pick(entry.question, language)
  const answer = pick(entry.answer, language)
  const updatedLanguage = language === 'km' ? 'km' : 'en'
  // A Chinese or Korean visitor sees the English box whole; mark it, so it is read in the right voice.
  const boxLanguage = language === 'zh' || language === 'ko' ? 'en' : undefined
  const inheritedLanguage = boxLanguage ?? language
  const questionId = `${entry.id}-question`
  const titleIsTheQuestion = pageTitle !== undefined && plain(pageTitle) === plain(question.text)

  return (
    <section
      id={entry.id}
      aria-labelledby={questionId}
      lang={boxLanguage}
      // html's scroll-padding-top (globals.css) already clears the fixed header; this is only a little air above the box.
      className={cn('scroll-mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40', className)}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{ui.label}</p>
      {titleIsTheQuestion ? (
        <p id={questionId} lang={langAttribute(question.lang, inheritedLanguage)} className="sr-only">
          {question.text}
        </p>
      ) : (
        <Heading
          id={questionId}
          lang={langAttribute(question.lang, inheritedLanguage)}
          className={cn('mt-2 text-lg font-bold leading-snug text-zinc-900 sm:text-xl dark:text-white', small && 'max-sm:mt-1 max-sm:text-base')}
        >
          {question.text}
        </Heading>
      )}
      <p
        lang={langAttribute(answer.lang, inheritedLanguage)}
        className={cn('max-w-2xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300', titleIsTheQuestion ? 'mt-2' : 'mt-3', small && 'max-sm:mt-2 max-sm:text-sm')}
      >
        {answer.text}
      </p>

      {entry.more.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-0.5">
          {entry.more.map((link) => {
            const label = pick(link.label, language)
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={prefetchFor(link.href)}
                  lang={langAttribute(label.lang, inheritedLanguage)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-brand-red dark:text-white dark:decoration-zinc-700"
                >
                  {label.text} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      )}

      <p className="mt-2 text-xs text-zinc-500">
        {ui.updated} <time dateTime={entry.updated}>{formatDay(entry.updated, updatedLanguage)}</time>
      </p>
    </section>
  )
}
