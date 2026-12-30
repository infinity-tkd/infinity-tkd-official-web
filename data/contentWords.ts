import type { Language } from '@/data/translations'
import { wordPack, type OtherLanguage } from '@/lib/words'

/**
 * The other languages of what the content editor saves (content/*.json). The editor keeps all four languages of an entry
 * together in one file, so the pages get the English from the server (englishOnly), and the browser fetches the file
 * itself only for somebody who reads another language.
 */
type Entry = { id: string; translations?: Partial<Record<OtherLanguage, object>> }

const fromEntries = (load: () => Promise<readonly Entry[]>) => {
  const only = (language: OtherLanguage) => async () => ({
    default: Object.fromEntries((await load()).flatMap((entry) => (entry.translations?.[language] ? [[entry.id, entry.translations[language]]] : []))) as Record<string, object>,
  })
  return wordPack<Record<string, object>>({}, { km: only('km'), zh: only('zh'), ko: only('ko') })
}

export const AGE_GROUP_WORDS = /* @__PURE__ */ fromEntries(() => import('./ageDivisions').then((file) => file.studentAgeDivisions))
export const FORMAT_WORDS = /* @__PURE__ */ fromEntries(() => import('./ageDivisions').then((file) => file.classFormats))
export const COACH_WORDS = /* @__PURE__ */ fromEntries(() => import('./coaches').then((file) => file.coachFaculty))
export const RECORD_WORDS = /* @__PURE__ */ fromEntries(() => import('./achievements').then((file) => file.tournamentAchievements))

/** The entries as a page sends them to the browser: without the languages above. */
export const englishOnly = <T extends { translations?: Partial<Record<Exclude<Language, 'en'>, object>> }>(entries: readonly T[]): T[] =>
  entries.map((entry) => ({ ...entry, translations: undefined }))
