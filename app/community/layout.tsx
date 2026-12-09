import { coachFaculty } from '@/data/coaches'
import { athleteSpotlights } from '@/data/students'
import { isThinCommunity } from '@/lib/indexing'
import { pageMetadata } from '@/lib/seo'

// While no coach or student profile is on the page it says so, and search engines are asked not to list it (lib/indexing.ts).
const noProfilesYet = isThinCommunity(coachFaculty.length + athleteSpotlights.length)

export const metadata = pageMetadata({
  title: 'Taekwondo Masters, Coaches & Students',
  description: noProfilesYet
    ? 'The coaches and students of Infinity Taekwondo in Phnom Penh, Cambodia. Profiles are being prepared; book a free trial class to meet the team.'
    : 'Meet the coaches and students of Infinity Taekwondo, who train Taekwondo with us in Phnom Penh, Cambodia.',
  path: '/community',
  keywords: ['Taekwondo coaches Phnom Penh', 'Taekwondo masters Cambodia', 'Taekwondo students'],
  noindex: noProfilesYet,
})

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children
}
