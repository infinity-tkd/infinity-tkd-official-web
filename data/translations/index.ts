import { en, type Translations } from './en'

export type Language = 'en' | 'km' | 'zh' | 'ko'

export interface LanguageOption {
  code: Language
  label: string
  nativeName: string
  /** What the language button says on a phone, where the full name does not fit. */
  short: string
}

export const languages: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English', short: 'EN' },
  { code: 'km', label: 'Khmer', nativeName: 'ភាសាខ្មែរ', short: 'ខ្មែរ' },
  { code: 'zh', label: 'Chinese', nativeName: '中文', short: '中文' },
  { code: 'ko', label: 'Korean', nativeName: '한국어', short: '한국어' },
]

export type { Translations }

/** English ships with the app shell; every other dictionary is fetched on demand. */
export const translationsEn: Translations = en

export function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'km' || value === 'zh' || value === 'ko'
}

const cache = new Map<Language, Translations>([['en', en]])

/**
 * Loads the UI dictionary for a language. Non-English dictionaries are code-split, so a
 * visitor who only reads English never downloads Khmer, Chinese or Korean strings.
 */
export async function loadTranslations(language: Language): Promise<Translations> {
  const cached = cache.get(language)
  if (cached) return cached

  let dictionary: Translations
  switch (language) {
    case 'km':
      dictionary = (await import('./km')).km
      break
    case 'zh':
      dictionary = (await import('./zh')).zh
      break
    case 'ko':
      dictionary = (await import('./ko')).ko
      break
    default:
      dictionary = en
  }
  cache.set(language, dictionary)
  return dictionary
}