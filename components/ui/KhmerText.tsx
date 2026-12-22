'use client'

import { useLanguage } from '@/context/LanguageContext'

/** One sentence in English, or in Khmer for a Khmer reader. Server components use it through khmerText (lib/khmerText.tsx). */
export function KhmerText({ en, km }: { en: string; km: string }) {
  const { language } = useLanguage()
  return language === 'km' ? km : en
}
