/**
 * The invitation under the library lessons about sparring. Infinity explains the sparring rules but has no sparring
 * programme, so these lessons do not say "Ready to explore this? Train with our coaches", as the others do.
 *
 * The Khmer, Chinese and Korean are written for review: a native reader should check them.
 */
import { wordPack } from '@/lib/words'

export interface SparringInvitationCopy {
  eyebrow: string
  title: string
  text: string
}

export const SPARRING_INVITATION = wordPack<SparringInvitationCopy>(
  {
    eyebrow: 'Our own classes',
    title: 'We teach the poomsae side',
    text: 'Infinity has no sparring programme. We teach poomsae, freestyle, board breaking and self-defence. Your first class is free.',
  },
  {
    km: () => import('@/data/words/sparringInvitation.km'),
    zh: () => import('@/data/words/sparringInvitation.zh'),
    ko: () => import('@/data/words/sparringInvitation.ko'),
  }
)
