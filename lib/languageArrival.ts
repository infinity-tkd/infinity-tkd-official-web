import type { Language } from '@/data/translations'

/**
 * What a page needs in hand before its words change language, besides the dictionary: the Library's own translations, the
 * Khmer letters. The page waits for these and then changes once (context/LanguageContext.tsx). Without the wait it changed
 * two or three times, and moved under the reader's eyes each time.
 */
type Preparation = (language: Language) => Promise<unknown>

const preparations = new Set<Preparation>()

/** Longest wait. After it the page changes with what it has, and the rest follows when it arrives. */
const PATIENCE_MS = 2500

/** Asks for `prepare` to be finished before the next change of language. Returns the way to take it back. */
export function prepareForLanguage(prepare: Preparation): () => void {
  preparations.add(prepare)
  return () => {
    preparations.delete(prepare)
  }
}

/** Resolves when everything is ready, or when waiting has taken long enough. Never fails: a missing part is not worth a page in the wrong language. */
export async function readyForLanguage(language: Language): Promise<void> {
  const all = Promise.allSettled([...preparations].map(async (prepare) => prepare(language)))
  let timer: ReturnType<typeof setTimeout> | undefined
  const enough = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, PATIENCE_MS)
  })
  await Promise.race([all, enough])
  clearTimeout(timer)
}
