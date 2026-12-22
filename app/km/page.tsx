import { HomeContent } from '@/components/home/HomeContent'
import { JsonLd } from '@/components/seo/JsonLd'
import { getAnswerEntry } from '@/lib/answers'
import { khmerFaq, khmerMetadata } from '@/lib/khmerPages'

/** The home page in Khmer. */

export const metadata = khmerMetadata('/')

export default function KhmerHomePage() {
  return (
    <>
      <JsonLd data={[khmerFaq([getAnswerEntry('learn-in-phnom-penh')], '/')]} />
      <HomeContent />
    </>
  )
}
