/**
 * The words around a Khmer article (app/km/blog/[slug]/page.tsx): buttons, labels and the invitation at the end.
 * The article itself is in content/blog-km.
 *
 * Written by Claude; no native Khmer speaker is known to have read it.
 */
export const KHMER_ARTICLE_TEXT = {
  breadcrumb: 'ទីតាំងទំព័រ',
  home: 'ទំព័រដើម',
  blog: 'ប្លុក',
  allArticles: 'អត្ថបទទាំងអស់',
  /** The author shown for a post published by the academy itself. */
  academy: 'អុីនហ្វីនីធី តេក្វាន់ដូ',
  updated: 'ធ្វើបច្ចុប្បន្នភាព៖',
  /** "Read for about 5 minutes": the number goes between the two parts. */
  readingTime: { before: 'អានប្រហែល', after: 'នាទី' },
  contents: { title: 'ក្នុងអត្ថបទនេះ', nav: 'មាតិកា' },
  table: 'តារាង',
  question: 'សំណួរ',
  callouts: { note: 'ចំណាំ', tip: 'គន្លឹះ', warning: 'ប្រុងប្រយ័ត្ន', safety: 'សុវត្ថិភាពជាមុនសិន' },
  video: { title: 'វីដេអូ', play: 'ចាក់វីដេអូ៖', watch: 'មើលលើ YouTube', newTab: '(បើកក្នុងផ្ទាំងថ្មី)' },
  share: {
    label: 'ចែករំលែក',
    facebook: 'ចែករំលែកលើ Facebook',
    telegram: 'ចែករំលែកលើ Telegram',
    copy: 'ចម្លងតំណ',
    copied: 'បានចម្លងតំណ',
    announce: 'បានចម្លងតំណរួចហើយ',
    prompt: 'ចម្លងតំណនេះ៖',
  },
  invitation: {
    eyebrow: 'មកហ្វឹកហាត់ជាមួយយើង',
    title: 'ត្រៀមខ្លួនចូលហាត់ហើយឬនៅ?',
    description: 'កក់ថ្នាក់សាកល្បងឥតគិតថ្លៃនៅដូជាំងណាមួយក្នុងចំណោមដូជាំងទាំងពីររបស់យើងនៅភ្នំពេញ ហើយមកជួបក្រុមគ្រូបង្វឹក។',
    button: 'កក់ថ្នាក់ឥតគិតថ្លៃ',
    /** The one line in the middle of an article. */
    short: 'នៅជិតភ្នំពេញ? ថ្នាក់ដំបូងមិនគិតថ្លៃ ចាប់ពីអាយុ ៤ ឆ្នាំ។',
  },
}

/** The link on an English article to its Khmer version. */
export const READ_IN_KHMER = 'អានអត្ថបទនេះជាភាសាខ្មែរ'
