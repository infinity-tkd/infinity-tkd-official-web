import { CollaborationsPage } from '@/components/collaborations/CollaborationsPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Taekwondo Partners & Federations',
  description:
    'The Taekwondo organisations Infinity Taekwondo follows, World Taekwondo, Kukkiwon and the Cambodia Taekwondo Federation, and the partners it works with.',
  path: '/collaborations',
  keywords: ['Kukkiwon Cambodia', 'World Taekwondo Cambodia', 'Cambodia Taekwondo Federation'],
})

export default function Page() {
  return (
    <>
      <JsonLd data={[pageTrail('/collaborations')]} />
      <CollaborationsPage />
    </>
  )
}
