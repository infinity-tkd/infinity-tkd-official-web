'use client'

import { useLanguage } from '@/context/LanguageContext'
import { NAMED_BOOKS } from '@/data/khmer/books'
import { inLanguage, useKhmerWords } from '@/lib/useKhmer'

/** One sentence from a phrase book, in the reader's language. Server components use it through khmerText (lib/khmerText.tsx). */
export function KhmerText({ en, book }: { en: string; book: keyof typeof NAMED_BOOKS }) {
  return useKhmerWords(NAMED_BOOKS[book])(en)
}

/** The same for a text that no book can hold, because it has a date or a number in it: both versions come with it. */
export function KhmerOrEnglish({ en, km }: { en: string; km: string }) {
  const { language } = useLanguage()
  return inLanguage({ [en]: km }, en, language)
}