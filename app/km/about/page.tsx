import AboutPage from '@/components/about/AboutPage'
import { aboutFacts } from '@/lib/aboutFacts'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /about in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/about')

export default function KhmerAboutPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/about')]} />
      <AboutPage {...aboutFacts} />
    </>
  )
}
