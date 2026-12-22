import { beltProgression } from '@/data/belts'
import { getLocalizedList } from '@/lib/i18n'

/** The belt names in each language, from the one belt list (data/belts.ts), for the facts page. */
export const BELT_NAMES = {
  en: beltProgression.map((belt) => belt.name),
  km: getLocalizedList(beltProgression, 'km').map((belt) => belt.name),
  zh: getLocalizedList(beltProgression, 'zh').map((belt) => belt.name),
  ko: getLocalizedList(beltProgression, 'ko').map((belt) => belt.name),
}
