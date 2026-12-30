import { AcademyPage } from '@/components/academy/AcademyPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { classFormats, studentAgeDivisions } from '@/data/ageDivisions'
import { englishOnly } from '@/data/contentWords'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /academy in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/academy')

export default function KhmerAcademyPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/academy')]} />
      <AcademyPage ageGroups={englishOnly(studentAgeDivisions)} formats={englishOnly(classFormats)} />
    </>
  )
}
