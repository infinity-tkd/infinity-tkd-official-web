'use client'

import * as React from 'react'
import { useReadingLanguage } from '@/context/LanguageContext'
import { withWords } from '@/lib/i18n'
import { noteWordsInUse, type Words } from '@/lib/words'

/** The words in the reader's language. They are here before the page changes language; a page that starts in Khmer waits for them. */
export function useWords<T>(pack: Words<T>): T {
  const language = useReadingLanguage()
  noteWordsInUse(pack as Words<unknown>)
  // Always through React.use, also when the words are here. React runs a waiting component again and tells its promises
  // apart by their order: skipping one because it has arrived meanwhile would hand its words to the next.
  return language === 'en' ? pack.en : React.use(pack.orEnglish(language))
}

/** A list from a data file (belts, dojangs, courses) with the reader's words laid over the English ones, item by item. */
export function useLocalized<T extends { id: string } | { key: string }>(items: readonly T[], pack: Words<Record<string, object>>): readonly T[] {
  const words = useWords(pack)
  return React.useMemo(() => withWords(items, words), [items, words])
}
