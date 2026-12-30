'use client'

import * as React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { LEVELS_BOOK } from '@/data/khmer/books'
import type { KhmerCard } from '@/data/khmer/libraryCards'
import type { LibraryItem } from '@/data/library/types'
import { prepareForLanguage } from '@/lib/languageArrival'
import { useKhmerWords } from '@/lib/useKhmer'

interface Tables {
  poomsae: (item: LibraryItem, language: string) => LibraryItem
  kicking: (item: LibraryItem, language: 'en' | 'km' | 'zh' | 'ko') => LibraryItem
}

let pending: Promise<Tables> | null = null
let pendingCards: Promise<Readonly<Record<string, KhmerCard>>> | null = null

/** Khmer names and short descriptions of the lessons without any of their own; fetched by a Khmer reader only. */
function loadKhmerCards() {
  pendingCards ??= import('@/data/khmer/libraryCards').then((module) => module.LIBRARY_CARDS_KM)
  return pendingCards
}

/** The Poomsae and kicking translation tables are about 300 KB of Khmer, Chinese and Korean text; fetched once, on demand. */
function loadTables(): Promise<Tables> {
  pending ??= Promise.all([
    import('@/data/library/poomsae/poomsaeTranslations'),
    import('@/data/library/kicking/kickingTranslationsDetailed'),
  ]).then(([poomsae, kicking]) => ({ poomsae: poomsae.decoratePoomsaeItem, kicking: kicking.getLocalizedKickingItem }))
  return pending
}

/**
 * Returns a function that shows a library item in the visitor's language.
 *
 * English needs no translation, so English visitors never download the big Poomsae and kicking tables
 * (they used to ship in the bundle of every library page). For Khmer, Chinese and Korean the tables load right
 * after the page does; until they arrive, items show whatever translation the item itself carries.
 */
export function useLibraryLocalizer() {
  const { language, localize } = useLanguage()
  const level = useKhmerWords(LEVELS_BOOK)
  const [tables, setTables] = React.useState<Tables | null>(null)
  const [khmerCards, setKhmerCards] = React.useState<Readonly<Record<string, KhmerCard>>>({})

  React.useEffect(() => {
    let active = true
    const load = async (wanted: string) => {
      if (wanted === 'en') return
      const [loadedTables, loadedCards] = await Promise.all([loadTables(), wanted === 'km' ? loadKhmerCards() : null])
      if (!active) return
      setTables(loadedTables)
      if (loadedCards) setKhmerCards(loadedCards)
    }
    // Without a connection the lessons keep the translation they carry themselves, and the next visit asks again.
    load(language).catch(() => {
      pending = null
      pendingCards = null
    })
    // A page that is about to change language waits for the same tables, so its lessons change with the rest of it.
    const forget = prepareForLanguage(load)
    return () => {
      active = false
      forget()
    }
  }, [language])

  const translate = React.useCallback(
    (item: LibraryItem): LibraryItem => {
      if (language === 'en') return item
      if (tables && item.category === 'poomsae') return tables.poomsae(item, language)
      if (tables && (item.category === 'kicking-fundamentals' || item.category === 'kicking-advanced')) {
        return tables.kicking(item, language)
      }
      return localize(item)
    },
    [language, localize, tables]
  )

  return React.useCallback(
    (item: LibraryItem): LibraryItem => {
      const translated = translate(item)
      if (language !== 'km') return translated
      return { ...translated, ...khmerCards[item.id], beltLevel: level(translated.beltLevel) }
    },
    [khmerCards, language, level, translate]
  )
}
