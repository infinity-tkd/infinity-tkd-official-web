import AchievementsPage from '@/app/achievements/page'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /achievements in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/achievements')

export default function KhmerAchievementsPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/achievements')]} />
      <AchievementsPage />
    </>
  )
}
