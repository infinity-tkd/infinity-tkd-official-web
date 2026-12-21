import { CollaborationShowcase } from '@/components/collaborations/CollaborationShowcase'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Taekwondo Partners & Federations',
  description:
    'The Taekwondo organisations Infinity Taekwondo follows, World Taekwondo, Kukkiwon and the Cambodia Taekwondo Federation, and the partners it works with.',
  path: '/collaborations',
  keywords: ['Kukkiwon Cambodia', 'World Taekwondo Cambodia', 'Cambodia Taekwondo Federation'],
})

export default function CollaborationsPage() {
  return (
    <div className="clip-x">
      <PageHero
        eyebrow="Partners"
        title="Who we"
        accent="work with"
        description="The Taekwondo organisations whose rules and curriculum we follow, and the people in Phnom Penh who work with us."
      />
      <div className="container mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <CollaborationShowcase />
        <div className="mt-16 sm:mt-24">
          <CtaBanner
            eyebrow="Work with us"
            title="Bring Taekwondo to your school"
            description="If you run a school, a club or a company and would like Taekwondo there, write to us and tell us what you have in mind."
            href="/contact?subject=Partnership"
            label="Write to us"
          />
        </div>
      </div>
    </div>
  )
}
