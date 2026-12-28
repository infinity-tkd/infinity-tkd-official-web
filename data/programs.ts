/**
 * The program pages (/programs/kids-taekwondo, /programs/adult-taekwondo): who each group of classes is for, what is
 * taught, and where to read more. One template (components/programs/ProgramPageClient.tsx) shows them all.
 *
 * What is written here is only what the site already says elsewhere. The ages come from the age groups in
 * content/ageDivisions.json (edited in the content editor), so they are never typed again in this file. Prices, times
 * and addresses are never typed here either: the template shows them from content/pricing.json and data/locations.ts. A question a visitor
 * asks is answered once, on the page named in data/searchQuestions.ts, and linked from here.
 *
 * The Khmer text is written for review: a native reader should check it. Chinese and Korean visitors read the English.
 */
import type { Localized, QuestionId } from '@/data/searchQuestions'
import type { StudentAgeId } from '@/lib/freeClass'

export const PROGRAM_IDS = ['kids-taekwondo', 'adult-taekwondo'] as const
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
        'Kids Taekwondo classes in Phnom Penh at Infinity Taekwondo: age groups, what children learn, belts and a free first class at two dojangs.',
      keywords: ['kids taekwondo Phnom Penh', 'taekwondo for children Cambodia', 'children martial arts Phnom Penh', 'taekwondo classes for kids'],
      crumb: 'Kids Taekwondo',
    },
    course: {
      name: 'Kids Taekwondo classes in Phnom Penh',
      description: 'Taekwondo classes for children at Infinity Taekwondo, taught in age groups from the Kukkiwon curriculum.',
      audience: 'Children',
    },
    divisionIds: ['tigers', 'cadets'],
    hero: {
      eyebrow: { en: 'Kids program', km: 'កម្មវិធីសម្រាប់កុមារ' },
      title: { en: 'Kids Taekwondo', km: 'តេក្វាន់ដូសម្រាប់កុមារ' },
      accent: { en: 'in Phnom Penh', km: 'នៅភ្នំពេញ' },
      intro: {
        en: "Infinity Taekwondo teaches children in Phnom Penh at two dojangs. Kids train in age groups, learn the Kukkiwon curriculum step by step and earn a new belt as they progress. Your child's first class is free.",
        km: 'អុីនហ្វីនីធី តេក្វាន់ដូ បង្រៀនកុមារនៅភ្នំពេញនៅដូជាំង (Dojang) ពីរ។ កុមារហាត់តាមក្រុមអាយុ រៀនកម្មវិធី Kukkiwon ជាបណ្តើរៗ ហើយទទួលបានខ្សែក្រវាត់ថ្មីនៅពេលរីកចម្រើន។ ថ្នាក់រៀនដំបូងរបស់កូនអ្នកមិនគិតថ្លៃ។',
      },
    },
    groupsIntro: {
      en: 'Children train with others of a similar age.',
      km: 'កុមារហាត់ជាមួយកូនៗដែលមានអាយុប្រហាក់ប្រហែលគ្នា។',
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
        ],
      },
    ],
    questions: ['start-age', 'child-safety', 'benefits-for-children', 'beginners-first-class', 'class-cost', 'book-free-trial'],
    cta: {
      title: { en: "Your child's first class is free", km: 'ថ្នាក់ដំបូងរបស់កូនអ្នកមិនគិតថ្លៃ' },
      text: {
        en: "Tell us your child's age and which day suits you, and we will confirm a trial class.",
        km: 'ប្រាប់យើងពីអាយុកូនរបស់អ្នក និងថ្ងៃដែលងាយស្រួល យើងនឹងបញ្ជាក់ថ្នាក់សាកល្បងជូន។',
      },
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
      eyebrow: { en: 'Adult program', km: 'កម្មវិធីសម្រាប់មនុស្សពេញវ័យ' },
      title: { en: 'Adult Taekwondo', km: 'តេក្វាន់ដូសម្រាប់មនុស្សពេញវ័យ' },
      accent: { en: 'in Phnom Penh', km: 'នៅភ្នំពេញ' },
      intro: {
        en: 'Infinity Taekwondo welcomes adult beginners and returning students in Phnom Penh. Classes build fitness, flexibility and focus, and you train at your own pace toward colored belts. Your first class is free.',
        km: 'អុីនហ្វីនីធី តេក្វាន់ដូ ស្វាគមន៍មនុស្សពេញវ័យដែលចាប់ផ្តើមថ្មី និងអ្នកត្រឡប់មកហាត់វិញនៅភ្នំពេញ។ ថ្នាក់រៀនបណ្តុះកាយសម្បទា ភាពបត់បែន និងការផ្តោតអារម្មណ៍ ហើយអ្នកហាត់តាមល្បឿនរៀងខ្លួនឆ្ពោះទៅរកខ្សែក្រវាត់ពណ៌។ ថ្នាក់រៀនដំបូងរបស់អ្នកមិនគិតថ្លៃ។',
      },
    },
    groupsIntro: {
      en: 'Adults train with others of a similar age.',
      km: 'មនុស្សពេញវ័យហាត់ជាមួយអ្នកដែលមានអាយុប្រហាក់ប្រហែលគ្នា។',
    },
    sections: [
      {
        id: 'what-adults-train',
        heading: { en: 'What adults train', km: 'អ្វីដែលមនុស្សពេញវ័យហាត់' },
        paragraphs: [
          {
            en: 'Adult classes combine conditioning, kicks and pad work, poomsae and basic self-defense. Some students train for fitness and stress relief, others work toward a black belt, and both are welcome.',
            km: 'ថ្នាក់មនុស្សពេញវ័យរួមបញ្ចូលការហាត់កាយសម្បទា ការទាត់ និងការវាយលើឧបករណ៍ហ្វឹកហាត់ មេគុន (Poomsae) និងការពារខ្លួនមូលដ្ឋាន។ សិស្សខ្លះហាត់ដើម្បីកាយសម្បទា និងសម្រាលស្ត្រេស ខ្លះទៀតហាត់ឆ្ពោះទៅរកខ្សែក្រវាត់ខ្មៅ ហើយទាំងពីរសុទ្ធតែស្វាគមន៍។',
          },
        ],
        links: [
          { href: '/belt-journey', label: { en: 'The belt journey, rank by rank', km: 'ដំណើរឡើងខ្សែក្រវាត់ តាមកម្រិតនីមួយៗ' } },
          { href: '/library/hosinsul', label: { en: 'Self-defense (hosinsul)', km: 'ការពារខ្លួន (Hosinsul)' } },
        ],
      },
    ],
    answerId: 'adults-and-beginners-over-30',
    questions: ['beginners-first-class', 'black-belt-time', 'class-cost', 'book-free-trial'],
    cta: {
      title: { en: 'Try a class for free', km: 'សាកល្បងថ្នាក់មួយដោយឥតគិតថ្លៃ' },
      text: {
        en: 'Tell us which dojang and day suit you, and we will confirm your trial class.',
        km: 'ប្រាប់យើងថាដូជាំង (Dojang) និងថ្ងៃណាងាយស្រួលសម្រាប់អ្នក យើងនឹងបញ្ជាក់ថ្នាក់សាកល្បងជូន។',
      },
      age: '18-plus',
    },
  },
}
