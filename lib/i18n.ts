import type { Language } from '@/data/translations'

/**
 * An entry that has its other languages with it: what the content editor saves (content/*.json) and the Library's
 * lessons. The rest of the site keeps each language in a file of its own (lib/words.ts).
 */
export interface Translated {
  translations?: Partial<Record<Exclude<Language, 'en'>, object>>
}

/** A copy of the entry with the words of `language` over the English ones. A word that is missing or empty stays English. */
export function getLocalizedItem<T extends Translated>(item: T, language: Language): T {
  const own = language === 'en' ? undefined : item.translations?.[language]
  if (!own) return item
  return { ...item, ...Object.fromEntries(Object.entries(own).filter(([, value]) => value !== undefined && value !== null && value !== '')) }
}

export function getLocalizedList<T extends Translated>(items: T[], language: Language): T[] {
  return language === 'en' ? items : items.map((item) => getLocalizedItem(item, language))
}

/**
 * The items with the words of one language (data/words/) laid over their English, by each item's `id` or `key`. An item
 * or a field that has no words there stays in English.
 */
export function withWords<T extends { id: string } | { key: string }>(items: readonly T[], words: Record<string, object>): readonly T[] {
  return items.map((item) => {
    const own = words['id' in item ? item.id : item.key]
    return own ? { ...item, ...own } : item
  })
}
