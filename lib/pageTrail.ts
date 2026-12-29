/**
 * Where each English page sits on the site, as search engines show it above a result: "Home > About > Fact Sheet".
 * Pages made from data (articles, techniques, programmes, dojangs) build their own; the Khmer pages have theirs in
 * lib/khmerPages.ts.
 */
import { buildBreadcrumbJsonLd, type Crumb } from '@/lib/structuredData'

export const PAGE_NAMES = {
  '/about': 'About',
  '/academy': 'Academy',
  '/achievements': 'Achievements',
  '/anti-doping': 'Anti-Doping',
  '/blog': 'Blog',
  '/collaborations': 'Partners',
  '/community': 'Coaches',
  '/contact': 'Contact',
  '/equality': 'Equality & Inclusion',
  '/incubator': 'Student Projects',
  '/join-team': 'Coach Jobs',
  '/locations': 'Locations',
  '/pricing': 'Prices',
  '/privacy': 'Privacy',
  '/safeguarding': 'Child Protection',
  '/terms': 'Terms',
} as const

export type TrailPage = keyof typeof PAGE_NAMES

/** Home, the page, and anything below it: `pageTrail('/blog', { name: 'Children & Family', path: '/blog/category/...' })`. */
export function pageTrail(path: TrailPage, ...below: Crumb[]) {
  return buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: PAGE_NAMES[path], path }, ...below])
}
