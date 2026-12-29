import LocationsPage from '@/components/locations/LocationsPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'

/** The page itself is in components/locations/LocationsPage.tsx; the Khmer address shows the same one. */
export default function Page() {
  return (
    <>
      <JsonLd data={[pageTrail('/locations')]} />
      <LocationsPage />
    </>
  )
}
