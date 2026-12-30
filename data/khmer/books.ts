import type { PhraseBook } from '@/lib/useKhmer'
import { wordPack } from '@/lib/words'
import type { SITE_KM } from './site'
import type { ACADEMY_KM, AGES_KM, TIMETABLE_KM } from './academy'
import type { ACHIEVEMENTS_KM, MEDALS_KM } from './achievements'
import type { INCUBATOR_KM, JOIN_TEAM_KM } from './forms'
import type { ABOUT_KM, BRAIN_KM } from './about'
import type { COLLABORATIONS_KM, PLACES_KM } from './collaborations'
import type { PATHFINDER_KM } from './home'
import type { LEVELS_KM, LIBRARY_KM } from './library'
import type { LOCATIONS_KM } from './locations'
import type { BLOG_KM } from './blog'

/**
 * The Khmer phrase books of the pages, each fetched only when somebody reads that page in Khmer. TypeScript knows every
 * sentence in them, and nothing of them is downloaded for a visitor who reads another language.
 */
const khmerBook = <Book extends PhraseBook>(km: () => Promise<Book>) =>
  wordPack<Book>({} as Book, { km: () => km().then((book) => ({ default: book })) })

export const SITE_BOOK = /* @__PURE__ */ khmerBook<typeof SITE_KM>(() => import('./site').then((file) => file.SITE_KM))
export const ACADEMY_BOOK = /* @__PURE__ */ khmerBook<typeof ACADEMY_KM>(() => import('./academy').then((file) => file.ACADEMY_KM))
export const AGES_BOOK = /* @__PURE__ */ khmerBook<typeof AGES_KM>(() => import('./academy').then((file) => file.AGES_KM))
export const TIMETABLE_BOOK = /* @__PURE__ */ khmerBook<typeof TIMETABLE_KM>(() => import('./academy').then((file) => file.TIMETABLE_KM))
export const ACHIEVEMENTS_BOOK = /* @__PURE__ */ khmerBook<typeof ACHIEVEMENTS_KM>(() => import('./achievements').then((file) => file.ACHIEVEMENTS_KM))
export const MEDALS_BOOK = /* @__PURE__ */ khmerBook<typeof MEDALS_KM>(() => import('./achievements').then((file) => file.MEDALS_KM))
export const INCUBATOR_BOOK = /* @__PURE__ */ khmerBook<typeof INCUBATOR_KM>(() => import('./forms').then((file) => file.INCUBATOR_KM))
export const JOIN_TEAM_BOOK = /* @__PURE__ */ khmerBook<typeof JOIN_TEAM_KM>(() => import('./forms').then((file) => file.JOIN_TEAM_KM))
export const ABOUT_BOOK = /* @__PURE__ */ khmerBook<typeof ABOUT_KM>(() => import('./about').then((file) => file.ABOUT_KM))
export const BRAIN_BOOK = /* @__PURE__ */ khmerBook<typeof BRAIN_KM>(() => import('./about').then((file) => file.BRAIN_KM))
export const COLLABORATIONS_BOOK = /* @__PURE__ */ khmerBook<typeof COLLABORATIONS_KM>(() => import('./collaborations').then((file) => file.COLLABORATIONS_KM))
export const PLACES_BOOK = /* @__PURE__ */ khmerBook<typeof PLACES_KM>(() => import('./collaborations').then((file) => file.PLACES_KM))
export const PATHFINDER_BOOK = /* @__PURE__ */ khmerBook<typeof PATHFINDER_KM>(() => import('./home').then((file) => file.PATHFINDER_KM))
export const LEVELS_BOOK = /* @__PURE__ */ khmerBook<typeof LEVELS_KM>(() => import('./library').then((file) => file.LEVELS_KM))
export const LIBRARY_BOOK = /* @__PURE__ */ khmerBook<typeof LIBRARY_KM>(() => import('./library').then((file) => file.LIBRARY_KM))
export const LOCATIONS_BOOK = /* @__PURE__ */ khmerBook<typeof LOCATIONS_KM>(() => import('./locations').then((file) => file.LOCATIONS_KM))
export const BLOG_BOOK = /* @__PURE__ */ khmerBook<typeof BLOG_KM>(() => import('./blog').then((file) => file.BLOG_KM))

/** The books whose sentences are written in components that run on the server (lib/khmerText.tsx), by name. */
export const NAMED_BOOKS = { blog: BLOG_BOOK, collaborations: COLLABORATIONS_BOOK, site: SITE_BOOK }

export interface NamedPhrases {
  blog: typeof BLOG_KM
  collaborations: typeof COLLABORATIONS_KM
  site: typeof SITE_KM
}
