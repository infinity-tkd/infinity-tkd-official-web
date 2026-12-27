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
  translations?: {
    km?: Partial<Omit<DojangBranch, 'id' | 'isHeadquarters' | 'translations'>>
    zh?: Partial<Omit<DojangBranch, 'id' | 'isHeadquarters' | 'translations'>>
    ko?: Partial<Omit<DojangBranch, 'id' | 'isHeadquarters' | 'translations'>>
  }
}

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
    translations: {
      km: {
        name: 'សាខាគោកឃ្លាង (Kouk Khleang Branch)',
        tagline: 'ទីស្នាក់ការកណ្តាលរបស់យើង មានថ្នាក់ពីថ្ងៃអង្គារ ដល់ថ្ងៃអាទិត្យ',
        address: {
          street: 'គោកឃ្លាង សង្កាត់គោកឃ្លាង',
          district: 'ខណ្ឌសែនសុខ',
          city: 'រាជធានីភ្នំពេញ',
          country: 'ប្រទេសកម្ពុជា',
        },
        scheduleGroups: [
          {
            badge: 'ថ្ងៃធ្វើការ',
            label: 'ថ្នាក់ថ្ងៃអង្គារ & ពុធ (Tuesday & Wednesday Class)',
            slots: [
              '07:00 AM – 08:30 AM',
              '09:00 AM – 11:00 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:00 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
          {
            badge: 'ថ្ងៃធ្វើការ',
            label: 'ថ្នាក់ថ្ងៃព្រហស្បតិ៍ & សុក្រ (Thursday & Friday Class)',
            slots: [
              '07:00 AM – 08:30 AM',
              '09:00 AM – 11:00 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:00 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
          {
            badge: 'ចុងសប្តាហ៍',
            label: 'ថ្នាក់ចុងសប្តាហ៍ (សៅរ៍ & អាទិត្យ)',
            slots: [
              '07:00 AM – 09:00 AM',
              '09:30 AM – 11:30 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:30 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
        ],
        features: [
          'ថ្នាក់ពេលព្រឹក រសៀល និងល្ងាច ពីថ្ងៃអង្គារ ដល់ថ្ងៃអាទិត្យ',
          'កុមារ យុវវ័យ និងមនុស្សពេញវ័យ ពីខ្សែក្រវាត់ស ដល់ខ្សែក្រវាត់ខ្មៅ',
          'Poomsae ផ្លូវការ និង Freestyle ការទាត់ Hosinsul និងការបំបែកក្តារ',
          'ថ្នាក់សាកល្បងឥតគិតថ្លៃ មុនពេលចូលរៀន',
        ],
      },
      zh: {
        name: '克良校区 (Kouk Khleang Branch)',
        tagline: '我们的总馆，周二至周日上课',
        address: {
          street: 'Kouk Khleang, 森速区',
          district: '森速区 (Khan Sen Sok)',
          city: '金边市',
          country: '柬埔寨',
        },
        scheduleGroups: [
          {
            badge: '工作日',
            label: '周二与周三班 (Tuesday & Wednesday Class)',
            slots: [
              '07:00 AM – 08:30 AM',
              '09:00 AM – 11:00 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:00 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
          {
            badge: '工作日',
            label: '周四与周五班 (Thursday & Friday Class)',
            slots: [
              '07:00 AM – 08:30 AM',
              '09:00 AM – 11:00 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:00 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
          {
            badge: '周末',
            label: '周末综合班 (周六与周日)',
            slots: [
              '07:00 AM – 09:00 AM',
              '09:30 AM – 11:30 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:30 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
        ],
        features: [
          '周二至周日，设上午、下午与晚间课程',
          '儿童、青少年与成人，从白带到黑带',
          '公认品势与自由品势、腿法、护身术与击破',
          '入会前可免费体验一节课',
        ],
      },
      ko: {
        name: '콕클레앙 지점 (Kouk Khleang Branch)',
        tagline: '화요일부터 일요일까지 수업하는 본관',
        address: {
          street: 'Kouk Khleang, Sen Sok',
          district: '센속 구 (Khan Sen Sok)',
          city: '프놈펜',
          country: '캄보디아',
        },
        scheduleGroups: [
          {
            badge: '평일반',
            label: '화·수 정규반 (Tuesday & Wednesday Class)',
            slots: [
              '07:00 AM – 08:30 AM',
              '09:00 AM – 11:00 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:00 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
          {
            badge: '평일반',
            label: '목·금 정규반 (Thursday & Friday Class)',
            slots: [
              '07:00 AM – 08:30 AM',
              '09:00 AM – 11:00 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:00 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
          {
            badge: '주말반',
            label: '주말 종합반 (토요일 & 일요일)',
            slots: [
              '07:00 AM – 09:00 AM',
              '09:30 AM – 11:30 AM',
              '01:00 PM – 03:00 PM',
              '03:30 PM – 05:30 PM',
              '06:00 PM – 08:00 PM',
            ],
          },
        ],
        features: [
          '화요일부터 일요일까지 오전, 오후, 저녁 수업',
          '어린이, 청소년, 성인. 흰띠부터 검은띠까지',
          '공인품새와 자유품새, 발차기, 호신술, 격파',
          '등록 전 무료 체험 수업',
        ],
      },
    },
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
    translations: {
      km: {
        name: 'សាខាពហុកីឡដ្ឋានជាតិអូឡាំពិក (Olympic Branch)',
        tagline: 'ថ្នាក់ចុងសប្តាហ៍នៅពហុកីឡដ្ឋានជាតិអូឡាំពិក',
        address: {
          street: 'បរិវេណពហុកីឡដ្ឋានជាតិអូឡាំពិក មហាវិថីឆាលដឺហ្គោល',
          district: 'ខណ្ឌ ៧មករា',
          city: 'រាជធានីភ្នំពេញ',
          country: 'ប្រទេសកម្ពុជា',
        },
        scheduleGroups: [
          {
            badge: 'ចុងសប្តាហ៍',
            label: 'ថ្នាក់ចុងសប្តាហ៍ (សៅរ៍ & អាទិត្យ)',
            slots: ['09:00 AM – 11:00 AM'],
          },
        ],
        features: [
          'ថ្នាក់ពេលព្រឹកថ្ងៃសៅរ៍ និងថ្ងៃអាទិត្យ',
          'នៅពហុកីឡដ្ឋានជាតិអូឡាំពិក កណ្តាលរាជធានីភ្នំពេញ',
          'Poomsae ផ្លូវការ និង Freestyle Poomsae',
          'ថ្នាក់សាកល្បងឥតគិតថ្លៃ មុនពេលចូលរៀន',
        ],
      },
      zh: {
        name: '奥林匹克校区 (Olympic Branch)',
        tagline: '国家奥林匹克体育场的周末课程',
        address: {
          street: '国家奥林匹克体育场综合区、戴高乐大道',
          district: '玛卡拉区 (Khan 7 Makara)',
          city: '金边市',
          country: '柬埔寨',
        },
        scheduleGroups: [
          {
            badge: '周末特训',
            label: '周末精英班 (周六与周日)',
            slots: ['09:00 AM – 11:00 AM'],
          },
        ],
        features: [
          '周六与周日上午上课',
          '位于金边市中心的国家奥林匹克体育场',
          '公认品势与自由品势',
          '入会前可免费体验一节课',
        ],
      },
      ko: {
        name: '올림픽 지점 (Olympic Branch)',
        tagline: '국가 올림픽 스타디움의 주말 수업',
        address: {
          street: '국가 올림픽 스타디움 컴플렉스, 샤를 드골 대형대로',
          district: '칸 7 마카라 (7 Makara)',
          city: '프놈펜',
          country: '캄보디아',
        },
        scheduleGroups: [
          {
            badge: '주말반',
            label: '주말 정규 클래스 (토요일 & 일요일)',
            slots: ['09:00 AM – 11:00 AM'],
          },
        ],
        features: [
          '토요일과 일요일 오전 수업',
          '프놈펜 중심의 국가 올림픽 스타디움',
          '공인품새와 자유품새',
          '등록 전 무료 체험 수업',
        ],
      },
    },
  },
]
