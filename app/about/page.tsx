import AboutPage from '@/components/about/AboutPage'
import { aboutFacts } from '@/lib/aboutFacts'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'

/** The page itself is in components/about/AboutPage.tsx; the Khmer address shows the same one. */
export default function Page() {
  return (
    <>
      <JsonLd data={[pageTrail('/about')]} />
      <AboutPage {...aboutFacts} />
    </>
  )
}
