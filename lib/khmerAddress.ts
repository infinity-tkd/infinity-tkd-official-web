/**
 * The site's Khmer addresses.
 *
 * Every page can be read in Khmer, Chinese or Korean by choosing the language in the menu, but that happens in the
 * browser on ONE address, so a search engine only ever reads the English. The pages listed here also have an address of
 * their own in Khmer (/km/pricing beside /pricing), written in Khmer from the first byte; so does each article with a
 * published Khmer version (/km/blog/<slug>). Plain string functions with no imports, because the browser uses them too.
 *
 * To give another page a Khmer address: add it here, add its title and description to lib/khmerPages.ts and add
 * app/km/<page>/page.tsx. tests/unit/khmerPages.test.ts checks that the three agree.
 */
export const KHMER_PAGES = [
  '/',
  '/about',
  '/about/facts',
  '/academy',
  '/achievements',
  '/belt-journey',
  '/collaborations',
  '/contact',
  '/faq',
  '/free-class',
  '/incubator',
  '/join-team',
  '/locations',
  '/locations/kouk-khleang-sen-sok',
  '/locations/olympic-stadium',
  '/pricing',
  '/programs/adult-taekwondo',
  '/programs/kids-taekwondo',
  '/programs/teen-taekwondo',
  // The policies
  '/anti-doping',
  '/equality',
  '/privacy',
  '/safeguarding',
  '/terms',
] as const

export type KhmerPage = (typeof KHMER_PAGES)[number]

const pages: ReadonlySet<string> = new Set(KHMER_PAGES)

export const hasKhmerPage = (path: string): path is KhmerPage => pages.has(path)

/** "/pricing" -> "/km/pricing", and the home page "/" -> "/km". */
export const khmerPath = (path: string): string => (path === '/' ? '/km' : `/km${path}`)

/** A link for a Khmer reader: the Khmer address when the page has one, any other link unchanged. Keeps ?query and #anchor. */
export function khmerHref(href: string): string {
  const end = href.search(/[?#]/)
  const path = end === -1 ? href : href.slice(0, end)
  return hasKhmerPage(path) ? `${khmerPath(path)}${end === -1 ? '' : href.slice(end)}` : href
}

/** The two addresses of an article: English at /blog/<slug>, Khmer at /km/blog/<slug>. */
export const englishArticlePath = (slug: string) => `/blog/${slug}`
export const khmerArticlePath = (slug: string) => khmerPath(englishArticlePath(slug))

const KHMER_PREFIX = /^\/km(?=\/|$)/

/** True on a Khmer address (/km, /km/...): the page itself is written in Khmer, whatever language the menus are in. */
export const isKhmerAddress = (pathname: string | null | undefined): boolean => Boolean(pathname && KHMER_PREFIX.test(pathname))

/** The English address of the same page: "/km/blog/x" -> "/blog/x", "/km" -> "/". Other addresses are returned unchanged. */
export const withoutKhmerPrefix = (pathname: string): string => (pathname === '/km' ? '/' : pathname.replace(KHMER_PREFIX, ''))

/**
 * The hreflang pair BOTH versions of a page declare, which tells a search engine they are one page in two languages
 * (not two answers to the same question). English is also what every other language gets.
 */
export const pageLanguages = (path: string) => ({ en: path, km: khmerPath(path), 'x-default': path })
export const articleLanguages = (slug: string) => pageLanguages(englishArticlePath(slug))
