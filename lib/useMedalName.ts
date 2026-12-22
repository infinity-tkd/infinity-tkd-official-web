'use client'

import * as React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { MEDALS_KM } from '@/data/khmer/achievements'
import { useKhmerWords } from '@/lib/useKhmer'

/** "Bronze" as "Bronze medal", or in Khmer, where the word for medal comes first. */
export function useMedalName(): (medal: string) => string {
  const { language } = useLanguage()
  const word = useKhmerWords(MEDALS_KM)
  return React.useCallback((medal: string) => (language === 'km' ? `មេដាយ${word(medal)}` : `${medal} medal`), [language, word])
}
