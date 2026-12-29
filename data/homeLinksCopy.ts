import type { Language } from '@/data/translations'

/** The words of the last block on the home page (components/home/ExploreSection.tsx): one line for each page it leads to. */
export interface HomeLinksCopy {
  title: string
  accent: string
  belts: { title: string; text: string }
  medals: { title: string }
  library: { title: string; text: string }
  articles: { title: string; text: string }
}

export const HOME_LINKS_COPY: Record<Language, HomeLinksCopy> = {
  en: {
    title: 'Find out',
    accent: 'more',
    belts: { title: 'The belts', text: 'Eight belts, from white to 2nd Dan. See what you learn at each one and what the test asks for.' },
    medals: { title: 'Our medals' },
    library: { title: 'Technique library', text: 'Kicks, stances, poomsae and rules, explained step by step.' },
    articles: { title: 'Articles', text: 'For parents and beginners: the right age, safety, belt tests and what to bring.' },
  },
  km: {
    title: 'ស្វែងយល់',
    accent: 'បន្ថែម',
    belts: { title: 'ខ្សែក្រវាត់', text: 'ខ្សែក្រវាត់ប្រាំបី ចាប់ពីពណ៌ស ដល់ ២ ដាន់។ មើលអ្វីដែលអ្នករៀននៅកម្រិតនីមួយៗ និងអ្វីដែលការប្រឡងតម្រូវ។' },
    medals: { title: 'មេដាយរបស់យើង' },
    library: { title: 'បណ្ណាល័យបច្ចេកទេស', text: 'ការទាត់ ជំហរ Poomsae និងវិធាន ពន្យល់ម្តងមួយជំហាន។' },
    articles: { title: 'អត្ថបទ', text: 'សម្រាប់ឪពុកម្តាយ និងអ្នកចាប់ផ្តើមថ្មី៖ អាយុសមស្រប សុវត្ថិភាព ការប្រឡងខ្សែក្រវាត់ និងអ្វីដែលត្រូវយកមក។' },
  },
  zh: {
    title: '了解',
    accent: '更多',
    belts: { title: '腰带级别', text: '从白带到黑带二段，共八个级别。看看每一级学什么、考什么。' },
    medals: { title: '我们的奖牌' },
    library: { title: '技术库', text: '腿法、步法、品势与规则，一步一步讲解。' },
    articles: { title: '文章', text: '写给家长和初学者：几岁开始、安全、升带考试，以及要带什么。' },
  },
  ko: {
    title: '더',
    accent: '알아보기',
    belts: { title: '띠', text: '흰띠부터 2단까지 여덟 단계. 단계마다 무엇을 배우고 심사에서 무엇을 보는지 확인하세요.' },
    medals: { title: '우리 메달' },
    library: { title: '기술 자료실', text: '발차기, 서기, 품새, 규칙을 한 단계씩 설명합니다.' },
    articles: { title: '글', text: '학부모와 초보자를 위한 글: 시작 나이, 안전, 승급 심사, 준비물.' },
  },
}
