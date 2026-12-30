import { beltProgression } from '@/data/belts'
import khmer from '@/data/words/belts.km'
import korean from '@/data/words/belts.ko'
import chinese from '@/data/words/belts.zh'

const namesIn = (words: Record<string, { name?: string }>) => beltProgression.map((belt) => words[belt.id]?.name ?? belt.name)

/** The belt names in each language, from the one belt list (data/belts.ts), for the facts page. */
export const BELT_NAMES = { en: namesIn({}), km: namesIn(khmer), zh: namesIn(chinese), ko: namesIn(korean) }
