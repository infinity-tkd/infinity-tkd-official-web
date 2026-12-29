/**
 * The words search engines read on the site's Khmer addresses (lib/khmerAddress.ts): title, description and the name in
 * the "you are here" path. The pages themselves are in app/km/; what visitors read on them is in data/khmer/ and
 * data/translations/km.ts. The facts are the same as on the English page: change both together.
 */
import type { Metadata } from 'next'
import { membership } from '@/data/pricing'
import type { Localized } from '@/data/searchQuestions'
import { khmerPath, type KhmerPage } from '@/lib/khmerAddress'
import { dollars, membershipPrices } from '@/lib/membership'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/structuredData'

interface KhmerPageSeo {
  title: string
  /** At most 160 characters, like the English ones. */
  description: string
  /** Its short name in the path "Home > Academy > Kids". */
  crumb: string
  /** The page above it in that path, when that is not the home page. */
  parent?: KhmerPage
}

const prices = membershipPrices(membership)
const start = dollars(prices.registration.now)
const month = dollars(prices.monthly.now)

export const KHMER_SEO: Record<KhmerPage, KhmerPageSeo> = {
  '/': {
    title: 'រៀនតេក្វាន់ដូនៅភ្នំពេញ',
    description:
      'ថ្នាក់តេក្វាន់ដូតាមកម្មវិធី Kukkiwon នៅភ្នំពេញ សម្រាប់កុមារចាប់ពីអាយុ ៤ ឆ្នាំ យុវវ័យ និងមនុស្សពេញវ័យ។ ថ្នាក់ដំបូងឥតគិតថ្លៃ។',
    crumb: 'ទំព័រដើម',
  },
  '/about': {
    title: 'រឿងរ៉ាវ និងស្ថាបនិករបស់យើង',
    description:
      'អុីនហ្វីនីធី តេក្វាន់ដូ បង្កើតនៅភ្នំពេញឆ្នាំ ២០២៥ ដោយ Keo Moni និង Chon Sovan ម្ចាស់មេដាយស៊ីហ្គេម។ អានរឿងរ៉ាវរបស់យើង។',
    crumb: 'អំពីយើង',
  },
  '/about/facts': {
    title: 'ព័ត៌មានសំខាន់ៗអំពីសាលា',
    description:
      'ព័ត៌មានដែលបានពិនិត្យអំពី អុីនហ្វីនីធី តេក្វាន់ដូ៖ ថ្ងៃបង្កើត ស្ថាបនិក មេដាយស៊ីហ្គេម ២០២៣ សាខាទាំងពីរ ម៉ោងសិក្សា និងទំនាក់ទំនង។',
    crumb: 'ព័ត៌មានសំខាន់ៗ',
    parent: '/about',
  },
  '/academy': {
    title: 'ថ្នាក់តេក្វាន់ដូសម្រាប់គ្រប់វ័យ',
    description:
      'ថ្នាក់តេក្វាន់ដូនៅភ្នំពេញ៖ Poomsae តាម Kukkiwon, Freestyle, ការការពារខ្លួន ក្រុមប្រកួត និងថ្នាក់ឯកជន សម្រាប់គ្រប់វ័យ។',
    crumb: 'សាលាបណ្តុះបណ្តាល',
  },
  '/achievements': {
    title: 'មេដាយ និងលទ្ធផលប្រកួតតេក្វាន់ដូ',
    description:
      'មេដាយ និងពានរង្វាន់របស់កីឡាករ អុីនហ្វីនីធី តេក្វាន់ដូ ចាប់ពីមេដាយសំរិទ្ធ Freestyle Poomsae របស់ស្ថាបនិក ក្នុងស៊ីហ្គេម ២០២៣។',
    crumb: 'សមិទ្ធផល',
  },
  '/belt-journey': {
    title: 'លំដាប់ខ្សែក្រវាត់តេក្វាន់ដូ ពីសដល់ខ្មៅ',
    description:
      'ខ្សែក្រវាត់តេក្វាន់ដូទាំងអស់ ពីខ្សែក្រវាត់សដល់ខ្សែក្រវាត់ខ្មៅ Dan ទី ២៖ Poomsae តាមកម្រិត អ្វីដែលអ្នកហ្វឹកហាត់ រយៈពេល និងការប្រឡង។',
    crumb: 'ដំណើរឡើងខ្សែក្រវាត់',
  },
  '/collaborations': {
    title: 'ដៃគូ និងសហព័ន្ធតេក្វាន់ដូ',
    description:
      'ស្ថាប័នតេក្វាន់ដូដែលយើងអនុវត្តតាម៖ World Taekwondo, Kukkiwon និងសហព័ន្ធតេក្វាន់ដូកម្ពុជា ព្រមទាំងដៃគូដែលធ្វើការជាមួយយើង។',
    crumb: 'ដៃគូ',
  },
  '/contact': {
    title: 'ទំនាក់ទំនង និងអាសយដ្ឋានសាលា',
    description:
      'លេខទូរស័ព្ទ WhatsApp, Telegram អ៊ីមែល និងអាសយដ្ឋានរបស់ អុីនហ្វីនីធី តេក្វាន់ដូ នៅភ្នំពេញ៖ សាខាសែនសុខ និងពហុកីឡដ្ឋានជាតិអូឡាំពិក។',
    crumb: 'ទំនាក់ទំនង',
  },
  '/faq': {
    title: 'សំណួរអំពីតេក្វាន់ដូ សម្រាប់ឪពុកម្តាយ និងអ្នកចាប់ផ្តើម',
    description:
      'ចម្លើយចំពោះសំណួរអំពីតេក្វាន់ដូនៅភ្នំពេញ៖ អាយុដែលកុមារអាចចាប់ផ្តើម សុវត្ថិភាពសម្រាប់កុមារ និងការកក់ថ្នាក់សាកល្បងឥតគិតថ្លៃ។',
    crumb: 'សំណួរ និងចម្លើយ',
  },
  '/free-class': {
    title: 'ថ្នាក់តេក្វាន់ដូឥតគិតថ្លៃនៅភ្នំពេញ',
    description:
      'កក់ថ្នាក់តេក្វាន់ដូដំបូងឥតគិតថ្លៃនៅភ្នំពេញ សម្រាប់កុមារចាប់ពីអាយុ ៤ ឆ្នាំ យុវវ័យ និងមនុស្សពេញវ័យ។ ជ្រើសរើសដូជាំង ថ្ងៃ និងម៉ោង។',
    crumb: 'ថ្នាក់ឥតគិតថ្លៃ',
  },
  '/incubator': {
    title: 'គម្រោងតេក្វាន់ដូរបស់សិស្ស',
    description:
      'មានគំនិតសម្រាប់ថ្នាក់តេក្វាន់ដូសហគមន៍ គម្រោងវិទ្យាសាស្ត្រតេក្វាន់ដូ ឬព្រឹត្តិការណ៍នៅដូជាំងមែនទេ? ប្រាប់យើង ហើយរៀបចំផែនការជាមួយគ្រូ។',
    crumb: 'គម្រោងរបស់សិស្ស',
  },
  '/join-team': {
    title: 'ការងារជាគ្រូតេក្វាន់ដូនៅភ្នំពេញ',
    description:
      'ចូលរួមជាគ្រូបង្វឹកជាមួយ អុីនហ្វីនីធី តេក្វាន់ដូ នៅភ្នំពេញ៖ តួនាទីសម្រាប់គ្រូតេក្វាន់ដូ និងគ្រូ Freestyle និង Tricking។',
    crumb: 'ការងារជាគ្រូបង្វឹក',
  },
  '/locations': {
    title: 'សាខាតេក្វាន់ដូនៅភ្នំពេញ៖ សែនសុខ និងអូឡាំពិក',
    description:
      'ហ្វឹកហាត់តេក្វាន់ដូនៅភ្នំពេញ នៅទីស្នាក់ការកណ្តាលគោកឃ្លាង (សែនសុខ) ឬពហុកីឡដ្ឋានជាតិអូឡាំពិក៖ ម៉ោងសិក្សា ផែនទី និងផ្លូវទៅ។',
    crumb: 'សាខាហ្វឹកហាត់',
  },
  '/locations/kouk-khleang-sen-sok': {
    title: 'តេក្វាន់ដូនៅសែនសុខ (គោកឃ្លាង)',
    description:
      'ដូជាំងនៅគោកឃ្លាង ខណ្ឌសែនសុខ បើកពីថ្ងៃអង្គារដល់ថ្ងៃអាទិត្យ។ ថ្នាក់កុមារ យុវវ័យ និងមនុស្សពេញវ័យ។ អាសយដ្ឋាន ផែនទី និងកាលវិភាគ។',
    crumb: 'សែនសុខ (គោកឃ្លាង)',
    parent: '/locations',
  },
  '/locations/olympic-stadium': {
    title: 'តេក្វាន់ដូនៅពហុកីឡដ្ឋានជាតិអូឡាំពិក',
    description:
      'ថ្នាក់តេក្វាន់ដូព្រឹកថ្ងៃសៅរ៍ និងថ្ងៃអាទិត្យ នៅពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ។ ថ្នាក់ដំបូងឥតគិតថ្លៃ អាសយដ្ឋាន ផែនទី និងកាលវិភាគ។',
    crumb: 'ពហុកីឡដ្ឋានអូឡាំពិក',
    parent: '/locations',
  },
  '/pricing': {
    title: 'តម្លៃរៀនតេក្វាន់ដូនៅភ្នំពេញ',
    description: prices.offerOpen
      ? `សិស្សថ្មីនៅភ្នំពេញចាប់ផ្តើមត្រឹម ${start} រួមមានឯកសណ្ឋានពណ៌ស និងខែដំបូង បន្ទាប់មកបង់ ${month} ក្នុងមួយខែ ពេញមួយជីវិត។ ថ្នាក់ដំបូងឥតគិតថ្លៃ។`
      : `តម្លៃរៀនតេក្វាន់ដូនៅភ្នំពេញ៖ ចុះឈ្មោះ ${start} បន្ទាប់មក ${month} ក្នុងមួយខែ មានខែឥតគិតថ្លៃពេលបង់ជាមុន។ ថ្នាក់ដំបូងឥតគិតថ្លៃ។`,
    crumb: 'តម្លៃ',
  },
  '/programs/adult-taekwondo': {
    title: 'តេក្វាន់ដូសម្រាប់មនុស្សពេញវ័យនៅភ្នំពេញ',
    description:
      'ថ្នាក់តេក្វាន់ដូសម្រាប់មនុស្សពេញវ័យនៅភ្នំពេញ ស្វាគមន៍អ្នកចាប់ផ្តើមដំបូង៖ អ្វីដែលអ្នករៀន ខ្សែក្រវាត់ និងថ្នាក់ដំបូងឥតគិតថ្លៃ។',
    crumb: 'មនុស្សពេញវ័យ',
    parent: '/academy',
  },
  '/programs/teen-taekwondo': {
    title: 'តេក្វាន់ដូសម្រាប់យុវវ័យនៅភ្នំពេញ',
    description:
      'ថ្នាក់តេក្វាន់ដូសម្រាប់យុវវ័យអាយុ ១២ ដល់ ១៧ ឆ្នាំនៅភ្នំពេញ៖ Poomsae, Freestyle ការលោតទាត់ ម៉ោងរៀននៅដូជាំងពីរ និងថ្នាក់ដំបូងឥតគិតថ្លៃ។',
    crumb: 'យុវវ័យ',
    parent: '/academy',
  },
  '/programs/kids-taekwondo': {
    title: 'តេក្វាន់ដូសម្រាប់កុមារនៅភ្នំពេញ',
    description:
      'ថ្នាក់តេក្វាន់ដូសម្រាប់កុមារនៅភ្នំពេញ ចាប់ពីអាយុ ៤ ឆ្នាំ៖ អ្វីដែលកុមាររៀន ខ្សែក្រវាត់ និងថ្នាក់ដំបូងឥតគិតថ្លៃ នៅដូជាំងពីរ។',
    crumb: 'កុមារ',
    parent: '/academy',
  },
  '/anti-doping': {
    title: 'គោលការណ៍ប្រឆាំងសារធាតុញៀនកីឡា',
    description:
      'កីឡាកររបស់យើងប្រកួតដោយស្អាតស្អំ។ វិធានរបស់ WADA និង World Taekwondo ជាពាក្យសាមញ្ញ៖ ថ្នាំ អាហារបំប៉ន ការធ្វើតេស្ត និងទណ្ឌកម្ម។',
    crumb: 'ប្រឆាំងសារធាតុញៀនកីឡា',
  },
  '/equality': {
    title: 'គោលការណ៍សមភាព និងបរិយាប័ន្ន',
    description:
      'តេក្វាន់ដូសម្រាប់មនុស្សគ្រប់គ្នា។ របៀបដែលយើងប្រព្រឹត្តចំពោះសិស្សដោយយុត្តិធម៌ មិនថាភេទ សញ្ជាតិ សាសនា អាយុ ពិការភាព ឬប្រាក់ចំណូល។',
    crumb: 'សមភាព និងបរិយាប័ន្ន',
  },
  '/privacy': {
    title: 'គោលការណ៍ឯកជនភាព',
    description:
      'របៀបដែល អុីនហ្វីនីធី តេក្វាន់ដូ រក្សាទុកព័ត៌មានសិស្ស ព័ត៌មានសុខភាពពេលអាសន្ន ការចុះបញ្ជី Dan នៅ Kukkiwon និងការយល់ព្រមលើរូបថត។',
    crumb: 'គោលការណ៍ឯកជនភាព',
  },
  '/safeguarding': {
    title: 'គោលការណ៍ការពារកុមារ និងកីឡាសុវត្ថិភាព',
    description:
      'របៀបដែលយើងរក្សាសុវត្ថិភាពកុមារ និងសិស្សនៅដូជាំង៖ វិធានសម្រាប់គ្រូ ការប៉ះពាល់ រូបថត និងសារ ព្រមទាំងរបៀបប្រាប់យើងពេលមានការព្រួយបារម្ភ។',
    crumb: 'ការពារកុមារ',
  },
  '/terms': {
    title: 'លក្ខខណ្ឌនៃសេវាកម្ម',
    description:
      'លក្ខខណ្ឌនៃសេវាកម្មរបស់ អុីនហ្វីនីធី តេក្វាន់ដូ៖ វិធានសមាជិកភាព ហានិភ័យក្នុងការហ្វឹកហាត់ វិន័យក្នុងដូជាំង និងការប្រឡង Kukkiwon។',
    crumb: 'លក្ខខណ្ឌនៃសេវាកម្ម',
  },
}

const KEYWORDS = ['អុីនហ្វីនីធី តេក្វាន់ដូ', 'តេក្វាន់ដូ', 'តេក្វាន់ដូ ភ្នំពេញ', 'រៀនតេក្វាន់ដូ']

/** The metadata of a Khmer page, from the address of its English one: `khmerMetadata('/pricing')`. */
export function khmerMetadata(path: KhmerPage): Metadata {
  const { title, description } = KHMER_SEO[path]
  return pageMetadata({ title, description, path, keywords: [title, ...KEYWORDS], lang: 'km' })
}

/** Where a Khmer page sits, in Khmer names and Khmer addresses. */
export function khmerBreadcrumb(path: KhmerPage) {
  const { parent } = KHMER_SEO[path]
  const trail: KhmerPage[] = ['/', ...(parent ? [parent] : []), ...(path === '/' ? [] : [path])]
  return buildBreadcrumbJsonLd(trail.map((page) => ({ name: KHMER_SEO[page].crumb, path: khmerPath(page) })))
}

/** The questions a Khmer page answers, in the Khmer words written on it. One without Khmer is left out. */
export function khmerFaq(entries: { question: Localized; answer: Localized }[], path: KhmerPage) {
  const items = entries.flatMap(({ question, answer }) => (question.km && answer.km ? [{ question: question.km, answer: answer.km }] : []))
  return buildFaqJsonLd(items, khmerPath(path), 'km')
}
