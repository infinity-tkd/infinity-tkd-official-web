import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About Us: Our Story & Founders',
  titleCandidates: ['About Infinity Taekwondo: Our Story & Masters'],
  description:
    'Founded in Phnom Penh in 2025 by SEA Games medallists Keo Moni and Chon Sovan, Infinity Taekwondo teaches Kukkiwon Taekwondo and freestyle poomsae. Read our story.',
  path: '/about',
  keywords: ['Taekwondo masters Phnom Penh', 'Taekwondo philosophy', 'Taekwondo tenets', 'Kukkiwon black belt masters'],
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
