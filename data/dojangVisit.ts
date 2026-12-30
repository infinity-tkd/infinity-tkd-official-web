import type { BranchPageId } from '@/data/branchPages'
import { wordPack } from '@/lib/words'

/**
 * What a parent wants to know before coming to a dojang for the first time, for the two dojang pages
 * (components/locations/BranchPageClient.tsx).
 *
 * Only facts the academy has confirmed. Which entrance to use, where to park, which room it is and who teaches there are
 * NOT here, because nobody has told us yet: add them to `notes` once the academy has.
 *
 * {classes} is the number of classes a week (content/pricing.json) and {phone} the dojang's own number
 * (data/locations.ts). tests/unit/dojangVisit.test.ts checks these words against the timetable.
 */

/** The article about a first class, linked from both pages. */
export const FIRST_CLASS_ARTICLE = 'what-to-expect-at-your-first-taekwondo-class'

export interface VisitNote {
  title: string
  text: string
}

export interface DojangVisitCopy {
  /** Four short facts under the class times. */
  basics: string[]
  notesTitle: string
  notes: Record<BranchPageId, VisitNote[]>
  firstTitle: string
  first: VisitNote[]
  firstClassLink: string
  packingLink: string
}

export interface WayInStep {
  /** A photo from public/photos, listed in data/sitePhotos.ts. */
  photo: string
  text: Record<'en' | 'km' | 'zh' | 'ko', string>
}

/**
 * The way to the mat in photos, one step after another: the street or gate, the entrance, the hall. Empty until the
 * academy has sent the photos and said which gate it is; the dojang's page shows the steps as soon as there is one.
 */
export const WAY_IN: Record<BranchPageId, WayInStep[]> = {
  'kouk-khleang-branch': [],
  'olympic-branch': [],
}

export const DOJANG_VISIT = wordPack<DojangVisitCopy>(
  {
    basics: ['From age 4', '90 to 120 minutes a class', '{classes} classes a week', 'First class free'],
    notesTitle: 'Good to know about this dojang',
    notes: {
      'kouk-khleang-branch': [
        {
          title: 'Classes for children only',
          text: 'From Tuesday to Friday, two classes a day are for children only. They are marked "Kids class" in the times above.',
        },
        {
          title: 'Evening classes',
          text: 'There is an evening class every day from Tuesday to Sunday, for people who work or study during the day.',
        },
        {
          title: 'Mondays',
          text: 'Monday is our rest day. In some seasons we hold an open workshop on a Monday, and we announce it beforehand.',
        },
        {
          title: 'Finding the entrance',
          text: 'The pin on the map marks the dojang. If you cannot find the entrance, call or message us on {phone}.',
        },
      ],
      'olympic-branch': [
        {
          title: 'Which gate to use',
          text: 'The stadium complex is large and has several gates. Message us on {phone} before your first visit and we will tell you which one is closest.',
        },
        {
          title: 'One class each morning',
          text: 'There is one class on Saturday and one on Sunday. Children, teenagers and adults share it.',
        },
        {
          title: 'On weekdays',
          text: 'There are no weekday classes here. Kouk Khleang has classes from Tuesday to Friday.',
        },
        {
          title: 'The same lessons and belts',
          text: 'Both dojangs follow the same belt syllabus.',
        },
      ],
    },
    firstTitle: 'Before your first visit',
    first: [
      { title: 'Come ten minutes early', text: 'That leaves time to meet the coach and look around before class starts.' },
      { title: 'Wear sports clothes', text: 'A T-shirt and loose trousers are enough. Do not buy a uniform yet.' },
      { title: 'Bring water and a small towel', text: 'We train barefoot. Flip-flops are handy for walking to the mat.' },
      { title: 'Tell us about your health', text: 'If there is asthma, an old injury or anything else the coach should know, say so before class starts.' },
    ],
    firstClassLink: 'What happens in a first class',
    packingLink: 'The full packing list',
  },
  {
    km: () => import('@/data/words/dojangVisit.km'),
    zh: () => import('@/data/words/dojangVisit.zh'),
    ko: () => import('@/data/words/dojangVisit.ko'),
  }
)
