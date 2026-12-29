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

/** Every "free trial" button: the booking page (app/free-class). freeClassHref() in lib/freeClass.ts adds a dojang, day or age. */
export const FREE_TRIAL_HREF = '/free-class'

export interface NavItem {
  href: string
  label: Label
  /** Short helper line shown under the label in dropdown menus. Its Khmer is in data/khmer/site.ts. */
  description: string
  icon: LucideIcon
}

export interface NavGroup {
  id: 'academy' | 'pricing' | 'library' | 'community' | 'achievements' | 'about'
  href: string
  label: Label
  /** `mega` groups render a custom panel (the library discipline grid); a `link` is a plain title with no panel. */
  kind: 'dropdown' | 'mega' | 'link'
  items: NavItem[]
}

/**
 * The whole menu, with every page linked. The site shows `getNavGroups(...)` instead, which leaves out the pages
 * that have nothing to show yet (Coaches & Students, News).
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
        description: 'Courses, belts and the class timetable',
        icon: GraduationCap,
      },
      // The two program pages (data/programs.ts). Short descriptions keep this menu short enough for a laptop screen.
      {
        href: '/programs/kids-taekwondo',
        label: (t) => t.footer.kidsProgram,
        description: 'Classes for children from age 4',
        icon: Smile,
      },
      {
        href: '/programs/teen-taekwondo',
        label: (t) => t.footer.teenProgram,
        description: 'Classes for ages 12 to 17',
        icon: Users,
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
        href: '/incubator',
        label: (t) => t.footer.incubator,
        description: 'Share an idea and plan it with a coach',
        icon: Lightbulb,
      },
      {
        href: '/contact?subject=pro-shop',
        label: (t) => t.footer.store,
        description: 'Doboks, belts and training equipment',
        icon: ShoppingBag,
      },
    ],
  },
  // A title of its own: the price is the question parents ask first.
  { id: 'pricing', href: '/pricing', label: (t) => t.nav.pricing, kind: 'link', items: [] },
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
        description: 'Teach Taekwondo with us',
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
        description: 'Our story, values and the five tenets',
        icon: Info,
      },
      {
        href: '/collaborations',
        label: (t) => t.footer.collaborations,
        description: 'Who we follow and who we work with',
        icon: HeartHandshake,
      },
      {
        href: '/locations',
        label: (t) => t.footer.branchesLink,
        description: 'Addresses, class times and maps',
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
        description: 'Belt tests, events and announcements',
        icon: Megaphone,
      },
      {
        href: '/blog',
        label: (t) => t.footer.blog,
        description: 'Articles and training guides',
        icon: Newspaper,
      },
    ],
  },
]

/** Which of the pages that can be empty have something to show (app/layout.tsx decides, with lib/indexing.ts). */
export interface LinkedPages {
  /** Coaches & Students has at least one profile. */
  community: boolean
  /** Those profiles are all coaches: no student is published yet, so the links say "Coaches". */
  onlyCoaches?: boolean
  /** News has at least one announcement. */
  news: boolean
}

/**
 * The menu groups to show. The Coaches & Students page (/community) is linked only when it has someone to show:
 * `app/layout.tsx` decides with `isThinCommunity`, the rule that also keeps the page out of the sitemap and asks search
 * engines to skip it. Until then its group is called "Achievements" and holds the other pages, so no link leads to a
 * page that says "Profiles coming soon". The link comes back by itself when the first coach or student is published.
 * While it shows only coaches, its links say "Coaches", so nobody looks for students there.
 * News follows the same rule with `isThinNews`: linked from the first announcement on.
 */
export function getNavGroups(linked: LinkedPages): NavGroup[] {
  if (linked.community && linked.news && !linked.onlyCoaches) return NAV_GROUPS
  return NAV_GROUPS.map((group): NavGroup => {
    if (group.id === 'community' && !linked.community) {
      return {
        ...group,
        id: 'achievements',
        href: '/achievements',
        label: (t) => t.nav.achievements,
        items: group.items.filter((item) => item.href !== '/community'),
      }
    }
    if (group.id === 'community' && linked.onlyCoaches) {
      return {
        ...group,
        label: (t) => t.community.tabCoaches,
        items: group.items.map((item) => (item.href === '/community' ? { ...item, label: (t) => t.community.tabCoaches, description: 'The people who teach here' } : item)),
      }
    }
    if (group.id === 'about' && !linked.news) return { ...group, items: group.items.filter((item) => item.href !== '/news') }
    return group
  })
}

/** Strips any query/hash so `/contact?subject=x` can be compared with a pathname. */
function pathOf(href: string): string {
  return href.split(/[?#]/)[0]
}

export function isPathActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false
  const target = pathOf(href)
  // A Khmer address (/km/...) belongs to the same menu entry as the English one.
  const current = withoutKhmerPrefix(pathname)
  if (target === '/') return current === '/'
  return current === target || current.startsWith(`${target}/`)
}

export function isGroupActive(pathname: string | null, group: NavGroup): boolean {
  if (group.kind !== 'dropdown') return isPathActive(pathname, group.href)
  // A link with a query (Uniforms & Gear opens the contact form) does not make its menu the one for that page.
  return group.items.some((item) => !item.href.includes('?') && isPathActive(pathname, item.href))
}

/**
 * `prefetch` value for a link. Library pages carry their lessons and a big explorer, and Next.js would otherwise fetch
 * them on every page view because a "Library" link is always visible. Those wait until the visitor means it
 * (components/ui/SiteLink.tsx); every other link keeps the default prefetching.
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

/** Every footer link. The site shows `getFooterColumns(...)`, which leaves out pages with nothing to show (see `getNavGroups`). */
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: (t) => t.footer.colAcademy,
    links: [
      { href: '/academy', label: (t) => t.footer.syllabus },
      { href: '/programs/kids-taekwondo', label: (t) => t.footer.kidsProgram },
      { href: '/programs/teen-taekwondo', label: (t) => t.footer.teenProgram },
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

/** The footer columns to show: without Coaches & Students, or News, until that page has something to show. */
export function getFooterColumns(linked: LinkedPages): FooterColumn[] {
  if (linked.community && linked.news && !linked.onlyCoaches) return FOOTER_COLUMNS
  return FOOTER_COLUMNS.map((column) => ({
    ...column,
    links: column.links
      .filter((link) => (link.href !== '/community' || linked.community) && (link.href !== '/news' || linked.news))
      .map((link) => (link.href === '/community' && linked.onlyCoaches ? { ...link, label: (t) => t.community.tabCoaches } : link)),
  }))
}

/** Direct-message channels shown beside the social icons. */
export const MESSAGING_LINKS = {
  whatsapp:
    'https://wa.me/85512220124?text=Hello%20Infinity%20Taekwondo%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20free%20trial%20class.',
  telegram: 'https://t.me/infinity_taekwondo',
} as const

/** Opens a chat with the academy in which `text` is already written. The visitor reads it and presses send. */
export function chatLink(app: keyof typeof MESSAGING_LINKS, text: string): string {
  return `${MESSAGING_LINKS[app].split('?')[0]}?text=${encodeURIComponent(text)}`
}

/** The Telegram username behind MESSAGING_LINKS.telegram, for text such as "message us on Telegram @...". */
export const TELEGRAM_HANDLE = '@infinity_taekwondo'
