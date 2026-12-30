import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BranchPageClient } from '@/components/locations/BranchPageClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { BRANCH_PAGES, type BranchPageId } from '@/data/branchPages'
import { closedDays } from '@/data/closedDays'
import { coachFaculty } from '@/data/coaches'
import { englishOnly } from '@/data/contentWords'
import { FIRST_CLASS_ARTICLE } from '@/data/dojangVisit'
import { membership } from '@/data/pricing'
import { closedAhead, todayInPhnomPenh } from '@/lib/closedDays'
import { englishArticlePath, hasKhmerPage, khmerArticlePath } from '@/lib/khmerAddress'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'
import { getKhmerPosts } from '@/lib/khmerPosts'
import { reviewHrefOf } from '@/lib/reviews'

/** The branch pages (/locations/olympic-stadium, ...) in Khmer. Any other address is a 404. */
export const dynamicParams = false

type Props = { params: Promise<{ branch: string }> }

const pages = (Object.entries(BRANCH_PAGES) as [BranchPageId, string][]).flatMap(([id, path]) => (hasKhmerPage(path) ? [{ id, path }] : []))
const slugOf = (path: string) => path.split('/').pop() as string
const findBranch = (slug: string) => pages.find(({ path }) => slugOf(path) === slug)

export function generateStaticParams() {
  return pages.map(({ path }) => ({ branch: slugOf(path) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = findBranch((await params).branch)
  return found ? khmerMetadata(found.path) : { title: 'Branch not found' }
}

export default async function KhmerBranchPage({ params }: Props) {
  const found = findBranch((await params).branch)
  if (!found) notFound()
  const inKhmer = getKhmerPosts().some((post) => post.slug === FIRST_CLASS_ARTICLE)
  return (
    <>
      <JsonLd data={[khmerBreadcrumb(found.path)]} />
      <BranchPageClient
        branchId={found.id}
        classesPerWeek={membership.classesPerWeek}
        firstClassHref={inKhmer ? khmerArticlePath(FIRST_CLASS_ARTICLE) : englishArticlePath(FIRST_CLASS_ARTICLE)}
        closed={closedAhead(closedDays, todayInPhnomPenh(), found.id)}
        builtOn={todayInPhnomPenh()}
        team={englishOnly(coachFaculty)}
        reviewHref={reviewHrefOf(found.id)}
      />
    </>
  )
}
