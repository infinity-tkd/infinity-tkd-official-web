'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import type { LibraryItem } from '@/data/library'

const HEADING = {
  en: 'All lessons in this section',
  km: 'មេរៀនទាំងអស់ក្នុងផ្នែកនេះ',
  zh: '本版块全部内容',
  ko: '이 섹션의 전체 자료',
}

/**
 * Every page of a library section as plain links. The explorers above it only run in the browser, so without this
 * list a search engine finds no way from the section to its lessons (tests/e2e/no-javascript.spec.ts).
 */
export function LessonIndex({ items }: { items: LibraryItem[] }) {
  const { language } = useLanguage()
  return (
    <section aria-labelledby="lesson-index" className="mb-16 border-t border-zinc-200 pt-10 dark:border-zinc-800">
      <h2 id="lesson-index" className="text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white">
        {HEADING[language]}
      </h2>
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`/library/${item.category}/${item.slug}`}
              className="group flex h-full min-h-[44px] items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors touch-press hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-600"
            >
              <span className="min-w-0">
                <span className="block text-sm font-bold text-zinc-900 dark:text-white">{item.name}</span>
                <span className="mt-1 block text-xs text-zinc-500">
                  {[item.koreanName, item.beltLevel].filter(Boolean).join(' · ')}
                </span>
              </span>
              <ArrowRight
                className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-brand-red"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
