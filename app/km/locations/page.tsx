import LocationsPage from '@/components/locations/LocationsPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /locations in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/locations')

export default function KhmerLocationsPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/locations')]} />
      <LocationsPage />
    </>
  )
}
