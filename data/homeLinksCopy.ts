import { wordPack } from '@/lib/words'

/** The words of the last block on the home page (components/home/ExploreSection.tsx): one line for each page it leads to. */
export interface HomeLinksCopy {
  title: string
  accent: string
  belts: { title: string; text: string }
  medals: { title: string }
  library: { title: string; text: string }
  articles: { title: string; text: string }
}

export const HOME_LINKS_COPY = wordPack<HomeLinksCopy>(
  {
    title: 'Find out',
    accent: 'more',
    belts: { title: 'The belts', text: 'Eight belts, from white to 2nd Dan. See what you learn at each one and what the test asks for.' },
    medals: { title: 'Our medals' },
    library: { title: 'Technique library', text: 'Kicks, stances, poomsae and rules, explained step by step.' },
    articles: { title: 'Articles', text: 'For parents and beginners: the right age, safety, belt tests and what to bring.' },
  },
  {
    km: () => import('@/data/words/homeLinks.km'),
    zh: () => import('@/data/words/homeLinks.zh'),
    ko: () => import('@/data/words/homeLinks.ko'),
  }
)
