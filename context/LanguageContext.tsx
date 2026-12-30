'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'
import {
  isLanguage,
  languages,
  loadTranslations,
  translationsEn,
  type Language,
  type LanguageOption,
  type Translations,
} from '@/data/translations'
import { getLocalizedItem, getLocalizedList, type Translated } from '@/lib/i18n'
import { isKhmerAddress } from '@/lib/khmerAddress'
import { prepareForLanguage, readyForLanguage } from '@/lib/languageArrival'
import { fetchWordsInUse } from '@/lib/words'

const STORAGE_KEY = 'infinity_tkd_lang'
const PRETENDARD_STYLESHEET_ID = 'pretendard-css'
// One file with all Korean letters weighs about 750 KB for each weight. This version is cut into 92 pieces, and the browser
// fetches only the pieces whose letters are on the page.
const PRETENDARD_STYLESHEET_URL =
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css'
// The browser refuses the file if a single letter of it changes. Work it out again when the version above changes.
const PRETENDARD_STYLESHEET_HASH = 'sha384-2nNKoOPayicGa+aRguOQuiZP+RqQ4G3jalfDeOgftkKD7zBM2gJXTwcFqCZltdv0'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
  currentLanguageOption: LanguageOption
  availableLanguages: LanguageOption[]
  /** For an entry that has its translations with it (content/*.json, the Library). Anything else: lib/useWords.ts. */
  localize: <T extends Translated>(item: T) => T
  localizeList: <T extends Translated>(items: T[]) => T[]
}

/**
 * The Khmer dictionary for a page that arrives in Khmer (/km/...). One promise for the whole visit, because React needs
 * the same one each time it asks. Other visitors never download it.
 */
let khmerDictionary: Promise<Translations> | undefined
const khmerFromTheStart = () => (khmerDictionary ??= loadTranslations('km'))

/**
 * Whether the first page is written in Khmer. The server goes by the address; the browser goes by what the server wrote,
 * so the two always agree (a wrong address under /km/ gets the English "not found" page).
 */
const startsInKhmer = (pathname: string | null) =>
  typeof document === 'undefined' ? isKhmerAddress(pathname) : document.documentElement.lang === 'km'

const LanguageContext = React.createContext<LanguageContextType | undefined>(undefined)

/** Korean typography uses Pretendard; it is only fetched when Korean is actually selected. */
function ensurePretendardLoaded() {
  if (document.getElementById(PRETENDARD_STYLESHEET_ID)) return
  const link = document.createElement('link')
  link.id = PRETENDARD_STYLESHEET_ID
  link.rel = 'stylesheet'
  link.href = PRETENDARD_STYLESHEET_URL
  link.integrity = PRETENDARD_STYLESHEET_HASH
  link.crossOrigin = 'anonymous'
  document.head.appendChild(link)
}

/**
 * The Khmer letters are only fetched for Khmer. Asking for them early keeps the page from growing once they arrive.
 * Korean starts with letters from the reader's own computer (app/globals.css), which the browser also has to read first.
 */
async function loadLetters(language: Language) {
  if (language === 'ko') return Promise.all([400, 700].map((weight) => document.fonts.load(`${weight} 16px 'Pretendard Stand-in'`, '가A')))
  if (language !== 'km') return
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-kantumruy').trim()
  if (family) await document.fonts.load(`16px ${family}`, 'ខ្មែរ')
}

/** On <html> while the page's words are being changed; app/globals.css keeps <main> unseen meanwhile, then fades it in. */
const ARRIVING = 'data-language-arriving'

/** Runs `change` once the old words are off the screen, so nobody sees the page jump to the length of the new ones. */
function changeUnseen(change: () => void) {
  if (document.hidden) return change() // a tab in the background draws no frames to wait for
  document.documentElement.setAttribute(ARRIVING, '')
  requestAnimationFrame(() => requestAnimationFrame(change))
}

function readSavedLanguage(): Language | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isLanguage(saved) ? saved : null
  } catch {
    return null // storage unavailable (private mode / blocked)
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // `language` and its dictionary always change together, so the UI never shows a
  // mismatched pair (e.g. Khmer language code with English labels).
  // A Khmer address is Khmer in the HTML itself, menus and footer included; every other page starts in English.
  const pathname = usePathname()
  const [firstIsKhmer] = React.useState(() => startsInKhmer(pathname))
  const firstDictionary = firstIsKhmer ? React.use(khmerFromTheStart()) : translationsEn
  const [state, setState] = React.useState<{ language: Language; t: Translations }>({
    language: firstIsKhmer ? 'km' : 'en',
    t: firstDictionary,
  })
  const latestRequest = React.useRef(0)
  const shownLanguage = React.useRef(state.language)

  const applyLanguage = React.useCallback(async (lang: Language) => {
    const requestId = ++latestRequest.current
    try {
      const changes = lang !== shownLanguage.current
      const [dictionary] = await Promise.all([loadTranslations(lang), changes && fetchWordsInUse(lang), changes && readyForLanguage(lang)])
      // Whatever appeared on the page during that wait.
      if (changes) await fetchWordsInUse(lang)
      if (requestId !== latestRequest.current) return // a newer selection superseded this one
      if (lang === 'ko') ensurePretendardLoaded()
      // <html lang> follows this state (components/HtmlDocument.tsx).
      if (lang === shownLanguage.current) return
      changeUnseen(() => {
        // Two choices in a row: only the last one is shown.
        if (requestId === latestRequest.current) setState({ language: lang, t: dictionary })
        else document.documentElement.removeAttribute(ARRIVING)
      })
    } catch (err) {
      console.error(`[i18n] Failed to load "${lang}" dictionary; keeping current language.`, err)
    }
  }, [])

  // The new words are in the page: show it again.
  React.useEffect(() => {
    shownLanguage.current = state.language
    const frame = requestAnimationFrame(() => document.documentElement.removeAttribute(ARRIVING))
    return () => cancelAnimationFrame(frame)
  }, [state.language])

  React.useEffect(() => prepareForLanguage(loadLetters), [])

  // Restore the visitor's saved language after hydration (the server does not know it).
  React.useEffect(() => {
    const saved = readSavedLanguage()
    if (saved && saved !== 'en') void applyLanguage(saved)
  }, [applyLanguage])

  const setLanguage = React.useCallback(
    (lang: Language) => {
      try {
        localStorage.setItem(STORAGE_KEY, lang)
      } catch {
        // Non-fatal: the choice just won't persist across visits.
      }
      void applyLanguage(lang)
    },
    [applyLanguage]
  )

  // A Khmer address (/km/...) asks for Khmer, so the menus and buttons follow the page. It is remembered only for a
  // visitor who has never chosen a language: following a link does not overwrite a choice, and leaving the Khmer page
  // goes back to it. (Declared after the effect above, so on a Khmer address this one has the last word.)
  const onKhmerAddress = React.useRef(false)
  React.useEffect(() => {
    const wasOnKhmerAddress = onKhmerAddress.current
    onKhmerAddress.current = isKhmerAddress(pathname)
    const saved = readSavedLanguage()
    if (onKhmerAddress.current) {
      if (saved) void applyLanguage('km')
      else setLanguage('km')
    } else if (wasOnKhmerAddress && saved) {
      void applyLanguage(saved)
    }
  }, [pathname, applyLanguage, setLanguage])

  const { language, t } = state

  const value = React.useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage,
      t,
      currentLanguageOption: languages.find((l) => l.code === language) ?? languages[0],
      availableLanguages: languages,
      localize: (item) => getLocalizedItem(item, language),
      localizeList: (items) => getLocalizedList(items, language),
    }),
    [language, setLanguage, t]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

/**
 * The language being read, for small parts that are also shown without the site around them (the editor's preview, a
 * test): English there, instead of an error.
 */
export function useReadingLanguage(): Language {
  return React.useContext(LanguageContext)?.language ?? 'en'
}

export function useLanguage() {
  const context = React.useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
