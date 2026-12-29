'use client'

import { useLanguage } from '@/context/LanguageContext'
import { inLanguage } from '@/lib/useKhmer'

/** One sentence in the reader's language. Server components use it through khmerText (lib/khmerText.tsx). */
export function KhmerText({ en, km }: { en: string; km: string }) {
  const { language } = useLanguage()
  return inLanguage({ [en]: km }, en, language)
}