import IncubatorPage from '@/app/incubator/page'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /incubator in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/incubator')

export default function KhmerIncubatorPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/incubator')]} />
      <IncubatorPage />
    </>
  )
}
