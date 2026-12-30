'use client'

import * as React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { phrasesIn, type Language } from '@/data/translations'
import { useWords } from '@/lib/useWords'
import type { Words } from '@/lib/words'

/**
 * Khmer for a page whose English is written in its own component.
 *
 * Each page has a phrase book in data/khmer/: the English sentence, then the Khmer one. The page keeps its English where
 * it is and says `say('Who we are looking for')`. The book is fetched for Khmer readers only (data/khmer/books.ts). Chinese and Korean for the same sentences are in
 * data/translations/phrases/; a sentence that is not there yet is shown in English.
 * TypeScript refuses a sentence that is missing from the book, so changing the English means changing the Khmer too.
 *
 * Words used all over the site (menus, buttons, prices) are in data/translations/ in all four languages instead.
 * A component that runs on the server cannot use a hook: it uses khmerText('blog') from lib/khmerText.tsx.
 */
export type PhraseBook = Readonly<Record<string, string>>

/** A sentence that has Khmer in this book. */
export type Phrase<Book extends PhraseBook> = keyof Book & string

/** The sentence in the reader's language, or in English when we do not have it. */
export function inLanguage(book: PhraseBook, english: string, language: Language): string {
  const words = language === 'km' ? book : phrasesIn(language)
  return Object.hasOwn(words, english) ? words[english] : english
}

export function useKhmer<Book extends PhraseBook>(pack: Words<Book>): (english: Phrase<Book>) => string {
  const { language } = useLanguage()
  const book = useWords(pack)
  return React.useCallback((english: Phrase<Book>) => inLanguage(book, english, language), [book, language])
}

/**
 * The same for words that come from a content file (the timetable, a medal), which an editor can change at any time:
 * a word the book does not know is shown as written.
 */
export function useKhmerWords(pack: Words<PhraseBook>): (english: string) => string {
  const { language } = useLanguage()
  const book = useWords(pack)
  return React.useCallback((english: string) => inLanguage(book, english, language), [book, language])
}
