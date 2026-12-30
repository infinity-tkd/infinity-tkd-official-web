import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BRANCH_PAGES, type BranchPageId } from '@/data/branchPages'
import { closedDays } from '@/data/closedDays'
import { coachFaculty } from '@/data/coaches'
import { englishOnly } from '@/data/contentWords'
import { FIRST_CLASS_ARTICLE } from '@/data/dojangVisit'
import { dojangBranches } from '@/data/locations'
import { membership } from '@/data/pricing'
import { BranchPageClient } from '@/components/locations/BranchPageClient'
import { closedAhead, todayInPhnomPenh } from '@/lib/closedDays'
import { englishArticlePath } from '@/lib/khmerAddress'
import { reviewHrefOf } from '@/lib/reviews'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd, jsonLdString } from '@/lib/structuredData'

/** Search title and description of each branch page. The words visitors read are in BranchPageClient. */
const SEO: Record<BranchPageId, { title: string; titleInResults: string; description: string; keywords: string[]; crumb: string }> = {
  'kouk-khleang-branch': {
    title: 'Taekwondo in Sen Sok (Kouk Khleang)',
    titleInResults: 'Taekwondo in Sen Sok (Kouk Khleang) | Infinity Taekwondo',
    description:
      "Infinity Taekwondo's Sen Sok dojang in Kouk Khleang, open Tuesday to Sunday. Kids, teen and adult classes; free trial. Address, map and timetable.",
    keywords: ['Taekwondo Sen Sok', 'Taekwondo Kouk Khleang', 'kids martial arts Sen Sok'],
    crumb: 'Sen Sok (Kouk Khleang)',
  },
  'olympic-branch': {
    title: 'Taekwondo at Olympic Stadium, Phnom Penh',
    titleInResults: 'Taekwondo at Olympic Stadium, Phnom Penh',
    description:
      'Infinity Taekwondo at the National Olympic Stadium, Phnom Penh: Saturday and Sunday morning classes. Free first class, address, map and timetable.',
    keywords: ['Taekwondo Olympic Stadium Phnom Penh', 'Taekwondo 7 Makara', 'weekend Taekwondo class Phnom Penh'],
    crumb: 'Olympic Stadium',
  },
}

const pages = Object.entries(BRANCH_PAGES) as [BranchPageId, string][]
const slugOf = (path: string) => path.split('/').pop() as string

/** The branch behind an address such as /locations/olympic-stadium. */
function findBranch(slug: string) {
  const match = pages.find(([, path]) => slugOf(path) === slug)
  if (!match) return null
  const [id, path] = match
  const branch = dojangBranches.find((b) => b.id === id)
  return branch ? { id, path, branch } : null
}

// Only the two branches exist: any other address is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return pages.map(([, path]) => ({ branch: slugOf(path) }))
}

export async function generateMetadata({ params }: { params: Promise<{ branch: string }> }): Promise<Metadata> {
  const found = findBranch((await params).branch)
  if (!found) return { title: 'Branch not found' }
  const seo = SEO[found.id]
  return pageMetadata({
    title: seo.title,
    titleCandidates: [seo.titleInResults],
    description: seo.description,
    path: found.path,
    keywords: seo.keywords,
  })
}

export default async function BranchPage({ params }: { params: Promise<{ branch: string }> }) {
  const found = findBranch((await params).branch)
  if (!found) notFound()

  // The branch itself (address, hours, map) is in the site-wide graph; this adds where the page sits.
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations' },
    { name: SEO[found.id].crumb, path: found.path },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }} />
      <BranchPageClient
        branchId={found.id}
        classesPerWeek={membership.classesPerWeek}
        firstClassHref={englishArticlePath(FIRST_CLASS_ARTICLE)}
        closed={closedAhead(closedDays, todayInPhnomPenh(), found.id)}
        builtOn={todayInPhnomPenh()}
        team={englishOnly(coachFaculty)}
        reviewHref={reviewHrefOf(found.id)}
      />
    </>
  )
}
