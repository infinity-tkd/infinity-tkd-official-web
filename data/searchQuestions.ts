/**
 * ==============================================================================
 * THE SEARCH MAP: every question people ask, and the ONE page that answers it
 * ==============================================================================
 * Two lists the academy works from, kept in one place so no question is answered twice:
 *
 *   1. "Search question opportunities": the questions parents and beginners type into Google and ask AI assistants,
 *      each with the page that owns the answer. A question has exactly one home. Other pages may LINK to the
 *      answer (`more`, `related`) but never repeat it: two pages answering the same question compete with each
 *      other in search and read as copy-paste to an AI assistant. Where the blog has a full article on a question that
 *      is answered in a few lines elsewhere (/faq, /belt-journey, the library), the short answer links to it (`more`).
 *   2. "Content pillars and keyword clusters" (A to E): the five themes the blog is organised around. A blog post's
 *      category is its pillar, and the pillar says which pages the post leads on to. The keywords are the owner's
 *      list of 49 articles (2026-12-23), one search phrase for one page (tests/unit/articles.test.ts).
 *
 * Where an answer lives:
 *   answer-box  a short answer box on the page (components/seo/AnswerBox.tsx), written here
 *   faq         a question and answer on a page of questions (/faq, /belt-journey)
 *   article     the first paragraph of a blog post (content/blog/<slug>.md); that paragraph is the direct answer.
 *               Its Khmer version (content/blog-km/<slug>.md, at /km/blog/<slug>) is the same article in another
 *               language, not a second answer: the two pages name each other as translations (hreflang).
 *
 * tests/unit/searchQuestions.test.ts keeps this honest: every home is a real page, no two questions share a home
 * and an anchor, answers are 30-70 words, no two answers share a sentence, every blog post belongs to a pillar.
 *
 * Wording rules (see the audit): a direct answer is 40-60 words and states only what can be shown to be true.
 * Prices are NOT typed into answers: they come from content/pricing.json (lib/answers.ts). Children start from age 4
 * (the owner, 2026-12-22).
 * Khmer text here needs a native speaker's read before it is relied on.
 * ==============================================================================
 */

export type Lang = 'en' | 'km'

/** Text in English and, where it exists, Khmer. A missing Khmer text shows the English one. */
export interface Localized {
  en: string
  km?: string
}

export type PillarId = 'A' | 'B' | 'C' | 'D' | 'E'

export const QUESTION_IDS = [
  'learn-in-phnom-penh',
  'class-cost',
  'start-age',
  'what-is-taekwondo',
  'benefits-for-children',
  'discipline-and-confidence',
  'adults-and-beginners-over-30',
  'taekwondo-vs-karate-kun-khmer-bokator',
  'five-tenets',
  'leadership',
  'black-belt-time',
  'poom-vs-dan',
  'taegeuk-poomsae',
  'beginners-first-class',
  'child-safety',
  'book-free-trial',
] as const

export type QuestionId = (typeof QUESTION_IDS)[number]

export interface SearchQuestion {
  id: QuestionId
  /** Where the question came from: the owner's table of search questions, or a content pillar's keywords. */
  source: 'search-table' | 'pillar'
  question: Localized
  /**
   * The one page that answers it in full, from the site root. `#id` points at the answer on a page that answers
   * several questions. For a blog post this is `/blog/<slug>`.
   */
  home: string
  delivery: 'answer-box' | 'faq' | 'article'
  /** The languages the owner's table asks for. Which of them exist today is told by `answer.km`, and for an article by its published Khmer version. */
  wanted: Lang[]
  pillar?: PillarId
  /**
   * The direct answer, 40-60 words. `computed` means lib/answers.ts builds it from the site's own data (the cost
   * question reads the prices in content/pricing.json, so a price change cannot leave a wrong answer behind).
   * Articles have none here: their first paragraph is the answer.
   */
  answer?: Localized | 'computed'
  /** Pages that carry the part the answer cannot (a branch's own timetable). Linked from the answer, never copied into it. */
  more?: { href: string; label: Localized }[]
  /** Other questions to offer next. Shown as links under the page; keep to three. */
  related: QuestionId[]
  /** The day the answer was last checked against the site's facts, YYYY-MM-DD. Shown with the answer. */
  updated: string
}

const CHECKED = '2026-12-10'

export const SEARCH_QUESTIONS: SearchQuestion[] = [
  // ---- From "Search question opportunities" ------------------------------------------------------------------------
  {
    id: 'learn-in-phnom-penh',
    source: 'search-table',
    question: {
      en: 'Where can I learn Taekwondo in Phnom Penh?',
      km: 'តើខ្ញុំអាចរៀនតេក្វាន់ដូនៅភ្នំពេញនៅឯណា?',
    },
    home: '/#learn-in-phnom-penh',
    delivery: 'answer-box',
    wanted: ['en', 'km'],
    answer: {
      en: 'You can learn Taekwondo in Phnom Penh at Infinity Taekwondo, which teaches kids, teens and adults at two dojangs: the headquarters in Kouk Khleang, Sen Sok, and a branch at the National Olympic Stadium. Classes follow the Kukkiwon curriculum, and your first class is free.',
      km: 'អ្នកអាចរៀនតេក្វាន់ដូនៅភ្នំពេញនៅ អុីនហ្វីនីធី តេក្វាន់ដូ ដែលបង្រៀនកុមារ យុវជន និងមនុស្សពេញវ័យនៅដូជាំង (Dojang) ពីរ គឺទីស្នាក់ការកណ្តាលនៅគោកឃ្លាង ខណ្ឌសែនសុខ និងសាខានៅពហុកីឡដ្ឋានជាតិអូឡាំពិក។ ថ្នាក់រៀនតាមកម្មវិធី Kukkiwon ហើយថ្នាក់រៀនដំបូងរបស់អ្នកមិនគិតថ្លៃទេ។',
    },
    more: [
      { href: '/locations/kouk-khleang-sen-sok', label: { en: 'Kouk Khleang (Sen Sok) dojang', km: 'សាខាគោកឃ្លាង (ខណ្ឌសែនសុខ)' } },
      { href: '/locations/olympic-stadium', label: { en: 'Olympic Stadium dojang', km: 'សាខាពហុកីឡដ្ឋានជាតិអូឡាំពិក' } },
    ],
    related: ['class-cost', 'start-age', 'beginners-first-class'],
    updated: CHECKED,
  },
  {
    id: 'class-cost',
    source: 'search-table',
    question: {
      en: 'How much do Taekwondo classes cost in Phnom Penh?',
      km: 'តើថ្នាក់តេក្វាន់ដូនៅភ្នំពេញមានតម្លៃប៉ុន្មាន?',
    },
    home: '/pricing#class-cost',
    delivery: 'answer-box',
    wanted: ['en', 'km'],
    answer: 'computed',
    related: ['learn-in-phnom-penh', 'start-age', 'book-free-trial'],
    updated: '2026-12-22',
  },
  {
    id: 'start-age',
    source: 'search-table',
    question: {
      en: 'What age can a child start Taekwondo?',
      km: 'តើកុមារអាចចាប់ផ្តើមរៀនតេក្វាន់ដូនៅអាយុប៉ុន្មាន?',
    },
    home: '/faq#start-age',
    delivery: 'faq',
    wanted: ['en', 'km'],
    pillar: 'C',
    answer: {
      en: 'Infinity Taekwondo takes children from age 4. There is no official minimum age in Taekwondo, because each school sets its own. What matters is that a child can follow simple instructions and take turns. Our youngest group, Little Tigers, is for ages 4 to 6. Book a free trial class and the coaches can help you decide whether your child is ready.',
      km: 'អុីនហ្វីនីធី តេក្វាន់ដូ ទទួលកុមារចាប់ពីអាយុ ៤ ឆ្នាំឡើងទៅ។ តេក្វាន់ដូមិនមានអាយុអប្បបរមាផ្លូវការទេ ព្រោះសាលានីមួយៗកំណត់ដោយខ្លួនឯង។ អ្វីដែលសំខាន់គឺកុមារអាចធ្វើតាមការណែនាំសាមញ្ញ និងរង់ចាំវេនរបស់ខ្លួនបាន។ ក្រុមតូចជាងគេរបស់យើង Little Tigers សម្រាប់កុមារអាយុ ៤ ដល់ ៦ ឆ្នាំ។ សូមចុះឈ្មោះរៀនសាកល្បងឥតគិតថ្លៃ ហើយគ្រូបង្វឹកអាចជួយអ្នកសម្រេចថាកូនរបស់អ្នករួចរាល់ឬនៅ។',
    },
    more: [
      { href: '/programs/kids-taekwondo', label: { en: 'Kids Taekwondo classes and age groups', km: 'ថ្នាក់តេក្វាន់ដូសម្រាប់កុមារ និងក្រុមអាយុ' } },
      { href: '/blog/best-age-to-start-taekwondo', label: { en: 'What each age can do, from 4 to 12' } },
    ],
    related: ['benefits-for-children', 'child-safety', 'beginners-first-class'],
    updated: '2026-12-22',
  },
  {
    id: 'what-is-taekwondo',
    source: 'search-table',
    question: { en: 'What is Taekwondo?', km: 'តើតេក្វាន់ដូជាអ្វី?' },
    home: '/library/history/what-is-taekwondo',
    delivery: 'answer-box',
    wanted: ['en', 'km'],
    pillar: 'A',
    answer: {
      en: 'Taekwondo is a Korean martial art and Olympic sport known for its kicks, its patterns (poomsae) and its sparring (kyorugi). The name means "the way of the foot and the fist". People of all ages can train, and students progress through coloured belts up to black belt.',
      km: 'តេក្វាន់ដូជាក្បាច់គុនកូរ៉េ និងកីឡាអូឡាំពិក ដែលស្គាល់ដោយការទាត់ មេគុន (Poomsae) និងការប្រកួតជាគូ (Kyorugi)។ ឈ្មោះនេះមានន័យថា «មាគ៌ានៃជើង និងកណ្តាប់ដៃ»។ មនុស្សគ្រប់វ័យអាចហាត់បាន ហើយសិស្សរីកចម្រើនតាមខ្សែក្រវាត់ពណ៌ រហូតដល់ខ្សែក្រវាត់ខ្មៅ។',
    },
    more: [{ href: '/blog/what-is-taekwondo', label: { en: 'What is Taekwondo? A full guide for beginners' } }],
    related: ['five-tenets', 'black-belt-time', 'taekwondo-vs-karate-kun-khmer-bokator'],
    updated: CHECKED,
  },
  {
    id: 'benefits-for-children',
    source: 'search-table',
    question: {
      en: 'What are the benefits of Taekwondo for children?',
      km: 'តើតេក្វាន់ដូមានអត្ថប្រយោជន៍អ្វីខ្លះសម្រាប់កុមារ?',
    },
    home: '/blog/is-taekwondo-good-for-kids',
    delivery: 'article',
    wanted: ['en', 'km'],
    pillar: 'C',
    related: ['discipline-and-confidence', 'start-age', 'child-safety'],
    updated: CHECKED,
  },
  {
    id: 'discipline-and-confidence',
    source: 'search-table',
    question: {
      en: 'How does Taekwondo develop discipline and confidence?',
      km: 'តើតេក្វាន់ដូអភិវឌ្ឍវិន័យ និងទំនុកចិត្តដោយរបៀបណា?',
    },
    home: '/blog/taekwondo-discipline',
    delivery: 'article',
    wanted: ['en', 'km'],
    pillar: 'B',
    related: ['five-tenets', 'leadership', 'benefits-for-children'],
    updated: CHECKED,
  },
  {
    id: 'adults-and-beginners-over-30',
    source: 'search-table',
    question: { en: 'Is Taekwondo suitable for adults or beginners over 30?' },
    home: '/programs/adult-taekwondo#adults-and-beginners-over-30',
    delivery: 'answer-box',
    wanted: ['en'],
    answer: {
      en: 'Yes. Adults of any age can start Taekwondo, and many begin in their 30s, 40s or later. Classes start at beginner level and build fitness and flexibility gradually, so you can train at your own pace. If you have a medical condition or an old injury, check with your doctor before your first class.',
    },
    more: [{ href: '/blog/starting-taekwondo-as-an-adult', label: { en: 'Starting at 30, 40, 50 and up' } }],
    related: ['beginners-first-class', 'black-belt-time', 'class-cost'],
    updated: CHECKED,
  },
  {
    id: 'taekwondo-vs-karate-kun-khmer-bokator',
    source: 'search-table',
    question: {
      en: 'How is Taekwondo different from karate, Kun Khmer or Bokator?',
      km: 'តើតេក្វាន់ដូខុសពីការ៉ាតេ គុនខ្មែរ ឬ Bokator យ៉ាងដូចម្តេច?',
    },
    home: '/blog/taekwondo-kun-khmer-bokator',
    delivery: 'article',
    wanted: ['en', 'km'],
    pillar: 'A',
    related: ['what-is-taekwondo', 'taegeuk-poomsae', 'beginners-first-class'],
    updated: CHECKED,
  },
  {
    id: 'five-tenets',
    source: 'search-table',
    question: {
      en: 'What are the five tenets of Taekwondo?',
      km: 'តើគុណធម៌ទាំង ៥ របស់តេក្វាន់ដូជាអ្វីខ្លះ?',
    },
    home: '/library/history/taekwondo-philosophy-five-tenets-theory-of-power',
    delivery: 'answer-box',
    wanted: ['en', 'km'],
    pillar: 'B',
    answer: {
      en: 'The five tenets of Taekwondo are Courtesy (Yeui), Integrity (Yeomchi), Perseverance (Innae), Self-Control (Geukgi) and Indomitable Spirit (Baekjeolbulgul). Together they form the moral code of the art, and students practice them in class and in everyday life, not only on the mat.',
      km: 'គុណធម៌ទាំង ៥ របស់តេក្វាន់ដូគឺ ការគួរសម (Yeui) ភាពស្មោះត្រង់ (Yeomchi) ការអត់ធ្មត់ (Innae) ការទប់ចិត្ត (Geukgi) និងស្មារតីមិនចុះចាញ់ (Baekjeolbulgul)។ គុណធម៌ទាំងនេះជាក្រមសីលធម៌នៃក្បាច់គុន ហើយសិស្សអនុវត្តទាំងក្នុងថ្នាក់ និងក្នុងជីវិតប្រចាំថ្ងៃ មិនមែនតែលើកម្រាលប៉ុណ្ណោះទេ។',
    },
    more: [{ href: '/blog/taekwondo-tenets-for-kids', label: { en: 'The five tenets for kids, with ideas for home' } }],
    related: ['discipline-and-confidence', 'leadership', 'what-is-taekwondo'],
    updated: CHECKED,
  },
  {
    id: 'leadership',
    source: 'search-table',
    question: { en: 'How does Taekwondo develop leadership?' },
    home: '/blog/leadership-in-the-dojang',
    delivery: 'article',
    wanted: ['en'],
    pillar: 'B',
    related: ['five-tenets', 'discipline-and-confidence', 'black-belt-time'],
    updated: CHECKED,
  },
  {
    id: 'black-belt-time',
    source: 'search-table',
    question: {
      en: 'How long does it take to get a Kukkiwon black belt?',
      km: 'តើត្រូវចំណាយពេលប៉ុន្មានដើម្បីទទួលបានខ្សែក្រវាត់ខ្មៅ Kukkiwon?',
    },
    home: '/belt-journey#black-belt-time',
    delivery: 'faq',
    wanted: ['en', 'km'],
    pillar: 'A',
    answer: {
      en: 'The Infinity Taekwondo syllabus is planned around two years or more of regular training from a first class to a 1st Dan black belt, passing through the colour belts in order. Exact timing depends on attendance and on being ready at each test. A Kukkiwon black belt is a Dan rank certified by Kukkiwon, the World Taekwondo Headquarters in Seoul.',
      km: 'កម្មវិធីសិក្សារបស់ អុីនហ្វីនីធី តេក្វាន់ដូ ត្រូវបានរៀបចំសម្រាប់ការហាត់ទៀងទាត់ពីរឆ្នាំ ឬច្រើនជាងនេះ ចាប់ពីថ្នាក់រៀនដំបូងរហូតដល់ខ្សែក្រវាត់ខ្មៅ Dan ទី ១ ដោយឆ្លងកាត់ខ្សែក្រវាត់ពណ៌តាមលំដាប់។ ពេលវេលាពិតប្រាកដអាស្រ័យលើការចូលរួមហាត់ និងការត្រៀមខ្លួននៅការប្រឡងនីមួយៗ។ ខ្សែក្រវាត់ខ្មៅ Kukkiwon ជាឋានៈ Dan ដែលបញ្ជាក់ដោយ Kukkiwon ជាទីស្នាក់ការកណ្តាល World Taekwondo នៅទីក្រុងសេអ៊ូល។',
    },
    more: [
      { href: '/blog/how-long-to-get-black-belt', label: { en: 'How long a black belt takes, step by step' } },
      { href: '/blog/kukkiwon-certificate-cambodia', label: { en: 'How Kukkiwon certificates work in Cambodia' } },
    ],
    related: ['poom-vs-dan', 'taegeuk-poomsae', 'class-cost'],
    updated: CHECKED,
  },
  {
    id: 'poom-vs-dan',
    source: 'search-table',
    question: { en: 'What is the difference between Poom and Dan?' },
    home: '/belt-journey#poom-vs-dan',
    delivery: 'faq',
    wanted: ['en'],
    pillar: 'A',
    answer: {
      en: 'Poom and Dan are both Kukkiwon black belt ranks. Poom is the rank for students under 15 and is shown by a red-and-black belt. Dan is the rank from age 15, shown by a black belt. A Poom holder can apply to convert to the matching Dan after turning 15, and Kukkiwon issues both certificates.',
    },
    more: [{ href: '/blog/poom-vs-dan', label: { en: 'Poom and Dan ranks explained' } }],
    related: ['black-belt-time', 'taegeuk-poomsae', 'start-age'],
    updated: CHECKED,
  },
  {
    id: 'taegeuk-poomsae',
    source: 'search-table',
    question: { en: 'What are the Taegeuk poomsae?', km: 'តើ Taegeuk Poomsae ជាអ្វី?' },
    home: '/library/poomsae#taegeuk-poomsae',
    delivery: 'answer-box',
    wanted: ['en', 'km'],
    pillar: 'A',
    answer: {
      en: 'The Taegeuk poomsae are the eight standard forms, Taegeuk 1 to 8, that every Kukkiwon and World Taekwondo student learns on the way to black belt. Each form is named after one of eight trigrams and is learned in order through the colour belts, building stances, blocks, strikes and kicks.',
      km: 'Taegeuk Poomsae ជាមេគុនស្តង់ដារទាំងប្រាំបី គឺ Taegeuk ១ ដល់ ៨ ដែលសិស្ស Kukkiwon និង World Taekwondo គ្រប់រូបរៀនតាមផ្លូវទៅកាន់ខ្សែក្រវាត់ខ្មៅ។ មេគុននីមួយៗយកឈ្មោះតាមត្រីគ្រាមមួយក្នុងចំណោមប្រាំបី ហើយរៀនតាមលំដាប់តាមខ្សែក្រវាត់ពណ៌ ដើម្បីបណ្តុះជំហរ ការរារាំង ការវាយ និងការទាត់។',
    },
    related: ['black-belt-time', 'poom-vs-dan', 'what-is-taekwondo'],
    updated: CHECKED,
  },
  {
    id: 'beginners-first-class',
    source: 'search-table',
    question: {
      en: 'What should beginners know before their first class?',
      km: 'តើអ្នកចាប់ផ្តើមគួរដឹងអ្វីខ្លះមុនថ្នាក់ដំបូង?',
    },
    home: '/blog/what-to-expect-at-your-first-taekwondo-class',
    delivery: 'article',
    wanted: ['en', 'km'],
    pillar: 'C',
    related: ['start-age', 'adults-and-beginners-over-30', 'book-free-trial'],
    updated: CHECKED,
  },

  // ---- From the content pillars: questions the keyword clusters point at, not in the table above -------------------
  {
    id: 'child-safety',
    source: 'pillar',
    question: {
      en: 'Is Taekwondo safe for children?',
      km: 'តើតេក្វាន់ដូមានសុវត្ថិភាពសម្រាប់កុមារឬទេ?',
    },
    home: '/faq#child-safety',
    delivery: 'faq',
    wanted: ['en', 'km'],
    pillar: 'C',
    answer: {
      en: "Taekwondo is a contact sport, so bumps and bruises can happen, but a well-run children's class keeps the risk low. Look for a proper warm-up, supervised drills, protective gear for any sparring, and coaches who stop unsafe play. You can read how we approach child protection on our Safeguarding page.",
      km: 'តេក្វាន់ដូជាកីឡាដែលមានការប៉ះពាល់ខ្លួន ដូច្នេះអាចមានការជាំ ឬរបួសស្រាលៗ ប៉ុន្តែថ្នាក់កុមារដែលគ្រប់គ្រងបានល្អរក្សាហានិភ័យឱ្យទាប។ សូមរកមើលការឡើងកម្តៅរាងកាយត្រឹមត្រូវ ការហាត់ក្រោមការត្រួតពិនិត្យ ឧបករណ៍ការពារសម្រាប់ការប្រកួតហាត់ និងគ្រូបង្វឹកដែលបញ្ឈប់ការលេងគ្រោះថ្នាក់។ អ្នកអាចអានអំពីរបៀបដែលយើងការពារកុមារនៅទំព័រ Safeguarding។',
    },
    more: [
      { href: '/safeguarding', label: { en: 'Safeguarding & Safe Sport policy', km: 'គោលការណ៍ Safeguarding និងកីឡាមានសុវត្ថិភាព' } },
      { href: '/blog/is-taekwondo-safe-for-kids', label: { en: 'Injury figures, and what to ask any club' } },
    ],
    related: ['start-age', 'benefits-for-children', 'book-free-trial'],
    updated: CHECKED,
  },
  {
    id: 'book-free-trial',
    source: 'pillar',
    question: {
      en: 'How do I book a free Taekwondo trial class?',
      km: 'តើខ្ញុំអាចចុះឈ្មោះរៀនសាកល្បងតេក្វាន់ដូឥតគិតថ្លៃដោយរបៀបណា?',
    },
    home: '/faq#book-free-trial',
    delivery: 'faq',
    wanted: ['en', 'km'],
    pillar: 'C',
    answer: {
      en: 'Fill in the short form on the free class page, or message us on WhatsApp or Telegram. Tell us the age of the student, which dojang is closer to you and which day suits you. We will confirm the time, and your first class is free with no commitment to join.',
      km: 'សូមបំពេញទម្រង់ខ្លីនៅទំព័រថ្នាក់ឥតគិតថ្លៃ ឬផ្ញើសារមកយើងតាម WhatsApp ឬ Telegram។ ប្រាប់យើងពីអាយុសិស្ស ដូជាំង (Dojang) មួយណាជិតអ្នក និងថ្ងៃណាងាយស្រួលសម្រាប់អ្នក។ យើងនឹងបញ្ជាក់ម៉ោង ហើយថ្នាក់ដំបូងរបស់អ្នកមិនគិតថ្លៃ ដោយមិនតម្រូវឱ្យចូលរៀនបន្តទេ។',
    },
    more: [{ href: '/free-class', label: { en: 'Book a free class', km: 'កក់ថ្នាក់ឥតគិតថ្លៃ' } }],
    related: ['beginners-first-class', 'class-cost', 'learn-in-phnom-penh'],
    updated: CHECKED,
  },
]

export const QUESTIONS_BY_ID: Record<QuestionId, SearchQuestion> = Object.fromEntries(
  SEARCH_QUESTIONS.map((question) => [question.id, question])
) as Record<QuestionId, SearchQuestion>

/** The page a question lives on, without the #anchor. */
export const homePath = (question: Pick<SearchQuestion, 'home'>) => question.home.split('#')[0]

/* -------------------------------------------------------------------------------------------
 * Content pillars
 * ----------------------------------------------------------------------------------------- */

export interface Pillar {
  id: PillarId
  /** The pillar's name is also the blog category its posts carry (the owner's wording, so the category page and its address match the plan). */
  name: string
  /** The owner's note on what the pillar is for. Internal: it is never shown on the site. */
  purpose: string
  /** What a visitor reads at the top of the pillar's blog category page. Plain statements only: no numbers, no claims about results. */
  description: string
  /** Keyword clusters: the search phrase and the ONE page that targets it (null = no page yet, the next article). */
  clusters: { keyword: string; home: string | null }[]
  /** Where a post in this pillar leads on to, shown under the post. */
  linksInto: { href: string; label: string }[]
}

export const PILLARS: Pillar[] = [
  {
    id: 'A',
    name: 'Taekwondo Education',
    purpose: 'Answer "what is" and comparison questions',
    description: 'Plain answers to what Taekwondo is, how belts and Kukkiwon certificates work, and how it compares with other martial arts.',
    clusters: [
      { keyword: 'what is taekwondo', home: '/blog/what-is-taekwondo' },
      { keyword: 'how long to get a black belt in taekwondo', home: '/blog/how-long-to-get-black-belt' },
      { keyword: 'kukkiwon black belt cambodia', home: '/blog/kukkiwon-certificate-cambodia' },
      { keyword: 'taekwondo vs karate for kids', home: '/blog/taekwondo-vs-karate-for-kids' },
      { keyword: 'poom vs dan', home: '/blog/poom-vs-dan' },
      { keyword: 'kukkiwon vs world taekwondo', home: '/blog/kukkiwon-vs-world-taekwondo' },
      { keyword: 'taekwondo vs kun khmer', home: '/blog/taekwondo-kun-khmer-bokator' },
      { keyword: 'taekwondo korean terms', home: '/blog/taekwondo-korean-terms' },
      { keyword: 'freestyle poomsae', home: '/blog/what-is-freestyle-poomsae' },
      { keyword: 'taekwondo tenets for kids', home: '/blog/taekwondo-tenets-for-kids' },
      { keyword: 'wt vs itf taekwondo', home: '/blog/wt-vs-itf-taekwondo' },
      { keyword: 'taekwondo board breaking', home: '/blog/board-breaking-kyukpa' },
      { keyword: 'taekwondo belt order', home: '/blog/taekwondo-belt-system-explained' },
      { keyword: 'poomsae vs kyorugi', home: '/blog/poomsae-vs-kyorugi' },
      { keyword: 'kukkiwon black belt test', home: '/blog/kukkiwon-black-belt-test' },
      { keyword: 'how to tie a taekwondo belt', home: '/blog/how-to-tie-a-taekwondo-belt' },
      { keyword: 'is taekwondo good for self defence', home: '/blog/is-taekwondo-good-for-self-defence' },
      { keyword: 'how fast is a taekwondo kick', home: '/blog/how-fast-is-a-taekwondo-kick' },
      { keyword: 'kihap meaning', home: '/blog/why-we-shout-kihap' },
    ],
    linksInto: [
      { href: '/library', label: 'Taekwondo Library: techniques, forms and history' },
      { href: '/belt-journey', label: 'Belt journey: every rank from white belt to 2nd Dan' },
    ],
  },
  {
    id: 'B',
    name: 'Personal Development',
    purpose: 'Show the outcomes parents pay for',
    description: 'How Taekwondo training builds discipline, confidence, self-control and leadership, on the mat and in everyday life.',
    clusters: [
      { keyword: 'taekwondo discipline', home: '/blog/taekwondo-discipline' },
      { keyword: 'taekwondo confidence', home: '/blog/taekwondo-confidence' },
      { keyword: 'taekwondo etiquette', home: '/blog/taekwondo-etiquette' },
      { keyword: 'taekwondo self control', home: '/blog/taekwondo-self-control' },
      { keyword: 'goal setting for kids', home: '/blog/goal-setting-with-belts' },
      { keyword: 'martial arts focus kids', home: '/blog/taekwondo-focus-school' },
      { keyword: 'taekwondo leadership', home: '/blog/leadership-in-the-dojang' },
      { keyword: 'failing a belt test', home: '/blog/failing-a-belt-test' },
      { keyword: 'taekwondo perseverance', home: '/blog/white-belt-who-never-gave-up' },
      { keyword: 'taekwondo way of life', home: '/blog/taekwondo-way-of-life' },
      { keyword: 'do you need talent for taekwondo', home: '/blog/talent-in-taekwondo' },
      { keyword: 'humility in martial arts', home: '/blog/staying-humble-after-you-win' },
      { keyword: 'taekwondo philosophy books', home: '/blog/taekwondo-philosophy-books' },
      { keyword: 'sports technology careers', home: '/blog/sport-and-computer-careers' },
    ],
    linksInto: [
      { href: '/programs/kids-taekwondo', label: 'Kids Taekwondo classes' },
      { href: '/academy', label: 'Age groups for teens and adults (Academy)' },
    ],
  },
  {
    id: 'C',
    name: 'Children and Family',
    purpose: 'Win the parent decision',
    description: 'For parents deciding whether Taekwondo is right for their child: what children gain, the best age to start, safety, and what a first class is like.',
    clusters: [
      { keyword: 'is taekwondo good for kids', home: '/blog/is-taekwondo-good-for-kids' },
      { keyword: 'best age to start taekwondo', home: '/blog/best-age-to-start-taekwondo' },
      { keyword: 'taekwondo school phnom penh', home: '/blog/choose-taekwondo-school-phnom-penh' },
      { keyword: 'is taekwondo safe for kids', home: '/blog/is-taekwondo-safe-for-kids' },
      { keyword: 'taekwondo for shy kids', home: '/blog/taekwondo-for-shy-kids' },
      { keyword: 'after school activities phnom penh', home: '/blog/after-school-activities-phnom-penh' },
      { keyword: 'taekwondo belt test', home: '/blog/parent-guide-belt-test' },
      { keyword: 'what to bring to taekwondo class', home: '/blog/what-to-bring-to-taekwondo' },
      { keyword: 'martial arts for bullying', home: '/blog/taekwondo-and-bullying' },
      { keyword: 'family martial arts', home: '/blog/family-taekwondo' },
      { keyword: 'kids activities phnom penh', home: '/blog/kids-activities-phnom-penh' },
      { keyword: 'first taekwondo class', home: '/blog/what-to-expect-at-your-first-taekwondo-class' },
      { keyword: 'taekwondo for girls and women', home: '/blog/taekwondo-for-girls-and-women' },
      { keyword: 'child wants to quit taekwondo', home: '/blog/when-your-child-wants-to-quit' },
      { keyword: 'taekwondo cost phnom penh', home: '/blog/taekwondo-cost-one-year' },
      { keyword: 'does taekwondo make you taller', home: '/blog/does-taekwondo-make-you-taller' },
      { keyword: 'taekwondo adhd', home: '/blog/taekwondo-for-a-child-with-adhd' },
      { keyword: 'taekwondo autism', home: '/blog/taekwondo-for-autistic-children' },
      { keyword: 'what to eat before taekwondo', home: '/blog/what-to-eat-before-taekwondo' },
    ],
    linksInto: [
      { href: '/programs/kids-taekwondo', label: 'Kids Taekwondo classes' },
      { href: '/faq', label: 'Parent questions, answered' },
      { href: '/free-class', label: 'Book a free class' },
    ],
  },
  {
    id: 'D',
    name: 'Training and Performance',
    purpose: 'Serve current students, attract practitioners',
    description: 'Training advice for adults and students: stretching, higher kicks, practice at home, avoiding injuries and a first poomsae competition.',
    clusters: [
      { keyword: 'taekwondo for adults', home: '/blog/starting-taekwondo-as-an-adult' },
      { keyword: 'taekwondo stretching routine', home: '/blog/taekwondo-stretching-routine' },
      { keyword: 'practice poomsae at home', home: '/blog/practice-poomsae-at-home' },
      { keyword: 'training in hot weather', home: '/blog/training-in-hot-weather' },
      { keyword: 'how to kick higher', home: '/blog/how-to-kick-higher' },
      { keyword: 'poomsae competition tips', home: '/blog/first-poomsae-competition' },
      { keyword: 'taekwondo workout at home', home: '/blog/taekwondo-workout-at-home' },
      { keyword: 'taekwondo for fitness', home: '/blog/taekwondo-for-fitness' },
      { keyword: 'taekwondo injuries', home: '/blog/preventing-taekwondo-injuries' },
      { keyword: 'taekwondo tricking for beginners', home: '/blog/tricking-for-beginners' },
      { keyword: 'freestyle poomsae music', home: '/blog/freestyle-poomsae-music' },
      { keyword: 'learn taekwondo at home', home: '/blog/teach-yourself-taekwondo-at-home' },
      { keyword: 'taekwondo weight loss', home: '/blog/taekwondo-for-weight-loss' },
      { keyword: 'taekwondo heart rate', home: '/blog/smartwatch-heart-rate-taekwondo' },
      { keyword: 'taekwondo uniform size', home: '/blog/dobok-buying-guide' },
      { keyword: 'taekwondo shoes', home: '/blog/do-you-need-taekwondo-shoes' },
    ],
    linksInto: [
      { href: '/library', label: 'Taekwondo Library: techniques, forms and history' },
      { href: '/achievements', label: 'Results and medals' },
    ],
  },
  {
    id: 'E',
    name: 'Brand and Community',
    purpose: 'Proof and personality',
    description: 'The story, the coaches, grading days and results of the Infinity Taekwondo community in Phnom Penh.',
    clusters: [
      { keyword: 'infinity taekwondo story', home: '/blog/why-we-founded-infinity-taekwondo' },
      { keyword: 'taekwondo grading day', home: '/blog/inside-grading-day' },
      { keyword: 'taekwondo demonstration team', home: '/blog/behind-the-demo' },
      { keyword: 'infinity taekwondo branches', home: '/blog/which-dojang' },
      { keyword: 'taekwondo in cambodia', home: '/blog/taekwondo-in-cambodia' },
      { keyword: 'sampeah', home: '/blog/bow-and-sampeah' },
      { keyword: 'real results', home: '/achievements' },
      { keyword: 'coach profiles', home: '/community' },
      // The two articles of the owner's list that wait for something real: an event of 2027, and a student who says yes.
      { keyword: 'competition report', home: null },
      { keyword: 'student story', home: null },
    ],
    linksInto: [
      { href: '/about', label: 'About Infinity Taekwondo' },
      { href: '/about/facts', label: 'Fact sheet: founders, dojangs and hours' },
      { href: '/achievements', label: 'Results and medals' },
    ],
  },
]

export const pillarByCategory = (category: string) => PILLARS.find((pillar) => pillar.name === category)

/** What an answer box needs, with the text already built. Built on the server (lib/answers.ts), passed to the client. */
export interface AnswerEntry {
  id: QuestionId
  question: Localized
  answer: Localized
  updated: string
  more: { href: string; label: Localized }[]
}

/** A link to a question's home, for "related questions". */
export interface QuestionLink {
  /** A question's id, or the slug of an article a lesson leads on to (lib/articleLinks.ts). */
  id: string
  question: Localized
  href: string
  /** Where a Khmer reader is sent instead: set when the answer has a Khmer page of its own (an article's /km/ address). */
  hrefKm?: string
}
