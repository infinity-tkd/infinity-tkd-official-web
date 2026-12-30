import type { Metadata } from 'next'
import { siteSettings } from '@/config/siteSettings'
import { hasKhmerPage, khmerPath, pageLanguages } from '@/lib/khmerAddress'
import { sharePictureOf } from '@/lib/sharePictures'

export const SITE_NAME = 'Infinity Taekwondo'
export const SITE_URL = siteSettings.brand.canonicalDomain

/**
 * Meta (Facebook) domain verification for infinitytkd.asia, given by Meta's Business settings (Domains). Meta looks
 * for the tag in the <head> of the home page's own HTML, so it is set in the root metadata: that is static HTML, with
 * no JavaScript involved (tests/e2e/domain-verification.spec.ts reads the raw HTML the way Meta's crawler does).
 * It is public by design and is not a secret.
 */
export const FACEBOOK_DOMAIN_VERIFICATION = 'ce5dnik4kqve4obcjmdvw3ghpu6z8s'

/**
 * Google Search Console's code for this website: the `content` of the "HTML tag" it offers to prove who owns the site.
 * Every page carries the tag. Keep it: Google looks again from time to time, and without the tag the owner loses access
 * to the numbers. Public by design, not a secret.
 */
export const GOOGLE_SITE_VERIFICATION: string = 'xJ2BeydPLOrK-JqwAzVgcU_jefMRmrJ-OXW3sx6QUXA'

/**
 * The picture Telegram, Facebook, Messenger, WhatsApp and X show when a link is shared (Open Graph):
 * public/og-image-v3.png, drawn by `npm run og-image` in the layout all Infinity sites share. Chat apps keep a copy of
 * a picture by its address, so a changed picture needs a new file name (og-image-v4.png) here and in
 * scripts/generate-og-image.mjs.
 *
 * A page that sets its own `openGraph` or `twitter` metadata replaces the site-wide one entirely,
 * images included, so it must list the picture again; otherwise links to it share without one.
 * `pageMetadata` below always does.
 */
export const SHARE_IMAGE = {
  url: '/og-image-v3.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Infinity Taekwondo logo in red on black, with the words: A little courage. Infinite possibilities. Phnom Penh, Cambodia.',
}

/** The one line under the title when the home page is shared. */
export const SHARE_DESCRIPTION = 'Kukkiwon-certified Taekwondo classes in Phnom Penh for kids, teens and adults.'

/** Every page is about the brand and the sport, taught in Phnom Penh, Cambodia. */
export const CORE_KEYWORDS = [
  'Infinity Taekwondo',
  'Infinity TKD',
  'Taekwondo',
  'Taekwondo Phnom Penh',
  'Taekwondo Cambodia',
  'World Taekwondo',
  'Kukkiwon',
]

/** Each library discipline as a word for titles: "Taegeuk 1 (Il Jang): Taekwondo Poomsae Guide". */
export const LIBRARY_DISCIPLINE: Record<string, string> = {
  poomsae: 'Poomsae',
  'kicking-fundamentals': 'Kick',
  'kicking-advanced': 'Kick',
  'hand-techniques': 'Hand Technique',
  stances: 'Stance',
  hosinsul: 'Self-Defence',
  'tricking-acrobatics': 'Tricking',
  history: 'History',
  'competition-rules': 'Rules',
}

/** Trims to a search-snippet length at a word boundary. */
export function snippet(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`
}

/** Search results show about 60 characters of a title. A longer one drops the brand rather than being cut off. */
export const TITLE_MAX = 60

export const withBrand = (title: string) => `${title} | ${SITE_NAME}`

/** "Roundhouse Kick (Dollyo Chagi)" -> "Roundhouse Kick". */
export const withoutAsides = (text: string) =>
  text
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()

/** The usual fallbacks for a title: with the brand, without it, then without its bracketed asides. */
export const titleForms = (title: string) => [withBrand(title), title, withBrand(withoutAsides(title)), withoutAsides(title)]

/** The first candidate that fits in TITLE_MAX characters (else the shortest), so no title is cut mid-phrase. */
export function fitTitle(candidates: string[]): string {
  return candidates.find((c) => c.length <= TITLE_MAX) ?? candidates.reduce((best, c) => (c.length < best.length ? c : best))
}

type SeoImage = string | { url: string; width?: number; height?: number; type?: string; alt?: string }

export interface PageSeo {
  /** Page title without the brand; " | Infinity Taekwondo" is added when the whole title still fits. */
  title: string
  /** Full titles to try in order (default: `titleForms(title)`); the first within TITLE_MAX wins. */
  titleCandidates?: string[]
  /** 120-160 characters: what the page offers, with "Taekwondo" and the brand in natural words. */
  description: string
  /** Path from the site root, e.g. "/academy" (becomes the canonical URL). */
  path: string
  /** Page-specific search phrases; the core brand and sport phrases are added automatically. */
  keywords?: string[]
  /** Social card image; defaults to the page's own picture (lib/sharePictures.ts), else the brand picture (SHARE_IMAGE). */
  image?: SeoImage
  type?: 'website' | 'article'
  /** Ask search engines not to list the page (see lib/indexing.ts). Its links are still followed. */
  noindex?: boolean
  /** 'km' for the Khmer address of `path` (which stays the English one). lib/khmerPages.ts has the words. */
  lang?: 'en' | 'km'
}

/**
 * Complete metadata for a page: title, description, keywords, canonical URL, and Open Graph and
 * Twitter cards that always carry the brand name and an image.
 */
export function pageMetadata({
  title,
  titleCandidates,
  description,
  path,
  keywords = [],
  image,
  type = 'website',
  noindex = false,
  lang = 'en',
}: PageSeo): Metadata {
  const khmerTitle = `${title} | ${siteSettings.brand.khmerName}`
  const socialTitle = lang === 'km' ? khmerTitle : withBrand(title)
  const address = lang === 'km' ? khmerPath(path) : path
  const bilingual = hasKhmerPage(path)
  const picture = image ?? sharePictureOf(path) ?? SHARE_IMAGE
  return {
    // Only set when asked: an absent value keeps the site-wide "index, follow" from app/layout.tsx.
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    title: { absolute: fitTitle(titleCandidates ?? (lang === 'km' ? [khmerTitle, title] : titleForms(title))) },
    description,
    keywords: [...new Set([...keywords, ...CORE_KEYWORDS])],
    alternates: { canonical: address, ...(bilingual ? { languages: pageLanguages(path) } : {}) },
    openGraph: {
      title: socialTitle,
      description,
      url: address,
      siteName: SITE_NAME,
      locale: lang === 'km' ? 'km_KH' : 'en_US',
      ...(bilingual ? { alternateLocale: lang === 'km' ? 'en_US' : 'km_KH' } : {}),
      type,
      images: [picture],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [typeof image === 'string' ? image : image ? image.url : picture],
    },
  }
}
