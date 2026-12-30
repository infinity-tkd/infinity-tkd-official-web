import { wordPack } from '@/lib/words'

/** Words that belong to the programme template (components/programs/ProgramPageClient.tsx), not to one programme. Chinese and Korean visitors read the English there. */
export interface ProgramPageCopy {
  groups: string
  fullSyllabus: string
  where: string
  whereIntro: string
  minutes: string
  startFor: string
  viewDojang: string
  prices: string
  kidsOnly: string
  allAges: string
}

export const PROGRAM_PAGE_COPY = wordPack<ProgramPageCopy>(
  {
    groups: 'Age groups',
    fullSyllabus: 'The full syllabus for every age group',
    where: 'Where to train',
    whereIntro: 'Classes run at two dojangs in Phnom Penh. Each dojang page has its address, map and timetable.',
    minutes: 'Class length',
    startFor: 'Start for {registration}',
    viewDojang: 'View Details',
    prices: 'See prices',
    kidsOnly: 'Classes for children only',
    allAges: 'Classes for all ages',
  },
  { km: () => import('@/data/words/programPage.km') }
)
