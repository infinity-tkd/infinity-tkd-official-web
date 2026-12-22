'use client'

import * as React from 'react'
import { useLanguage } from '@/context/LanguageContext'

/**
 * Khmer for a page whose English is written in its own component.
 *
 * Each page has a phrase book in data/khmer/: the English sentence, then the Khmer one. The page keeps its English where
 * it is and says `say('Who we are looking for')`. The English is also what Chinese and Korean readers get, as before.
 * TypeScript refuses a sentence that is missing from the book, so changing the English means changing the Khmer too.
 *
 * Words used all over the site (menus, buttons, prices) are in data/translations/ in all four languages instead.
 * A component that runs on the server cannot use a hook: it uses khmerText(book) from lib/khmerText.tsx.
 */
export type PhraseBook = Readonly<Record<string, string>>

/** A sentence that has Khmer in this book. */
export type Phrase<Book extends PhraseBook> = keyof Book & string

export function useKhmer<Book extends PhraseBook>(book: Book): (english: Phrase<Book>) => string {
  const { language } = useLanguage()
  return React.useCallback((english: Phrase<Book>) => (language === 'km' ? book[english] : english), [book, language])
}

/**
 * The same for words that come from a content file (the timetable, a medal), which an editor can change at any time:
 * a word the book does not know is shown as written.
 */
export function useKhmerWords(book: PhraseBook): (english: string) => string {
  const { language } = useLanguage()
  return React.useCallback(
    (english: string) => (language === 'km' && Object.hasOwn(book, english) ? book[english] : english),
    [book, language]
  )
}
