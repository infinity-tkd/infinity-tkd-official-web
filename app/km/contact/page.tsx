import ContactPage from '@/app/contact/page'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/** /contact in Khmer. The page is the English one; its Khmer words are in data/khmer/ and data/translations/km.ts. */

export const metadata = khmerMetadata('/contact')

export default function KhmerContactPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/contact')]} />
      <ContactPage />
    </>
  )
}
