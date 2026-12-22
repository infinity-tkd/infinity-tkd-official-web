import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About Us: Our Story & Founders',
  titleCandidates: ['About Infinity Taekwondo: Our Story & Founders'],
  description:
    'Founded in Phnom Penh in 2025 by SEA Games medallists Keo Moni and Chon Sovan, Infinity Taekwondo teaches Kukkiwon Taekwondo and freestyle poomsae. Read our story.',
  path: '/about',
  keywords: ['Taekwondo founders Phnom Penh', 'Taekwondo philosophy', 'Taekwondo tenets', 'Kukkiwon Taekwondo Cambodia'],
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
