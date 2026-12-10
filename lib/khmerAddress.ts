/**
 * The two web addresses of an article: English at /blog/<slug>, Khmer at /km/blog/<slug>.
 *
 * Everywhere else the site changes language in the browser on ONE address, so a search engine only ever reads English.
 * An article with a Khmer version has an address of its own for it. Plain string functions with no imports, because
 * the browser uses them too.
 */
export const englishArticlePath = (slug: string) => `/blog/${slug}`
export const khmerArticlePath = (slug: string) => `/km/blog/${slug}`

const KHMER_PREFIX = /^\/km(?=\/)/

/** True on a Khmer address (/km/...): the page itself is written in Khmer, whatever language the menus are in. */
export const isKhmerAddress = (pathname: string | null | undefined): boolean => Boolean(pathname && KHMER_PREFIX.test(pathname))

/** The English address of the same page: "/km/blog/x" -> "/blog/x". Other addresses are returned unchanged. */
export const withoutKhmerPrefix = (pathname: string): string => pathname.replace(KHMER_PREFIX, '')

/**
 * The hreflang pair BOTH versions of an article declare, which tells a search engine they are one article in two
 * languages (not two answers to the same question). English is also what every other language gets.
 */
export const articleLanguages = (slug: string) => ({
  en: englishArticlePath(slug),
  km: khmerArticlePath(slug),
  'x-default': englishArticlePath(slug),
})
