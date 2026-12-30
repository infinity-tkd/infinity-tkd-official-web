import type { MetadataRoute } from 'next'
import { libraryItems, libraryCategoriesMeta } from '@/data/library'
import { siteSettings } from '@/config/siteSettings'
import { newsItems } from '@/data/news'
import { coachFaculty } from '@/data/coaches'
import { athleteSpotlights } from '@/data/students'
import { BRANCH_PAGES } from '@/data/branchPages'
import { PROGRAM_IDS, programPath } from '@/data/programs'
import { getAllPostMetas, getCategories } from '@/lib/blog'
import { hasKhmerPage, khmerPath, pageLanguages } from '@/lib/khmerAddress'
import { isThinCategory, isThinCommunity, isThinNews } from '@/lib/indexing'
import { articleSitemapEntries } from '@/lib/khmerPostParse'
import { getListedKhmerPosts } from '@/lib/khmerPosts'

type Entry = MetadataRoute.Sitemap[number]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteSettings.brand.canonicalDomain
  const entry = (path: string, priority: number, changeFrequency: Entry['changeFrequency'], lastModified?: string): Entry => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
    // Only declare a modification date when we genuinely know it (blog posts).
    // A blanket `new Date()` would tell crawlers every page changed at every build.
    ...(lastModified ? { lastModified } : {}),
  })

  /** A page with a Khmer address gets one line per language, and both lines name both addresses. */
  const inBothLanguages = (english: Entry): Entry[] => {
    const path = english.url.slice(baseUrl.length) || '/'
    if (!hasKhmerPage(path)) return [english]
    const url = (address: string) => (address === '/' ? baseUrl : `${baseUrl}${address}`)
    const languages = Object.fromEntries(Object.entries(pageLanguages(path)).map(([language, address]) => [language, url(address)]))
    return [
      { ...english, alternates: { languages } },
      { ...english, url: url(khmerPath(path)), alternates: { languages } },
    ]
  }

  const posts = getAllPostMetas()
  const latestPostDate = posts[0]?.updated ?? posts[0]?.date

  // Core marketing and institutional routes
  const staticRoutes: Entry[] = [
    entry('', 1.0, 'weekly'),
    entry('/about', 0.9, 'monthly'),
    entry('/about/facts', 0.6, 'monthly'),
    entry('/academy', 0.9, 'monthly'),
    entry('/belt-journey', 0.85, 'monthly'),
    entry('/library', 0.95, 'weekly'),
    entry('/locations', 0.85, 'monthly'),
    entry('/pricing', 0.85, 'monthly'),
    entry('/faq', 0.8, 'monthly'),
    entry('/achievements', 0.8, 'monthly'),
    entry('/collaborations', 0.8, 'monthly'),
    // Listed once a coach or student profile is on the page (lib/indexing.ts).
    ...(isThinCommunity(coachFaculty.length + athleteSpotlights.length) ? [] : [entry('/community', 0.75, 'monthly')]),
    entry('/incubator', 0.7, 'monthly'),
    entry('/join-team', 0.7, 'monthly'),
    entry('/free-class', 0.9, 'monthly'),
    entry('/contact', 0.7, 'yearly'),
    entry('/charts', 0.6, 'monthly'),
    entry('/korean-name', 0.5, 'yearly'),
    entry('/blog', 0.85, 'weekly', latestPostDate),
    // Listed once there is an announcement (lib/indexing.ts), with the newest one's date.
    ...(isThinNews(newsItems.length) ? [] : [entry('/news', 0.7, 'weekly', newsItems[0]?.date)]),
    entry('/safeguarding', 0.6, 'yearly'),
    entry('/anti-doping', 0.6, 'yearly'),
    entry('/equality', 0.6, 'yearly'),
    entry('/privacy', 0.5, 'yearly'),
    entry('/terms', 0.5, 'yearly'),
  ]

  const blogCategoryRoutes = getCategories()
    .filter((category) => !isThinCategory(posts.filter((post) => post.categorySlug === category.slug).length))
    .map((category) => entry(`/blog/category/${category.slug}`, 0.6, 'weekly'))
  // Each article, and its Khmer version where one is published.
  const blogPostRoutes = articleSitemapEntries(baseUrl, posts, getListedKhmerPosts())
  const branchRoutes = Object.values(BRANCH_PAGES).map((path) => entry(path, 0.85, 'monthly'))
  const programRoutes = PROGRAM_IDS.map((id) => entry(programPath(id), 0.85, 'monthly'))

  // Discipline hubs and technique dossiers
  const categoryRoutes = libraryCategoriesMeta.map((category) => entry(`/library/${category.id}`, 0.85, 'monthly'))
  const techniqueRoutes = libraryItems.map((item) => entry(`/library/${item.category}/${item.slug}`, 0.75, 'yearly'))

  return [...[...staticRoutes, ...branchRoutes, ...programRoutes].flatMap(inBothLanguages), ...blogCategoryRoutes, ...blogPostRoutes, ...categoryRoutes, ...techniqueRoutes]
}
