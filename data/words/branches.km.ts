import type { DojangBranchText } from '@/data/locations'

/** Khmer for dojangBranches in data/locations.ts, by id. The English is in that file; change both together. */
const words: Record<string, DojangBranchText> = {
  'kouk-khleang-branch': {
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
  'olympic-branch': {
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
}

export default words
