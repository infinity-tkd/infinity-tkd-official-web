import { CollaborationsPage } from '@/components/collaborations/CollaborationsPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /collaborations in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/collaborations')

export default function KhmerCollaborationsPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/collaborations')]} />
      <CollaborationsPage />
    </>
  )
}
