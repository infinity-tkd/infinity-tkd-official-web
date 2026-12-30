/**
 * The programme pages (/programs/kids-taekwondo, teen-taekwondo, adult-taekwondo): who each group of classes is for, what is
 * taught, and where to read more. One template (components/programs/ProgramPageClient.tsx) shows them all.
 *
 * What is written here is only what the site already says elsewhere. The ages come from the age groups in
 * content/ageDivisions.json (edited in the content editor); a test compares the few that are typed here. Prices, times
 * and addresses are never typed here either: the template shows them from content/pricing.json and data/locations.ts. A question a visitor
 * asks is answered once, on the page named in data/searchQuestions.ts, and linked from here.
 *
 * The Khmer text is written for review: a native reader should check it. Chinese and Korean visitors read the English.
 */
import type { Localized, QuestionId } from '@/data/searchQuestions'
import type { StudentAgeId } from '@/lib/freeClass'

export const PROGRAM_IDS = ['kids-taekwondo', 'teen-taekwondo', 'adult-taekwondo'] as const
export type ProgramId = (typeof PROGRAM_IDS)[number]

export const programPath = (id: ProgramId) => `/programs/${id}`

export interface ProgramLink {
  href: string
  label: Localized
}

export interface ProgramSection {
  id: string
  heading: Localized
  paragraphs: Localized[]
  links?: ProgramLink[]
}

export interface Program {
  id: ProgramId
  /** What the page is called in search results. */
  seo: { title: string; description: string; keywords: string[]; crumb: string }
  /** The classes as a schema.org Course. */
  course: { name: string; description: string; audience: string }
  /** The age groups (ids in content/ageDivisions.json) this page is about. */
  divisionIds: string[]
  hero: { eyebrow: Localized; title: Localized; accent: Localized; intro: Localized }
  /** A photo from public/photos, shown above the age groups. */
  photo?: string
  /** Two photos side by side instead, each with a line that says what it means here. Never let adults look like a class of children. */
  photoPair?: { src: string; caption: Localized }[]
  /** Shows the classes that are for children only before the classes all ages share. */
  kidsClassesFirst?: boolean
  /** The line above the age groups. */
  groupsIntro: Localized
  /** The page's own sections, after the age groups. */
  sections: ProgramSection[]
  /** The question this page is the one home of, answered under the title. */
  answerId?: QuestionId
  /** Questions answered on other pages, shown as links so nothing is written twice. */
  questions: QuestionId[]
  /** `age`: chosen beforehand on the booking form; left out where the page covers more than one age group. */
  cta: { title: Localized; text: Localized; age?: StudentAgeId }
}

export const PROGRAMS: Record<ProgramId, Program> = {
  'kids-taekwondo': {
    id: 'kids-taekwondo',
    seo: {
      title: 'Kids Taekwondo Classes in Phnom Penh',
      description:
        'Kids Taekwondo classes in Phnom Penh from age 4: what children learn, class times, prices, belts and a free first class at two dojangs.',
      keywords: ['kids taekwondo Phnom Penh', 'taekwondo for children Cambodia', 'children martial arts Phnom Penh', 'taekwondo classes for kids'],
      crumb: 'Kids Taekwondo',
    },
    course: {
      name: 'Kids Taekwondo classes in Phnom Penh',
      description: 'Taekwondo classes for children from age 4 at Infinity Taekwondo, taught from the Kukkiwon curriculum.',
      audience: 'Children',
    },
    divisionIds: ['tigers', 'cadets'],
    kidsClassesFirst: true,
    photoPair: [
      {
        src: '/photos/white-belt-infinity.jpg',
        caption: { en: 'Every child starts with a white belt.', km: 'កុមារគ្រប់រូបចាប់ផ្តើមពីខ្សែក្រវាត់ស។' },
      },
      {
        src: '/photos/black-belt-at-the-top-of-the-stairs.jpg',
        caption: { en: 'The way to a black belt is one step at a time.', km: 'ផ្លូវទៅកាន់ខ្សែក្រវាត់ខ្មៅ គឺម្តងមួយជំហាន។' },
      },
    ],
    hero: {
      eyebrow: { en: 'For children', km: 'កម្មវិធីសម្រាប់កុមារ' },
      title: { en: 'Kids Taekwondo', km: 'តេក្វាន់ដូសម្រាប់កុមារ' },
      accent: { en: 'in Phnom Penh', km: 'នៅភ្នំពេញ' },
      intro: {
        en: "Infinity Taekwondo teaches children in Phnom Penh at two dojangs. They can start from age 4, learn the Kukkiwon curriculum step by step and earn a new belt as they progress. Your child's first class is free.",
        km: 'អុីនហ្វីនីធី តេក្វាន់ដូ បង្រៀនកុមារនៅភ្នំពេញនៅដូជាំង (Dojang) ពីរ។ កុមារអាចចាប់ផ្តើមពីអាយុ ៤ ឆ្នាំ រៀនកម្មវិធី Kukkiwon ជាបណ្តើរៗ ហើយទទួលបានខ្សែក្រវាត់ថ្មីនៅពេលរីកចម្រើន។ ថ្នាក់រៀនដំបូងរបស់កូនអ្នកមិនគិតថ្លៃ។',
      },
    },
    groupsIntro: {
      en: 'From Tuesday to Friday, Kouk Khleang has classes for children only. At weekends, and at the Olympic Stadium, all ages share one class.',
      km: 'ពីថ្ងៃអង្គារ ដល់ថ្ងៃសុក្រ សាខាគោកឃ្លាងមានថ្នាក់សម្រាប់តែកុមារ។ នៅចុងសប្តាហ៍ និងនៅសាខាអូឡាំពិក សិស្សគ្រប់វ័យរៀនក្នុងថ្នាក់តែមួយ។',
    },
    sections: [
      {
        id: 'what-children-learn',
        heading: { en: 'What children learn', km: 'អ្វីដែលកុមាររៀន' },
        paragraphs: [
          {
            en: 'Classes start with a warm-up, then basic stances, kicks and blocks, and short patterns called poomsae. Children also learn dojang etiquette: bowing, listening to the coach and taking turns.',
            km: 'ថ្នាក់ចាប់ផ្តើមដោយការឡើងកម្តៅ បន្ទាប់មកជាជំហរមូលដ្ឋាន ការទាត់ ការរារាំង និងលំដាប់ក្បាច់ខ្លីៗហៅថាមេគុន (Poomsae)។ កុមារក៏រៀនសុជីវធម៌ក្នុងដូជាំង៖ ការឱនគោរព ការស្តាប់គ្រូបង្វឹក និងការរង់ចាំវេន។',
          },
          {
            en: 'Each new belt adds new poomsae and techniques.',
            km: 'ខ្សែក្រវាត់ថ្មីនីមួយៗបន្ថែមមេគុន និងបច្ចេកទេសថ្មី។',
          },
        ],
        links: [
          { href: '/belt-journey', label: { en: 'The belt journey, rank by rank', km: 'ដំណើរឡើងខ្សែក្រវាត់ តាមកម្រិតនីមួយៗ' } },
          { href: '/library/poomsae', label: { en: 'Poomsae: the patterns', km: 'មេគុន (Poomsae)' } },
          { href: '/blog/after-school-activities-phnom-penh', label: { en: 'After-school activities compared', km: 'ប្រៀបធៀបសកម្មភាពក្រោយម៉ោងសិក្សា (ភាសាអង់គ្លេស)' } },
          { href: '/programs/teen-taekwondo', label: { en: 'From age 12: Taekwondo for teenagers', km: 'ចាប់ពីអាយុ ១២ ឆ្នាំ៖ តេក្វាន់ដូសម្រាប់យុវវ័យ' } },
        ],
      },
    ],
    questions: ['start-age', 'child-safety', 'benefits-for-children', 'beginners-first-class', 'class-cost', 'book-free-trial'],
    cta: {
      title: { en: "Your child's first class is free", km: 'ថ្នាក់ដំបូងរបស់កូនអ្នកមិនគិតថ្លៃ' },
      text: {
        en: "Tell us your child's age and which day suits you, and we will confirm a free class.",
        km: 'ប្រាប់យើងពីអាយុកូនរបស់អ្នក និងថ្ងៃដែលងាយស្រួល យើងនឹងបញ្ជាក់ថ្នាក់សាកល្បងជូន។',
      },
    },
  },

  'teen-taekwondo': {
    id: 'teen-taekwondo',
    photo: '/photos/flying-kick-at-a-board.jpg',
    seo: {
      title: 'Teen Taekwondo Classes in Phnom Penh',
      description:
        'Taekwondo classes for teenagers aged 12 to 17 in Phnom Penh: poomsae, freestyle and jumping kicks, class times at two dojangs and a free first class.',
      keywords: ['teen taekwondo Phnom Penh', 'taekwondo for teenagers Cambodia', 'martial arts for teenagers Phnom Penh', 'freestyle poomsae classes Phnom Penh'],
      crumb: 'Teen Taekwondo',
    },
    course: {
      name: 'Teen Taekwondo classes in Phnom Penh',
      description: 'Taekwondo classes for teenagers aged 12 to 17 at Infinity Taekwondo, taught from the Kukkiwon curriculum.',
      audience: 'Teenagers',
    },
    divisionIds: ['juniors'],
    hero: {
      eyebrow: { en: 'For teenagers', km: 'កម្មវិធីសម្រាប់យុវវ័យ' },
      title: { en: 'Teen Taekwondo', km: 'តេក្វាន់ដូសម្រាប់យុវវ័យ' },
      accent: { en: 'in Phnom Penh', km: 'នៅភ្នំពេញ' },
      intro: {
        en: 'For students aged 12 to 17. Beginners start with the basics and go up the belts at their own pace. Freestyle poomsae, jumping kicks and competition come later, for those who want them. The first class is free.',
        km: 'សម្រាប់សិស្សអាយុពី ១២ ដល់ ១៧ ឆ្នាំ។ អ្នកចាប់ផ្តើមថ្មីរៀនពីមូលដ្ឋាន ហើយឡើងខ្សែក្រវាត់តាមល្បឿនរៀងខ្លួន។ Freestyle Poomsae ការលោតទាត់ និងការប្រកួត រៀននៅពេលក្រោយ សម្រាប់អ្នកដែលចង់។ ថ្នាក់ដំបូងមិនគិតថ្លៃ។',
      },
    },
    groupsIntro: {
      en: 'The general classes are open to all ages, so teenagers train alongside adults.',
      km: 'ថ្នាក់ទូទៅបើកសម្រាប់គ្រប់វ័យ ដូច្នេះយុវវ័យហាត់ជាមួយមនុស្សពេញវ័យ។',
    },
    sections: [
      {
        id: 'what-teenagers-learn',
        heading: { en: 'What teenagers learn', km: 'អ្វីដែលយុវវ័យរៀន' },
        paragraphs: [
          {
            en: 'The way to black belt goes through the eight Taegeuk forms, with kicks, blocks, stances and self-defence at every belt.',
            km: 'ផ្លូវទៅកាន់ខ្សែក្រវាត់ខ្មៅ ឆ្លងកាត់មេគុន Taegeuk ទាំងប្រាំបី ជាមួយការទាត់ ការរារាំង ជំហរ និងការការពារខ្លួន នៅគ្រប់ខ្សែក្រវាត់។',
          },
          {
            en: 'Freestyle poomsae is Taekwondo set to music, with jumps and spins. At our school it starts at green belt, for students who can already do a roundhouse kick, a tornado kick and a cartwheel. Every jump is learned in steps, with a coach spotting.',
            km: 'Freestyle Poomsae ជាតេក្វាន់ដូតាមចង្វាក់ភ្លេង មានការលោត និងការបង្វិលខ្លួន។ នៅសាលារបស់យើង វាចាប់ផ្តើមពីខ្សែក្រវាត់បៃតង សម្រាប់សិស្សដែលចេះទាត់ Roundhouse ទាត់ Tornado និងដាំដៃបង្វិលខ្លួន (Cartwheel) រួចហើយ។ រាល់ការលោតត្រូវបានរៀនម្តងមួយជំហាន ដោយមានគ្រូជួយទប់។',
          },
        ],
        links: [
          { href: '/belt-journey', label: { en: 'The belt journey, rank by rank', km: 'ដំណើរឡើងខ្សែក្រវាត់ តាមកម្រិតនីមួយៗ' } },
          { href: '/blog/what-is-freestyle-poomsae', label: { en: 'What freestyle poomsae is', km: 'អ្វីទៅជា Freestyle Poomsae (ភាសាអង់គ្លេស)' } },
        ],
      },
      {
        id: 'school-days-and-safety',
        heading: { en: 'School days and safety', km: 'ថ្ងៃរៀន និងសុវត្ថិភាព' },
        paragraphs: [
          {
            en: 'Kouk Khleang has an evening class from Tuesday to Friday, after school, and both dojangs have classes at weekends.',
            km: 'សាខាគោកឃ្លាងមានថ្នាក់ពេលល្ងាច ពីថ្ងៃអង្គារ ដល់ថ្ងៃសុក្រ ក្រោយម៉ោងសាលា ហើយដូជាំងទាំងពីរមានថ្នាក់នៅចុងសប្តាហ៍។',
          },
          {
            en: 'We do not run a sparring programme. Coaches may not send private messages to anyone under 18: they write to the parent instead.',
            km: 'យើងមិនមានកម្មវិធីប្រយុទ្ធគ្នាទេ។ គ្រូបង្វឹកមិនអាចផ្ញើសារឯកជនទៅអ្នកអាយុក្រោម ១៨ ឆ្នាំឡើយ ដោយត្រូវសរសេរទៅឪពុកម្តាយជំនួសវិញ។',
          },
        ],
        links: [{ href: '/safeguarding', label: { en: 'Our child protection rules', km: 'គោលការណ៍ការពារកុមាររបស់យើង' } }],
      },
    ],
    questions: ['beginners-first-class', 'child-safety', 'black-belt-time', 'class-cost', 'book-free-trial'],
    cta: {
      title: { en: 'Try a class for free', km: 'សាកល្បងថ្នាក់មួយដោយឥតគិតថ្លៃ' },
      text: {
        en: 'Tell us which dojang and day suit you, and we will confirm a free class.',
        km: 'ប្រាប់យើងថាដូជាំង (Dojang) និងថ្ងៃណាងាយស្រួលសម្រាប់អ្នក យើងនឹងបញ្ជាក់ថ្នាក់សាកល្បងជូន។',
      },
      age: '12-17',
    },
  },

  'adult-taekwondo': {
    id: 'adult-taekwondo',
    photo: '/photos/four-black-belts.jpg',
    seo: {
      title: 'Adult Taekwondo Classes in Phnom Penh',
      description:
        'Adult Taekwondo classes in Phnom Penh at Infinity Taekwondo for beginners and returning students: fitness, flexibility, belts and a free first class.',
      keywords: ['adult taekwondo Phnom Penh', 'taekwondo for adults Cambodia', 'taekwondo for beginners over 30', 'martial arts classes for adults Phnom Penh'],
      crumb: 'Adult Taekwondo',
    },
    course: {
      name: 'Adult Taekwondo classes in Phnom Penh',
      description: 'Taekwondo classes for adult beginners and returning students at Infinity Taekwondo, taught from the Kukkiwon curriculum.',
      audience: 'Adults',
    },
    divisionIds: ['seniors', 'masters'],
    hero: {
      eyebrow: { en: 'For adults', km: 'កម្មវិធីសម្រាប់មនុស្សពេញវ័យ' },
      title: { en: 'Adult Taekwondo', km: 'តេក្វាន់ដូសម្រាប់មនុស្សពេញវ័យ' },
      accent: { en: 'in Phnom Penh', km: 'នៅភ្នំពេញ' },
      intro: {
        en: 'Infinity Taekwondo welcomes adult beginners and returning students in Phnom Penh. Classes build fitness, flexibility and focus, and you train at your own pace toward coloured belts. Your first class is free.',
        km: 'អុីនហ្វីនីធី តេក្វាន់ដូ ស្វាគមន៍មនុស្សពេញវ័យដែលចាប់ផ្តើមថ្មី និងអ្នកត្រឡប់មកហាត់វិញនៅភ្នំពេញ។ ថ្នាក់រៀនបណ្តុះកាយសម្បទា ភាពបត់បែន និងការផ្តោតអារម្មណ៍ ហើយអ្នកហាត់តាមល្បឿនរៀងខ្លួនឆ្ពោះទៅរកខ្សែក្រវាត់ពណ៌។ ថ្នាក់រៀនដំបូងរបស់អ្នកមិនគិតថ្លៃ។',
      },
    },
    groupsIntro: {
      en: 'Adults join the general classes, which are open to all ages. The classes for children only are left out of the times below.',
      km: 'មនុស្សពេញវ័យចូលរួមក្នុងថ្នាក់ទូទៅ ដែលបើកសម្រាប់គ្រប់វ័យ។ ម៉ោងខាងក្រោមមិនរាប់បញ្ចូលថ្នាក់សម្រាប់តែកុមារទេ។',
    },
    sections: [
      {
        id: 'what-adults-train',
        heading: { en: 'What adults train', km: 'អ្វីដែលមនុស្សពេញវ័យហាត់' },
        paragraphs: [
          {
            en: 'Adult classes combine conditioning, kicks and pad work, poomsae and basic self-defence. Some students train for fitness and stress relief, others work toward a black belt, and both are welcome.',
            km: 'ថ្នាក់មនុស្សពេញវ័យរួមបញ្ចូលការហាត់កាយសម្បទា ការទាត់ និងការវាយលើឧបករណ៍ហ្វឹកហាត់ មេគុន (Poomsae) និងការពារខ្លួនមូលដ្ឋាន។ សិស្សខ្លះហាត់ដើម្បីកាយសម្បទា និងសម្រាលស្ត្រេស ខ្លះទៀតហាត់ឆ្ពោះទៅរកខ្សែក្រវាត់ខ្មៅ ហើយទាំងពីរសុទ្ធតែស្វាគមន៍។',
          },
        ],
        links: [
          { href: '/belt-journey', label: { en: 'The belt journey, rank by rank', km: 'ដំណើរឡើងខ្សែក្រវាត់ តាមកម្រិតនីមួយៗ' } },
          { href: '/library/hosinsul', label: { en: 'Self-defence (hosinsul)', km: 'ការពារខ្លួន (Hosinsul)' } },
        ],
      },
    ],
    answerId: 'adults-and-beginners-over-30',
    questions: ['beginners-first-class', 'black-belt-time', 'class-cost', 'book-free-trial'],
    cta: {
      title: { en: 'Try a class for free', km: 'សាកល្បងថ្នាក់មួយដោយឥតគិតថ្លៃ' },
      text: {
        en: 'Tell us which dojang and day suit you, and we will confirm your free class.',
        km: 'ប្រាប់យើងថាដូជាំង (Dojang) និងថ្ងៃណាងាយស្រួលសម្រាប់អ្នក យើងនឹងបញ្ជាក់ថ្នាក់សាកល្បងជូន។',
      },
      age: '18-plus',
    },
  },
}
