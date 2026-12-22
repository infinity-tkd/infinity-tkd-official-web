import { jsonLdString } from '@/lib/structuredData'

/** Search data (schema.org) in the page's HTML, one script per entry. */
export function JsonLd({ data }: { data: object[] }) {
  return (
    <>
      {data.map((entry, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(entry) }} />
      ))}
    </>
  )
}
