import { wordPack } from '@/lib/words'

export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'

export interface ScheduleGroup {
  badge: string
  label: string
  /**
   * Class times, written "09:00 AM – 10:00 AM". The opening hours Google reads (lib/openingHours.ts) are worked out
   * from these, so changing a time here changes them too.
   */
  slots: string[]
  /** The days this group's classes run. Needed on each branch's main (English) schedule; translations leave it out. */
  days?: DayOfWeek[]
}

export interface DojangBranch {
  id: string
  name: string
  tagline: string
  isHeadquarters: boolean
  address: {
    street: string
    district: string
    city: string
    country: string
  }
  phone: string
  whatsapp: string
  email: string
  googleMapsUrl: string
  mapEmbedUrl: string
  scheduleGroups: ScheduleGroup[]
  features: string[]
  /** A real photo of this branch, for cards: its name is written over the lower left, so nobody's face may be there. */
  image?: string
  /** A real photo for the branch's own page, where nothing is written over it. */
  pageImage?: string
}

/** The fields of a dojang that are translated. */
export type DojangBranchText = Partial<Omit<DojangBranch, 'id' | 'isHeadquarters'>>

/**
 * The class times that are for children only, at Kouk Khleang from Tuesday to Friday. ClassTime
 * (components/ui/ClassTime.tsx) writes "Kids class" after them, and the timetable calls them "Kids Taekwondo Class".
 */
export const KIDS_CLASS_TIMES: readonly string[] = ['07:00 AM – 08:30 AM', '03:30 PM – 05:00 PM']

export const dojangBranches: DojangBranch[] = [
  // ============================================================================
  // 1. KOUK KHLEANG BRANCH (HEADQUARTERS)
  // ============================================================================
  {
    id: 'kouk-khleang-branch',
    name: 'Kouk Khleang Branch',
    tagline: 'Our headquarters, with classes from Tuesday to Sunday',
    isHeadquarters: true,
    image: '/photos/kick-towards-a-held-board.jpg',
    pageImage: '/photos/kouk-khleang-board-kick.jpg',
    address: {
      street: 'Kouk Khleang, Sen Sok',
      district: 'Khan Sen Sok',
      city: 'Phnom Penh',
      country: 'Cambodia',
    },
    phone: '012 220 124',
    whatsapp: '+855 12 220 124',
    email: 'infinity.tkd.kh@gmail.com',
    googleMapsUrl: 'https://maps.app.goo.gl/QgYNFhQLwkuQB9LN8',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.483984126938!2d104.8588104!3d11.5769319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31094fcd5e542f2b%3A0x9db17eae71f91955!2sInfinity%20Taekwondo!5e0!3m2!1sen!2skh!4v1700000000000!5m2!1sen!2skh',
    scheduleGroups: [
      {
        badge: 'Weekday',
        label: 'Tuesday & Wednesday Class',
        slots: [
          '07:00 AM – 08:30 AM',
          '09:00 AM – 11:00 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:00 PM',
          '06:00 PM – 08:00 PM',
        ],
        days: ['Tuesday', 'Wednesday'],
      },
      {
        badge: 'Weekday',
        label: 'Thursday & Friday Class',
        slots: [
          '07:00 AM – 08:30 AM',
          '09:00 AM – 11:00 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:00 PM',
          '06:00 PM – 08:00 PM',
        ],
        days: ['Thursday', 'Friday'],
      },
      {
        badge: 'Weekend',
        label: 'Weekend Class (Saturday & Sunday)',
        slots: [
          '07:00 AM – 09:00 AM',
          '09:30 AM – 11:30 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:30 PM',
          '06:00 PM – 08:00 PM',
        ],
        days: ['Saturday', 'Sunday'],
      },
    ],
    features: [
      'Morning, afternoon and evening classes, Tuesday to Sunday',
      'Children, teenagers and adults, from white belt to black belt',
      'Recognized and freestyle poomsae, kicks, hosinsul and board breaking',
      'A free trial class before you join',
    ],
  },

  // ============================================================================
  // 2. OLYMPIC BRANCH
  // ============================================================================
  {
    id: 'olympic-branch',
    name: 'Olympic Branch',
    tagline: 'Weekend classes at the National Olympic Stadium',
    isHeadquarters: false,
    image: '/photos/stadium-flying-side-kick.jpg',
    pageImage: '/photos/stadium-two-black-belts.jpg',
    address: {
      street: 'National Olympic Stadium Complex, Charles de Gaulle Blvd',
      district: 'Khan 7 Makara',
      city: 'Phnom Penh',
      country: 'Cambodia',
    },
    phone: '012 220 124',
    whatsapp: '+855 12 220 124',
    email: 'infinity.tkd.kh@gmail.com',
    googleMapsUrl: 'https://maps.app.goo.gl/Qw3aSuaBCGiFAR6k8',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.775877478065!2d104.9089788!3d11.5562607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109516206881b73%3A0xa7365d354b183336!2sInfinity%20Taekwondo%20-%20Olympic!5e0!3m2!1sen!2skh!4v1700000000000!5m2!1sen!2skh',
    scheduleGroups: [
      {
        badge: 'Weekend',
        label: 'Weekend Class (Saturday & Sunday)',
        slots: ['09:00 AM – 11:00 AM'],
        days: ['Saturday', 'Sunday'],
      },
    ],
    features: [
      'Saturday and Sunday morning classes',
      'At the National Olympic Stadium, in the centre of Phnom Penh',
      'Recognized and freestyle poomsae',
      'A free trial class before you join',
    ],
  },
]

/** The dojangs in the other languages, by id. */
export const BRANCH_WORDS = wordPack<Record<string, DojangBranchText>>({}, {
  km: () => import('@/data/words/branches.km'),
  zh: () => import('@/data/words/branches.zh'),
  ko: () => import('@/data/words/branches.ko'),
})
