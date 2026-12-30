import { FreeClassPage } from '@/components/free-class/FreeClassPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { closedDays } from '@/data/closedDays'
import { FIRST_CLASS_ARTICLE } from '@/data/dojangVisit'
import { membership } from '@/data/pricing'
import { closedAhead, todayInPhnomPenh } from '@/lib/closedDays'
import { englishArticlePath, khmerArticlePath } from '@/lib/khmerAddress'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'
import { getKhmerPosts } from '@/lib/khmerPosts'

/** /free-class in Khmer. The page is the English one; its Khmer words are in data/freeClassCopy.ts. */

export const metadata = khmerMetadata('/free-class')

export default function KhmerFreeClassPage() {
  const inKhmer = getKhmerPosts().some((post) => post.slug === FIRST_CLASS_ARTICLE)
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/free-class')]} />
      <FreeClassPage classesPerWeek={membership.classesPerWeek} closed={closedAhead(closedDays, todayInPhnomPenh())} firstClassHref={inKhmer ? khmerArticlePath(FIRST_CLASS_ARTICLE) : englishArticlePath(FIRST_CLASS_ARTICLE)} />
    </>
  )
}
