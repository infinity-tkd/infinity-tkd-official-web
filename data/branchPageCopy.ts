import type { BranchPageId } from '@/data/branchPages'
import { wordPack } from '@/lib/words'

/** The words of a dojang's own page (components/locations/BranchPageClient.tsx) that no other page uses. */
export interface BranchPageCopy {
  pages: Record<BranchPageId, { title: string; accent: string; intro: string }>
  getThere: string
  openMaps: string
  learn: string
  learnIntro: string
  ctaTitle: string
  ctaText: string
  otherDojang: string
  wayIn: string
  team: string
  reviewTitle: string
  reviewText: string
  reviewLink: string
}

export const BRANCH_PAGE_COPY = wordPack<BranchPageCopy>(
  {
    pages: {
      'kouk-khleang-branch': {
        title: 'Taekwondo in Sen Sok:',
        accent: 'Kouk Khleang Dojang',
        intro:
          "Infinity Taekwondo's headquarters is in Kouk Khleang, Sen Sok, Phnom Penh. Classes for kids, teens and adults run Tuesday to Sunday, in the morning, afternoon and evening. Your first class is free.",
      },
      'olympic-branch': {
        title: 'Taekwondo at',
        accent: 'Olympic Stadium',
        intro:
          'Infinity Taekwondo also teaches at the National Olympic Stadium complex in Phnom Penh. Classes run on Saturday and Sunday mornings. Your first class is free.',
      },
    },
    getThere: 'How to get here',
    openMaps: 'Open in Google Maps',
    learn: 'What you can learn',
    learnIntro: 'Read the lessons from our free library before your first class.',
    ctaTitle: 'Your first class is free',
    ctaText: 'Tell us who will train and which day suits you, and we will confirm your trial class.',
    otherDojang: 'Our other dojang',
    wayIn: 'The way in, step by step',
    team: 'Meet the coaches',
    reviewTitle: 'Do you train here?',
    reviewText: 'Your honest review helps other parents choose.',
    reviewLink: 'Write a review on Google',
  },
  {
    km: () => import('@/data/words/branchPage.km'),
    zh: () => import('@/data/words/branchPage.zh'),
    ko: () => import('@/data/words/branchPage.ko'),
  }
)
