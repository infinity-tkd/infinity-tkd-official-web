import type { Language } from '@/data/translations'

/**
 * Words that are fetched only for the people who read them.
 *
 * A page used to carry its text in all four languages, so everybody downloaded three languages they never saw. Now the
 * English stands in the page's own data file, and each other language is a file of its own in data/words/ (or a Khmer
 * phrase book in data/khmer/), which the browser asks for when somebody reads that language.
 *
 * Components read them with useWords and useLocalized (lib/useWords.ts). Before the page changes language, the language
 * switch fetches the words of everything on the page, so the page changes once and in one piece.
 */
export type OtherLanguage = Exclude<Language, 'en'>

type Loader<T> = () => Promise<{ default: T }>

/** A promise that React can read at once when it has already arrived (React looks at these two fields). */
export type Shown<T> = Promise<T> & { status?: 'fulfilled'; value?: T }

export interface Words<T> {
  readonly en: T
  /** The words, if they are here already. */
  here(language: Language): T | undefined
  /** Fetches them. Fails when the network does. */
  fetch(language: Language): Promise<T>
  /** What React.use reads: the same promise for as long as it is needed, and never a failure. English when nothing arrives. */
  orEnglish(language: Language): Promise<T>
}

function alreadyHere<T>(value: T): Shown<T> {
  const promise: Shown<T> = Promise.resolve(value)
  promise.status = 'fulfilled'
  promise.value = value
  return promise
}

/** `en`, and where to find the rest. A language without a loader shows what `en` holds. */
export function wordPack<T>(en: T, load: Partial<Record<OtherLanguage, Loader<T>>>): Words<T> {
  const arrived = new Map<Language, T>([['en', en]])
  const coming = new Map<Language, Promise<T>>()
  const shown = new Map<Language, Promise<T>>()

  const here = (language: Language) => (language !== 'en' && !load[language] ? en : arrived.get(language))
  const fetch = (language: Language): Promise<T> => {
    const now = here(language)
    if (now !== undefined) return Promise.resolve(now)
    let promise = coming.get(language)
    if (!promise) {
      promise = load[language as OtherLanguage]!().then((file) => {
        arrived.set(language, file.default)
        shown.set(language, alreadyHere(file.default))
        return file.default
      })
      coming.set(language, promise)
      // Ask again next time instead of remembering that the network was away.
      promise.catch(() => coming.delete(language))
    }
    return promise
  }
  const orEnglish = (language: Language): Promise<T> => {
    let promise = shown.get(language)
    if (!promise) {
      const now = here(language)
      promise = now !== undefined ? alreadyHere(now) : fetch(language).catch(() => en)
      shown.set(language, promise)
    }
    return promise
  }

  return { en, here, fetch, orEnglish }
}

/** The words of everything that has been on the screen during this visit. */
const inUse = new Set<Words<unknown>>()

export function noteWordsInUse(pack: Words<unknown>): void {
  inUse.add(pack)
}

export const wordsAreHere = (language: Language): boolean => [...inUse].every((pack) => pack.here(language) !== undefined)

/** Fetches this language for everything on the page. Fails when a part cannot be had, so the page keeps its language. */
export async function fetchWordsInUse(language: Language): Promise<void> {
  // A part that appears during the wait brings its own words, so look again until nothing is missing.
  while (!wordsAreHere(language)) await Promise.all([...inUse].map((pack) => pack.fetch(language)))
}
