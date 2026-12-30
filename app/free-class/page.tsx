import { FreeClassPage } from '@/components/free-class/FreeClassPage'
import { closedDays } from '@/data/closedDays'
import { FIRST_CLASS_ARTICLE } from '@/data/dojangVisit'
import { membership } from '@/data/pricing'
import { closedAhead, todayInPhnomPenh } from '@/lib/closedDays'
import { englishArticlePath } from '@/lib/khmerAddress'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd, jsonLdString } from '@/lib/structuredData'

export const metadata = pageMetadata({
  title: 'Free Taekwondo Class in Phnom Penh',
  description:
    'Book a free first Taekwondo class in Phnom Penh, for children from age 4, teenagers and adults. Pick a dojang, a day and a time. No uniform needed.',
  path: '/free-class',
  keywords: ['free Taekwondo class Phnom Penh', 'Taekwondo trial class', 'kids Taekwondo trial Phnom Penh', 'Taekwondo for beginners'],
})

/** Booking a free class: where every "free class" button on the site leads (config/navigation.ts). */
export default function Page() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Free Class', path: '/free-class' },
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }} />
      <FreeClassPage classesPerWeek={membership.classesPerWeek} closed={closedAhead(closedDays, todayInPhnomPenh())} firstClassHref={englishArticlePath(FIRST_CLASS_ARTICLE)} />
    </>
  )
}
