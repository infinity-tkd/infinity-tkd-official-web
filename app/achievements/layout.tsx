import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Taekwondo Competition Results & Medals',
  description:
    'Medals and awards won by Infinity Taekwondo athletes from Phnom Penh, starting with our founders’ bronze medals in freestyle poomsae at the 2023 SEA Games.',
  path: '/achievements',
  keywords: ['Taekwondo competition Cambodia', 'Poomsae championship', 'Taekwondo medals', 'Cambodia Taekwondo athletes'],
})

export default function AchievementsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[pageTrail('/achievements')]} />
      {children}
    </>
  )
}
