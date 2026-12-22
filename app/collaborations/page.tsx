import { CollaborationShowcase } from '@/components/collaborations/CollaborationShowcase'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { COLLABORATIONS_KM } from '@/data/khmer/collaborations'
import { khmerText } from '@/lib/khmerText'
import { pageMetadata } from '@/lib/seo'

const say = khmerText(COLLABORATIONS_KM)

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
        eyebrow={say('Partners')}
        title={say('Who we')}
        accent={say('work with')}
        description={say('The Taekwondo organisations whose rules and curriculum we follow, and the people in Phnom Penh who work with us.')}
      />
      <div className="container mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <CollaborationShowcase />
        <div className="mt-16 sm:mt-24">
          <CtaBanner
            eyebrow={say('Work with us')}
            title={say('Bring Taekwondo to your school')}
            description={say('If you run a school, a club or a company and would like Taekwondo there, write to us and tell us what you have in mind.')}
            href="/contact?subject=Partnership"
            label={say('Write to us')}
          />
        </div>
      </div>
    </div>
  )
}
