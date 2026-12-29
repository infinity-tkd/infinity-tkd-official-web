import { coachFaculty } from '@/data/coaches'
import { athleteSpotlights } from '@/data/students'
import { isThinCommunity } from '@/lib/indexing'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'
import { buildTeamJsonLd } from '@/lib/structuredData'

// While no coach or student profile is on the page it says so, and search engines are asked not to list it (lib/indexing.ts).
const noProfilesYet = isThinCommunity(coachFaculty.length + athleteSpotlights.length)
const onlyCoaches = coachFaculty.length > 0 && athleteSpotlights.length === 0

export const metadata = pageMetadata({
  title: onlyCoaches ? 'Our Taekwondo Coaches' : 'Taekwondo Coaches & Students',
  description: noProfilesYet
    ? 'The coaches and students of Infinity Taekwondo in Phnom Penh, Cambodia. Profiles are being prepared; book a free class to meet the team.'
    : onlyCoaches
      ? `Who teaches at Infinity Taekwondo in Phnom Penh, Cambodia: meet ${coachFaculty.map((coach) => coach.name).join(', ')}, and book a free first class.`
      : 'Meet the coaches and students of Infinity Taekwondo, who train Taekwondo with us in Phnom Penh, Cambodia.',
  path: '/community',
  keywords: ['Taekwondo coaches Phnom Penh', 'Taekwondo teachers Cambodia', 'Taekwondo students'],
  noindex: noProfilesYet,
})

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[pageTrail('/community'), ...(coachFaculty.length > 0 ? [buildTeamJsonLd(coachFaculty)] : [])]} />
      {children}
    </>
  )
}
