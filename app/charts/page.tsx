import { ChartsPage } from '@/components/charts/ChartsPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { chartFiles } from '@/data/chartFiles'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd } from '@/lib/structuredData'

export const metadata = pageMetadata({
  title: 'Free Taekwondo Charts to Print: Belts & Taegeuk',
  description:
    'Free A4 Taekwondo charts to print and share: the belt order from white to 2nd Dan, and Taegeuk 1 to 8 with their signs and meanings. PDF and picture.',
  path: '/charts',
  keywords: ['Taekwondo belt order chart', 'Taegeuk 1 to 8 chart', 'free Taekwondo printable', 'Taekwondo chart PDF'],
})

export default function Page() {
  return (
    <>
      <JsonLd data={[buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Free charts', path: '/charts' }])]} />
      <ChartsPage files={chartFiles} />
    </>
  )
}