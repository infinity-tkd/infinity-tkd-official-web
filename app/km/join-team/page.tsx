import JoinTeamPage from '@/app/join-team/page'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /join-team in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/join-team')

export default function KhmerJoinTeamPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/join-team')]} />
      <JoinTeamPage />
    </>
  )
}
