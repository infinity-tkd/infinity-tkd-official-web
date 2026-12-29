import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Student Taekwondo Projects',
  description:
    'Have an idea for a community Taekwondo class, a Taekwondo science project or a dojang event? Tell Infinity Taekwondo and plan it with a coach.',
  path: '/incubator',
  keywords: ['Taekwondo student projects', 'community Taekwondo Phnom Penh', 'Taekwondo science'],
})

export default function IncubatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[pageTrail('/incubator')]} />
      {children}
    </>
  )
}
