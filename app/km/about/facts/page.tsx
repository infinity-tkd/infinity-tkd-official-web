import { FactsClient } from '@/components/about/FactsClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { BELT_NAMES } from '@/lib/beltNames'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /about/facts in Khmer. */

export const metadata = khmerMetadata('/about/facts')

export default function KhmerFactsPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/about/facts')]} />
      <FactsClient beltNames={BELT_NAMES} />
    </>
  )
}
