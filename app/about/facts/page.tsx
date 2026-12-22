import { FactsClient } from '@/components/about/FactsClient'
import { BELT_NAMES } from '@/lib/beltNames'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd, jsonLdString } from '@/lib/structuredData'

export const metadata = pageMetadata({
  title: 'Academy Facts: Founders, Branches & Hours',
  titleCandidates: ['Infinity Taekwondo Facts: Founders, Branches & Hours'],
  description:
    'Checked facts about Infinity Taekwondo in Phnom Penh: founding date, founders and their 2023 SEA Games medals, both dojangs, class hours and contacts.',
  path: '/about/facts',
  keywords: ['Infinity Taekwondo facts', 'Keo Moni Taekwondo', 'Chon Sovan Taekwondo', '2023 SEA Games freestyle poomsae Cambodia'],
})

export default function FactsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Facts', path: '/about/facts' },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }} />
      <FactsClient beltNames={BELT_NAMES} />
    </>
  )
}
