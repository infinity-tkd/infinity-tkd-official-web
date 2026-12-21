/**
 * Site navigation: the single source for the desktop menu, the mobile drawer and the footer.
 *
 * To add a page to the menus, add one entry here. Labels are functions of the active
 * translation dictionary, so they follow the visitor's selected language.
 */

import {
  Award,
  Briefcase,
  CircleHelp,
  CreditCard,
  Dumbbell,
  Milestone,
  GraduationCap,
  HeartHandshake,
  Info,
  Lightbulb,
  MapPin,
  Megaphone,
  Newspaper,
  ShoppingBag,
  Smile,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { Translations } from '@/data/translations'
import { withoutKhmerPrefix } from '@/lib/khmerAddress'

type Label = (t: Translations) => string

export interface NavItem {
  href: string
  label: Label
  /** Short helper line shown under the label in dropdown menus (currently English-only). */
  description: string
  icon: LucideIcon
}

export interface NavGroup {
  id: 'academy' | 'library' | 'community' | 'achievements' | 'about'
  href: string
  label: Label
  /** `mega` groups render a custom panel (the library discipline grid); items are still used on mobile. */
  kind: 'dropdown' | 'mega'
  items: NavItem[]
}

/**
 * The whole menu, with every page linked. The site shows `getNavGroups(...)` instead, which leaves the
 * Coaches & Students page out while it has nobody to show.
 */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'academy',
    href: '/academy',
    label: (t) => t.nav.academy,
    kind: 'dropdown',
    items: [
      {
        href: '/academy',
        label: (t) => t.footer.syllabus,
        description: 'Age divisions, belts & weekly class formats',
        icon: GraduationCap,
      },
      // The two program pages (data/programs.ts). Short descriptions keep this menu short enough for a laptop screen.
      {
        href: '/programs/kids-taekwondo',
        label: (t) => t.footer.kidsProgram,
        description: 'Classes for children, by age group',
        icon: Smile,
      },
      {
        href: '/programs/adult-taekwondo',
        label: (t) => t.footer.adultProgram,
        description: 'Adult classes, beginners welcome',
        icon: Dumbbell,
      },
      {
        href: '/belt-journey',
        label: (t) => t.footer.beltJourney,
        description: 'White belt to 2nd Dan: forms and training at every rank',
        icon: Milestone,
      },
      {
        href: '/pricing',
        label: (t) => t.footer.pricing,
        description: 'Registration, monthly price & free months',
        icon: CreditCard,
      },
      {
        href: '/incubator',
        label: (t) => t.footer.incubator,
        description: 'Cadet research & martial leadership grants',
        icon: Lightbulb,
      },
      {
        href: '/contact?subject=pro-shop',
        label: (t) => t.footer.store,
        description: 'Official doboks, belts & training equipment',
        icon: ShoppingBag,
      },
    ],
  },
  {
    id: 'library',
    href: '/library',
    label: (t) => t.nav.library,
    kind: 'mega',
    items: [],
  },
  {
    id: 'community',
    href: '/community',
    label: (t) => t.nav.community,
    kind: 'dropdown',
    items: [
      {
        href: '/community',
        label: (t) => t.footer.community,
        description: 'Our coaches and students',
        icon: Users,
      },
      {
        href: '/achievements',
        label: (t) => t.footer.achievements,
        description: 'Medals and awards won by our athletes',
        icon: Award,
      },
      {
        href: '/join-team',
        label: (t) => t.footer.coachingCareers,
        description: 'Instructor careers & assistant internships',
        icon: Briefcase,
      },
    ],
  },
  {
    id: 'about',
    href: '/about',
    label: (t) => t.nav.about,
    kind: 'dropdown',
    items: [
      {
        href: '/about',
        label: (t) => t.footer.philosophy,
        description: 'Founding journey, values & core tenets',
        icon: Info,
      },
      {
        href: '/collaborations',
        label: (t) => t.footer.collaborations,
        description: 'World Taekwondo, Kukkiwon & academic alliances',
        icon: HeartHandshake,
      },
      {
        href: '/locations',
        label: (t) => t.footer.branchesLink,
        description: 'Facility specifications, schedules & interactive maps',
        icon: MapPin,
      },
      {
        href: '/faq',
        label: (t) => t.footer.faq,
        description: 'Ages, safety and trying a free class',
        icon: CircleHelp,
      },
      {
        href: '/news',
        label: (t) => t.footer.news,
        description: 'Gradings, events & announcements from the dojang',
        icon: Megaphone,
      },
      {
        href: '/blog',
        label: (t) => t.footer.blog,
        description: 'Articles, training guides & master perspectives',
        icon: Newspaper,
      },
    ],
  },
]

/**
 * The menu groups to show. The Coaches & Students page (/community) is linked only when it has someone to show:
 * `app/layout.tsx` decides with `isThinCommunity`, the rule that also keeps the page out of the sitemap and asks search
 * engines to skip it. Until then its group is called "Achievements" and holds the other pages, so no link leads to a
 * page that says "Profiles coming soon". The link comes back by itself when the first coach or student is published.
 */
export function getNavGroups(communityLinked: boolean): NavGroup[] {
  if (communityLinked) return NAV_GROUPS
  return NAV_GROUPS.map(
    (group): NavGroup =>
      group.id === 'community'
        ? {
            ...group,
            id: 'achievements',
            href: '/achievements',
            label: (t) => t.nav.achievements,
            items: group.items.filter((item) => item.href !== '/community'),
          }
        : group
  )
}

/** Strips any query/hash so `/contact?subject=x` can be compared with a pathname. */
function pathOf(href: string): string {
  return href.split(/[?#]/)[0]
}

export function isPathActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false
  const target = pathOf(href)
  if (target === '/') return pathname === '/'
  // A Khmer article (/km/blog/...) belongs to the same menu entry as the English one.
  const current = withoutKhmerPrefix(pathname)
  return current === target || current.startsWith(`${target}/`)
}

export function isGroupActive(pathname: string | null, group: NavGroup): boolean {
  if (group.kind === 'mega') return isPathActive(pathname, group.href)
  return group.items.some((item) => isPathActive(pathname, item.href))
}

/**
 * `prefetch` value for links in the site chrome (header, bottom bar, footer), which are on every page.
 * Library pages ship the technique dataset (~230 KB compressed), and Next.js would otherwise
 * prefetch it on every page view because a "Library" link is always visible. Library links load
 * on click instead; every other link keeps the default prefetching.
 */
export function prefetchFor(href: string): false | undefined {
  const path = pathOf(href)
  return path === '/library' || path.startsWith('/library/') ? false : undefined
}

/* -------------------------------------------------------------------------------------------
 * Footer
 * ----------------------------------------------------------------------------------------- */

export interface FooterLink {
  href: string
  label: Label
  icon?: LucideIcon
}

export interface FooterColumn {
  title: Label
  /** Spans the full width on tablet to balance the grid. */
  wide?: boolean
  links: FooterLink[]
}

/** Every footer link. The site shows `getFooterColumns(...)`, which leaves the Coaches & Students link out (see `getNavGroups`). */
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: (t) => t.footer.colAcademy,
    links: [
      { href: '/academy', label: (t) => t.footer.syllabus },
      { href: '/programs/kids-taekwondo', label: (t) => t.footer.kidsProgram },
      { href: '/programs/adult-taekwondo', label: (t) => t.footer.adultProgram },
      { href: '/library', label: (t) => t.nav.library },
      { href: '/pricing', label: (t) => t.footer.pricing },
      { href: '/faq', label: (t) => t.footer.faq },
      { href: '/incubator', label: (t) => t.footer.incubator },
      { href: '/blog', label: (t) => t.footer.blog },
    ],
  },
  {
    title: (t) => t.footer.colBranches,
    links: [
      { href: '/about', label: (t) => t.footer.philosophy },
      { href: '/about/facts', label: (t) => t.footer.facts },
      { href: '/community', label: (t) => t.footer.community },
      { href: '/achievements', label: (t) => t.footer.achievements },
      { href: '/news', label: (t) => t.footer.news },
      { href: '/collaborations', label: (t) => t.footer.collaborations },
      { href: '/locations', label: (t) => t.footer.branchesLink },
      { href: '/join-team', label: (t) => t.footer.coachingCareers },
    ],
  },
  {
    title: (t) => t.footer.colLegal,
    wide: true,
    links: [
      { href: '/safeguarding', label: (t) => t.footer.safeguarding },
      { href: '/anti-doping', label: (t) => t.footer.antiDoping },
      { href: '/equality', label: (t) => t.footer.equality },
      { href: '/privacy', label: (t) => t.footer.privacy },
      { href: '/terms', label: (t) => t.footer.terms },
    ],
  },
]

/** The footer columns to show: without the Coaches & Students link until that page has someone to show. */
export function getFooterColumns(communityLinked: boolean): FooterColumn[] {
  if (communityLinked) return FOOTER_COLUMNS
  return FOOTER_COLUMNS.map((column) => ({
    ...column,
    links: column.links.filter((link) => link.href !== '/community'),
  }))
}

/** Direct-message channels shown beside the social icons. */
export const MESSAGING_LINKS = {
  whatsapp:
    'https://wa.me/85512220124?text=Hello%20Infinity%20Taekwondo%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20free%20trial%20class.',
  telegram: 'https://t.me/infinity_taekwondo',
} as const

/** The Telegram username behind MESSAGING_LINKS.telegram, for text such as "message us on Telegram @...". */
export const TELEGRAM_HANDLE = '@infinity_taekwondo'
