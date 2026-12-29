import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact Infinity Taekwondo',
  titleCandidates: ['Contact Infinity Taekwondo | Phnom Penh, Cambodia'],
  description:
    'Phone, WhatsApp, Telegram, email and addresses of Infinity Taekwondo in Phnom Penh: the Sen Sok headquarters and the Olympic Stadium dojang.',
  path: '/contact',
  keywords: ['contact Infinity Taekwondo', 'Infinity Taekwondo phone number', 'Taekwondo registration Phnom Penh'],
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[pageTrail('/contact')]} />
      {children}
    </>
  )
}
