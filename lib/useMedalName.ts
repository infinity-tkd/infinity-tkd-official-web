'use client'

import * as React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { MEDALS_KM } from '@/data/khmer/achievements'
import { useKhmerWords } from '@/lib/useKhmer'

const CHINESE: Record<string, string> = { Gold: '金牌', Silver: '银牌', Bronze: '铜牌' }
const KOREAN: Record<string, string> = { Gold: '금메달', Silver: '은메달', Bronze: '동메달' }

/** "Bronze" as "Bronze medal", or as the visitor's language says it (in Khmer the word for medal comes first). */
export function useMedalName(): (medal: string) => string {
  const { language } = useLanguage()
  const word = useKhmerWords(MEDALS_KM)
  return React.useCallback((medal: string) => {
    if (language === 'km') return `មេដាយ${word(medal)}`
    return (language === 'zh' ? CHINESE : language === 'ko' ? KOREAN : {})[medal] ?? `${medal} medal`
  }, [language, word])
}
