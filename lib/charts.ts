/**
 * What stands on the free charts to print (/charts), taken from the website's own data, so a chart and the pages always say
 * the same. scripts/generate-charts.ts draws them; tests/unit/charts.test.ts fails when the data has changed since.
 */
import { createHash } from 'node:crypto'
import { siteSettings } from '@/config/siteSettings'
import { beltProgression } from '@/data/belts'
import { poomsaeItems } from '@/data/library/poomsae/poomsae'
import { dojangBranches } from '@/data/locations'
import khmerBelts from '@/data/words/belts.km'
import khmerBranches from '@/data/words/branches.km'

export type ChartLanguage = 'en' | 'km'
export type ChartId = 'belts' | 'taegeuk'

const WORDS = {
  en: {
    belts: {
      title: 'Taekwondo belt order',
      intro: 'Eight belts, from white to 2nd Dan, as we teach them at Infinity Taekwondo.',
      note: 'Other schools may use other colours between white and black.',
      columns: ['Belt', 'Rank', 'Forms to learn'],
    },
    taegeuk: {
      title: 'Taegeuk 1 to 8',
      intro: 'The eight coloured belt forms of Kukkiwon Taekwondo, with their signs and what they stand for.',
      note: 'Each form has its own sign of three lines, full or broken.',
    },
    free: 'Free to print and share',
    school: 'Infinity Taekwondo',
    /** Taegeuk 1 to 8. The English comes from the library. */
    meanings: null,
  },
  km: {
    belts: {
      title: 'លំដាប់ខ្សែក្រវាត់តេក្វាន់ដូ',
      intro: 'ខ្សែក្រវាត់ប្រាំបី ពីពណ៌ស រហូតដល់ ២ ដាន់ តាមការបង្រៀននៅអុីនហ្វីនីធី តេក្វាន់ដូ។',
      note: 'សាលាផ្សេងទៀតអាចប្រើពណ៌ខុសគ្នា នៅចន្លោះខ្សែក្រវាត់ស និងខ្មៅ។',
      columns: ['ខ្សែក្រវាត់', 'កម្រិត', 'ទម្រង់ដែលត្រូវរៀន'],
    },
    taegeuk: {
      title: 'Taegeuk ១ ដល់ ៨',
      intro: 'ទម្រង់ទាំងប្រាំបីសម្រាប់ខ្សែក្រវាត់ពណ៌ របស់តេក្វាន់ដូ Kukkiwon ជាមួយនិមិត្តសញ្ញា និងអត្ថន័យ។',
      note: 'ទម្រង់នីមួយៗមាននិមិត្តសញ្ញាផ្ទាល់ខ្លួន ដែលមានបន្ទាត់បី ពេញ ឬដាច់។',
    },
    free: 'បោះពុម្ព និងចែករំលែកបានដោយសេរី',
    school: 'អុីនហ្វីនីធី តេក្វាន់ដូ',
    meanings: ['មេឃ និងពន្លឺ', 'បឹង', 'ភ្លើង និងព្រះអាទិត្យ', 'ផ្គរលាន់', 'ខ្យល់', 'ទឹក', 'ភ្នំ', 'ដី'],
  },
}

/** "흰띠 (Huin-tti)" is written 흰띠 and read Huin-tti. */
const outside = (text: string) => text.replace(/\s*\(.*\)$/, '')
const inside = (text: string) => text.match(/\((.*)\)$/)?.[1] ?? ''

/** The eight Taegeuk forms in order, with the belt that learns each one. */
function taegeukForms(language: ChartLanguage) {
  return Array.from({ length: 8 }, (_, index) => {
    const id = `taegeuk-${index + 1}`
    const item = poomsaeItems.find((form) => form.id === id)
    const belt = beltProgression.find((step) => step.forms.includes(id))
    const sign = item?.taegeukPhilosophy
    if (!item?.romanized || !belt || !sign?.trigramLines || !sign.koreanTrigramName) throw new Error(`${id} is incomplete`)
    return {
      number: index + 1,
      name: item.romanized,
      hangul: outside(item.koreanName),
      // The library writes the sign's name in "태극 1장 (Keon / Heaven & Beginning)" and "건 (乾 / 天)".
      sign: inside(item.koreanName).split(' / ')[0],
      signHangul: outside(sign.koreanTrigramName),
      /** Top, middle, bottom: true is a full line. */
      lines: sign.trigramLines,
      meaning: WORDS[language].meanings?.[index] ?? outside(sign.naturalElement),
      belt: (language === 'km' && khmerBelts[belt.id]?.name) || belt.name,
      colour: belt.hex,
      edge: belt.borderHex,
    }
  })
}

function belts(language: ChartLanguage) {
  return beltProgression.map((belt) => {
    const words = language === 'km' ? khmerBelts[belt.id] : undefined
    return {
      name: words?.name ?? belt.name,
      hangul: outside(belt.koreanName),
      sound: inside(belt.koreanName),
      rank: words?.rankTitle ?? belt.rankTitle,
      forms: words?.poomsae ?? belt.poomsae,
      colour: belt.hex,
      edge: belt.borderHex,
    }
  })
}

export function chartContent(id: ChartId, language: ChartLanguage) {
  const words = WORDS[language]
  return {
    id,
    language,
    ...words[id],
    columns: id === 'belts' ? words.belts.columns : [],
    free: words.free,
    school: words.school,
    addresses: dojangBranches.map((branch) => {
      const { street, city } = { ...branch.address, ...(language === 'km' ? khmerBranches[branch.id]?.address : undefined) }
      return `${street}, ${city}`
    }),
    website: siteSettings.brand.canonicalDomain.replace('https://', ''),
    phone: dojangBranches[0].phone,
    belts: id === 'belts' ? belts(language) : [],
    forms: id === 'taegeuk' ? taegeukForms(language) : [],
  }
}
export type ChartContent = ReturnType<typeof chartContent>

/** Changes whenever anything printed on the chart changes. */
export const chartFingerprint = (id: ChartId, language: ChartLanguage) =>
  createHash('sha256').update(JSON.stringify(chartContent(id, language))).digest('hex').slice(0, 16)
