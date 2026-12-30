/**
 * schema.org JSON-LD builders. Kept out of the layout so the root layout stays readable and
 * page-level builders (blog articles, breadcrumbs) share the same organization identity.
 */

import { siteSettings } from '@/config/siteSettings'
import { dojangBranches } from '@/data/locations'
import { BRANCH_PAGES } from '@/data/branchPages'
import { closedDays } from '@/data/closedDays'
import type { CoachProfile } from '@/data/coaches'
import { closedAhead, todayInPhnomPenh } from '@/lib/closedDays'
import { openingHoursFor } from '@/lib/openingHours'
import type { MembershipPrices } from '@/lib/membership'
import { SHARE_IMAGE } from '@/lib/seo'

const SITE_URL = siteSettings.brand.canonicalDomain
const ORG_ID = `${SITE_URL}/#organization`
const PRIMARY_PHONE = '+855 12 220 124' // E.164-style form of siteSettings.contact.hotlinePhone

/**
 * Cambodia's six-digit postal codes, one per sangkat, as listed on cambodiapostalcode.com, which names the ministry's Prakas
 * No. 77 of 30 December 2025 as its source (looked up on 29 December 2026; the Prakas itself was not read).
 * Google Maps shows 120806 for Kouk Khleang too. For the stadium it still shows 12253, the older code of the same sangkat.
 */
const POSTAL_CODES = {
  'kouk-khleang-branch': '120806', // Sangkat Kouk Khleang
  'olympic-branch': '120307', // Sangkat Veal Vong
} as const

/** The headquarters (Kouk Khleang), also the organization's own address. */
const HQ_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Kouk Khleang, Sen Sok',
  addressLocality: 'Phnom Penh',
  addressRegion: 'Khan Sen Sok',
  postalCode: POSTAL_CODES['kouk-khleang-branch'],
  addressCountry: 'KH',
}

/**
 * Where each dojang's pin stands on Google Maps (the owner confirmed the Kouk Khleang one on 29 December 2026). In a long
 * Google Maps address the pin is the pair after "!3d" and "!4d". The pair after "@", and the "!2d" in an embedded map, is
 * only the middle of the screen: here that is about 280 metres to the west.
 */
export const MAP_PINS = {
  'kouk-khleang-branch': { latitude: 11.5769319, longitude: 104.8613853 },
  'olympic-branch': { latitude: 11.5562607, longitude: 104.9115537 },
} as const

/**
 * Opening hours from a branch's class timetable in data/locations.ts (see lib/openingHours.ts), and the days it is closed
 * (content/closed-days.json) the way Google asks for them: that date, from 00:00 to 00:00.
 */
function branchHours(id: string) {
  const branch = dojangBranches.find((b) => b.id === id)
  if (!branch) throw new Error(`data/locations.ts has no branch "${id}"`)
  const closed = closedAhead(closedDays, todayInPhnomPenh(), id).map(({ date }) => ({
    '@type': 'OpeningHoursSpecification',
    opens: '00:00',
    closes: '00:00',
    validFrom: date,
    validThrough: date,
  }))
  return [...openingHoursFor(branch), ...closed]
}

/**
 * The founders' results at the 2023 SEA Games (Phnom Penh), as listed on Wikipedia's "Taekwondo at the 2023 SEA
 * Games". Only results that can be checked belong here: search engines and AI assistants repeat what this says.
 */
const SEA_GAMES_2023 = {
  menIndividualFreestyle: "Bronze medal, men's individual freestyle poomsae, 2023 SEA Games (Phnom Penh)",
  mixedTeamFreestyle: 'Bronze medal, mixed team freestyle poomsae (Cambodia), 2023 SEA Games (Phnom Penh)',
}

/** Site-wide graph: organization, both branches and the website entity. */
export function buildSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['SportsClub', 'EducationalOrganization'],
        '@id': ORG_ID,
        name: 'Infinity Taekwondo',
        slogan: siteSettings.brand.slogan,
        alternateName: ['Infinity Taekwondo Academy', 'Infinity TKD', '태권도 INFINITY', 'អុីនហ្វីនីធី តេក្វាន់ដូ', '无限跆拳道'],
        url: SITE_URL,
        // A square PNG: Google does not use an SVG favicon as an organization logo.
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/icons/icon-512.png`, width: 512, height: 512 },
        image: `${SITE_URL}${SHARE_IMAGE.url}`,
        description:
          'Infinity Taekwondo is a Taekwondo academy in Phnom Penh, Cambodia, founded in 2025 by Keo Moni and Chon Sovan, bronze medallists in freestyle poomsae at the 2023 SEA Games. It teaches Poomsae, freestyle Poomsae, kicking, self-defence and competition.',
        sport: 'Taekwondo',
        knowsAbout: [
          'Taekwondo',
          'Poomsae',
          'Taegeuk Poomsae',
          'Freestyle Poomsae',
          'Kukkiwon',
          'World Taekwondo',
          'Taekwondo belt ranks',
          'Taekwondo kicks',
          'Hosinsul self-defence',
          'Martial arts tricking',
          'Taekwondo science',
        ],
        areaServed: [
          { '@type': 'City', name: 'Phnom Penh' },
          { '@type': 'Country', name: 'Cambodia' },
        ],
        foundingDate: '2025-08-16',
        foundingLocation: { '@type': 'Place', name: 'Phnom Penh, Cambodia' },
        founder: [
          {
            '@type': 'Person',
            '@id': `${SITE_URL}/#keo-moni`,
            name: 'Keo Moni',
            jobTitle: 'Founder & CEO',
            nationality: { '@type': 'Country', name: 'Cambodia' },
            award: [SEA_GAMES_2023.menIndividualFreestyle, SEA_GAMES_2023.mixedTeamFreestyle],
          },
          {
            '@type': 'Person',
            '@id': `${SITE_URL}/#chon-sovan`,
            name: 'Chon Sovan',
            jobTitle: 'Co-Founder & Coach',
            nationality: { '@type': 'Country', name: 'Cambodia' },
            award: [SEA_GAMES_2023.mixedTeamFreestyle],
          },
        ],
        // The headquarters' address, and both branches (headquarters first).
        address: HQ_ADDRESS,
        location: [{ '@id': `${SITE_URL}/#kouk-khleang-branch` }, { '@id': `${SITE_URL}/#olympic-branch` }],
        telephone: PRIMARY_PHONE,
        email: siteSettings.contact.generalEmail,
        sameAs: siteSettings.socials.map((s) => s.url),
        priceRange: '$$',
      },
      {
        '@type': 'SportsActivityLocation',
        '@id': `${SITE_URL}/#kouk-khleang-branch`,
        name: 'Infinity Taekwondo - Kouk Khleang (Headquarters)',
        parentOrganization: { '@id': ORG_ID },
        url: `${SITE_URL}${BRANCH_PAGES['kouk-khleang-branch']}`,
        telephone: PRIMARY_PHONE,
        email: siteSettings.contact.generalEmail,
        address: HQ_ADDRESS,
        geo: { '@type': 'GeoCoordinates', ...MAP_PINS['kouk-khleang-branch'] },
        hasMap: siteSettings.contact.headquartersAddress.mapLocationUrl,
        openingHoursSpecification: branchHours('kouk-khleang-branch'),
      },
      {
        '@type': 'SportsActivityLocation',
        '@id': `${SITE_URL}/#olympic-branch`,
        name: 'Infinity Taekwondo - Olympic Stadium Branch',
        parentOrganization: { '@id': ORG_ID },
        url: `${SITE_URL}${BRANCH_PAGES['olympic-branch']}`,
        telephone: PRIMARY_PHONE,
        email: siteSettings.contact.generalEmail,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'National Olympic Stadium Complex, Charles de Gaulle Blvd',
          addressLocality: 'Phnom Penh',
          addressRegion: 'Khan 7 Makara',
          postalCode: POSTAL_CODES['olympic-branch'],
          addressCountry: 'KH',
        },
        geo: { '@type': 'GeoCoordinates', ...MAP_PINS['olympic-branch'] },
        hasMap: siteSettings.contact.olympicBranchAddress.mapLocationUrl,
        openingHoursSpecification: branchHours('olympic-branch'),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Infinity Taekwondo',
        alternateName: 'Infinity TKD',
        description:
          'Infinity Taekwondo: Taekwondo classes in Phnom Penh, Cambodia, and a free Taekwondo library of Poomsae, kicks, stances, self-defence, history and rules.',
        publisher: { '@id': ORG_ID },
        inLanguage: ['en', 'km', 'ko', 'zh'],
      },
    ],
  }
}

export interface ArticleJsonLdInput {
  title: string
  description: string
  path: string
  image?: string
  publishedAt: string
  updatedAt?: string
  /** The day our coach Chon Sovan read the article and agreed with it. */
  checkedByCoach?: string
  author: string
  /** The author is the academy itself rather than one person (the default author, see DEFAULT_AUTHOR). */
  authorIsTeam?: boolean
  section?: string
  keywords?: string[]
  /** The language the article is written in (default English). */
  lang?: 'en' | 'km'
  /** For a translation: the address of the article it translates. */
  translationOf?: string
  /** The sources the article names in its Sources list (lib/blogSources.ts). */
  sources?: { name: string; url: string }[]
}

/** BlogPosting schema for a single article page. */
export function buildArticleJsonLd(post: ArticleJsonLdInput) {
  const url = `${SITE_URL}${post.path}`
  // The academy is an organization, not a person: marking it as a Person tells search engines someone called "Infinity
  // Taekwondo" wrote the article.
  const author = post.authorIsTeam
    ? { '@type': 'Organization', '@id': ORG_ID, name: 'Infinity Taekwondo', url: SITE_URL }
    : { '@type': 'Person', name: post.author }
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    // "Reviewed by" belongs to the page, not to the article, in the schema.org words.
    mainEntityOfPage: post.checkedByCoach
      ? { '@type': 'WebPage', '@id': url, lastReviewed: post.checkedByCoach, reviewedBy: { '@type': 'Person', name: 'Chon Sovan', jobTitle: 'Co-Founder & Coach', worksFor: { '@id': ORG_ID } } }
      : url,
    image: post.image ? [post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`] : [`${SITE_URL}${SHARE_IMAGE.url}`],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author,
    publisher: { '@id': ORG_ID },
    about: { '@type': 'Thing', name: 'Taekwondo' },
    articleSection: post.section,
    keywords: post.keywords?.join(', '),
    inLanguage: post.lang ?? 'en',
    ...(post.sources?.length ? { citation: post.sources.map(({ name, url }) => ({ '@type': 'CreativeWork', name, url })) } : {}),
    ...(post.translationOf ? { translationOfWork: { '@type': 'BlogPosting', '@id': `${SITE_URL}${post.translationOf}#article` } } : {}),
  }
}

export interface Crumb {
  name: string
  path: string
}

export function buildBreadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  }
}

const absolute = (pathOrUrl: string) => (pathOrUrl.startsWith('http') ? pathOrUrl : `${SITE_URL}${pathOrUrl}`)

export interface CollectionJsonLdInput {
  name: string
  description: string
  path: string
  items: { name: string; path: string }[]
}

/** CollectionPage with its entries as an ordered list (library hub and discipline pages). */
export function buildCollectionJsonLd({ name, description, path, items }: CollectionJsonLdInput) {
  const url = absolute(path)
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name,
    description,
    url,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': ORG_ID },
    about: { '@type': 'Thing', name: 'Taekwondo' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absolute(item.path),
      })),
    },
  }
}

export interface TechniqueJsonLdInput {
  name: string
  alternateName?: string[]
  description: string
  path: string
  image?: string
  discipline: string
  level?: string
  keywords: string[]
  collectionPath: string
}

/** A library technique: an article that is also a learning resource about Taekwondo. */
export function buildTechniqueJsonLd(input: TechniqueJsonLdInput) {
  const url = absolute(input.path)
  return {
    '@context': 'https://schema.org',
    '@type': ['Article', 'LearningResource'],
    '@id': `${url}#technique`,
    headline: input.name,
    name: input.name,
    alternateName: input.alternateName?.filter(Boolean),
    description: input.description,
    url,
    mainEntityOfPage: url,
    image: [absolute(input.image ?? SHARE_IMAGE.url)],
    inLanguage: 'en',
    learningResourceType: `Taekwondo ${input.discipline} guide`,
    educationalLevel: input.level,
    teaches: input.name,
    about: [
      { '@type': 'Thing', name: 'Taekwondo' },
      { '@type': 'Thing', name: input.discipline },
    ],
    keywords: input.keywords.join(', '),
    isPartOf: { '@id': `${absolute(input.collectionPath)}#collection` },
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  }
}

export interface FaqItem {
  question: string
  answer: string
}

/**
 * FAQPage schema. Use it only for questions and answers that are written on the same page, word for word:
 * search engines and AI assistants compare the markup with what the visitor can read.
 */
export function buildFaqJsonLd(items: FaqItem[], path?: string, lang: 'en' | 'km' = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(path ? { '@id': `${absolute(path)}#faq`, url: absolute(path), inLanguage: lang } : {}),
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/**
 * What membership costs, as schema.org offers from the academy: the registration, the monthly price and each pay-ahead
 * deal. Use it only on the page that shows the same prices (/pricing).
 */
export function buildMembershipJsonLd({ registration, monthly, classesPerWeek, prepay, offerOpen }: MembershipPrices, path = '/pricing') {
  const url = absolute(path)
  const offer = (name: string, price: number, extra: object = {}) => ({
    '@type': 'Offer',
    name,
    price,
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url,
    ...extra,
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#membership`,
    name: 'Taekwondo membership in Phnom Penh',
    serviceType: 'Taekwondo classes',
    url,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'City', name: 'Phnom Penh' },
    offers: [
      offer(
        'New student registration',
        registration.now,
        offerOpen ? { description: 'Registration, a white Taekwondo uniform and the first month of training.' } : {}
      ),
      offer('Monthly membership, from the second month', monthly.now, {
        description: `${classesPerWeek} classes a week, for every age.`,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: monthly.now,
          priceCurrency: 'USD',
          unitCode: 'MON',
          unitText: 'month',
        },
      }),
      ...prepay.map((deal) =>
        offer(`${deal.totalMonths} months of training: pay for ${deal.paidMonths}, get ${deal.freeMonths} free`, deal.total)
      ),
    ],
  }
}

export interface CourseJsonLdInput {
  name: string
  description: string
  path: string
  /** Who the classes are for, in a few words ("Children", "Adults"). */
  audience: string
}

/** A group of classes at the academy, as a schema.org Course provided by the organization. */
export function buildCourseJsonLd({ name, description, path, audience }: CourseJsonLdInput) {
  const url = absolute(path)
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${url}#course`,
    name,
    description,
    url,
    inLanguage: 'en',
    teaches: 'Taekwondo',
    about: { '@type': 'Thing', name: 'Taekwondo' },
    audience: { '@type': 'Audience', audienceType: audience },
    provider: { '@type': 'Organization', '@id': ORG_ID, name: 'Infinity Taekwondo', url: SITE_URL },
  }
}

/** The founders have an entry in the site-wide graph; a coach who is a founder is the same person there. */
const FOUNDER_IDS = ['keo-moni', 'chon-sovan']

/** The coaches as the page shows them (/community): name, work, rank and photo, only what is written there. */
export function buildTeamJsonLd(coaches: Pick<CoachProfile, 'id' | 'name' | 'role' | 'danRank' | 'image'>[], path = '/community') {
  const url = absolute(path)
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${url}#coaches`,
    name: 'Coaches of Infinity Taekwondo',
    numberOfItems: coaches.length,
    itemListElement: coaches.map((coach, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Person',
        '@id': FOUNDER_IDS.includes(coach.id) ? `${SITE_URL}/#${coach.id}` : `${url}#${coach.id}`,
        name: coach.name,
        jobTitle: coach.role,
        image: absolute(coach.image),
        worksFor: { '@id': ORG_ID },
        ...(coach.danRank
          ? { hasCredential: { '@type': 'EducationalOccupationalCredential', name: `Taekwondo black belt, ${coach.danRank}`, credentialCategory: 'Taekwondo rank' } }
          : {}),
      },
    })),
  }
}

/** Serialises JSON-LD for a <script> tag, escaping `<` so content can never close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
