/**
 * The organisations on /collaborations and, the first four, on /about.
 *
 * Say only what can be shown: who they are, and in one line what they have to do with us. The earlier text here listed
 * joint camps, a club registration number and a camera lab that nobody could confirm, so it was removed. Add a
 * programme when it exists and the partner agrees to be named.
 */
export interface CollaborationItem {
  id: string
  name: string
  koreanName: string
  /** `follow`: we follow their rules or curriculum. `partner`: they work with us. */
  group: 'follow' | 'partner'
  kind: string
  /** A file in public/Collaboration. The initials are shown when there is none. */
  logo?: string
  place: string
  /** Only when it is public and certain. */
  establishedYear?: string
  websiteUrl?: string
  summary: string
  /** What they have to do with Infinity Taekwondo. */
  relation: string
  translations: Record<'km' | 'zh' | 'ko', { name: string; kind: string; summary: string; relation: string }>
}

export const collaborationsData: CollaborationItem[] = [
  {
    id: 'collab-wt',
    name: 'World Taekwondo (WT)',
    koreanName: '세계태권도연맹',
    group: 'follow',
    kind: 'International federation',
    logo: '/Collaboration/WorldTaekwondo.png',
    place: 'Seoul, South Korea',
    establishedYear: '1973',
    websiteUrl: 'https://www.worldtaekwondo.org',
    summary: 'The international federation for Taekwondo, recognised by the International Olympic Committee.',
    relation: 'We train recognized and freestyle poomsae to its competition rules.',
    translations: {
      km: {
        name: 'សហព័ន្ធតេក្វាន់ដូពិភពលោក (WT)',
        kind: 'សហព័ន្ធអន្តរជាតិ',
        summary: 'សហព័ន្ធអន្តរជាតិសម្រាប់តេក្វាន់ដូ ដែលទទួលស្គាល់ដោយគណៈកម្មាធិការអូឡាំពិកអន្តរជាតិ។',
        relation: 'យើងហ្វឹកហាត់ Poomsae ផ្លូវការ និង Freestyle Poomsae តាមច្បាប់ប្រកួតរបស់សហព័ន្ធនេះ។',
      },
      zh: {
        name: '世界跆拳道联盟 (WT)',
        kind: '国际联合会',
        summary: '国际奥委会承认的跆拳道国际联合会。',
        relation: '我们按照其竞赛规则训练公认品势与自由品势。',
      },
      ko: {
        name: '세계태권도연맹 (WT)',
        kind: '국제 연맹',
        summary: '국제올림픽위원회가 인정한 태권도 국제 연맹입니다.',
        relation: '연맹의 경기 규칙에 맞춰 공인품새와 자유품새를 수련합니다.',
      },
    },
  },
  {
    id: 'collab-kukkiwon',
    name: 'Kukkiwon',
    koreanName: '국기원',
    group: 'follow',
    kind: 'World Taekwondo Headquarters',
    logo: '/Collaboration/Kukkiwon.png',
    place: 'Seoul, South Korea',
    establishedYear: '1972',
    websiteUrl: 'https://www.kukkiwon.or.kr',
    summary: 'The World Taekwondo Headquarters in Seoul, which issues Poom and Dan certificates.',
    relation: 'We teach its curriculum, from Taegeuk 1 to the black belt forms, and prepare students for its Poom and Dan tests.',
    translations: {
      km: {
        name: 'គុកគីវ៉ុន (Kukkiwon)',
        kind: 'ទីស្នាក់ការកណ្តាលតេក្វាន់ដូពិភពលោក',
        summary: 'ទីស្នាក់ការកណ្តាលតេក្វាន់ដូពិភពលោកនៅទីក្រុងសេអ៊ូល ដែលចេញសញ្ញាបត្រ Poom និង Dan។',
        relation: 'យើងបង្រៀនតាមកម្មវិធីសិក្សារបស់ Kukkiwon ចាប់ពី Taegeuk 1 រហូតដល់ Poomsae ខ្សែក្រវាត់ខ្មៅ ហើយត្រៀមសិស្សសម្រាប់ការប្រឡង Poom និង Dan។',
      },
      zh: {
        name: '国技院 (Kukkiwon)',
        kind: '世界跆拳道总部',
        summary: '位于首尔的世界跆拳道总部，负责颁发品、段位证书。',
        relation: '我们教授其课程，从太极一章到黑带品势，并帮助学员准备品、段位考试。',
      },
      ko: {
        name: '국기원 (Kukkiwon)',
        kind: '세계태권도본부',
        summary: '서울에 있는 세계태권도본부로, 품증과 단증을 발급합니다.',
        relation: '태극 1장부터 유단자 품새까지 국기원 교육과정을 가르치고, 품·단 심사를 준비합니다.',
      },
    },
  },
  {
    id: 'collab-ctf',
    name: 'Cambodia Taekwondo Federation (CTF)',
    koreanName: '캄보디아 태권도 연맹',
    group: 'follow',
    kind: 'National federation',
    logo: '/Collaboration/CambodiaTaekwondoFederation.png',
    place: 'Phnom Penh, Cambodia',
    websiteUrl: 'https://olympic.org.kh/member-federations',
    summary: 'The national federation for Taekwondo in Cambodia, a member of the National Olympic Committee of Cambodia.',
    relation: 'It is responsible for the sport in Cambodia, including the national team our founders competed for.',
    translations: {
      km: {
        name: 'សហព័ន្ធកីឡាតេក្វាន់ដូកម្ពុជា (CTF)',
        kind: 'សហព័ន្ធជាតិ',
        summary: 'សហព័ន្ធជាតិសម្រាប់តេក្វាន់ដូនៅកម្ពុជា ជាសមាជិកនៃគណៈកម្មាធិការជាតិអូឡាំពិកកម្ពុជា។',
        relation: 'ទទួលខុសត្រូវលើកីឡានេះនៅកម្ពុជា រួមទាំងក្រុមជម្រើសជាតិដែលស្ថាបនិករបស់យើងបានប្រកួត។',
      },
      zh: {
        name: '柬埔寨跆拳道联合会 (CTF)',
        kind: '国家联合会',
        summary: '柬埔寨的国家跆拳道联合会，柬埔寨国家奥委会成员。',
        relation: '负责柬埔寨的跆拳道运动，包括我们两位创始人曾效力的国家队。',
      },
      ko: {
        name: '캄보디아 태권도 연맹 (CTF)',
        kind: '국가 연맹',
        summary: '캄보디아의 태권도 국가 연맹으로, 캄보디아 국가올림픽위원회 회원 단체입니다.',
        relation: '우리 창립자들이 뛰었던 국가대표팀을 포함해 캄보디아의 태권도를 책임집니다.',
      },
    },
  },
  {
    id: 'collab-cta',
    name: 'Cambodia Taekwondo Academy (CTA)',
    koreanName: '캄보디아 태권도 아카데미',
    group: 'partner',
    kind: 'Taekwondo academy',
    logo: '/Collaboration/CambodiaTaekwondoAcademy.png',
    place: 'Phnom Penh, Cambodia',
    summary: 'A Taekwondo academy in Phnom Penh.',
    relation: 'A fellow academy we work with on Taekwondo in Cambodia.',
    translations: {
      km: {
        name: 'បណ្ឌិត្យសភាតេក្វាន់ដូកម្ពុជា (CTA)',
        kind: 'សាលាតេក្វាន់ដូ',
        summary: 'សាលាតេក្វាន់ដូមួយនៅភ្នំពេញ។',
        relation: 'សាលាដៃគូដែលយើងធ្វើការជាមួយ ដើម្បីតេក្វាន់ដូនៅកម្ពុជា។',
      },
      zh: {
        name: '柬埔寨跆拳道学院 (CTA)',
        kind: '跆拳道学院',
        summary: '位于金边的一所跆拳道学院。',
        relation: '与我们一起推动柬埔寨跆拳道的同行学院。',
      },
      ko: {
        name: '캄보디아 태권도 아카데미 (CTA)',
        kind: '태권도 아카데미',
        summary: '프놈펜에 있는 태권도 아카데미입니다.',
        relation: '캄보디아 태권도를 위해 함께하는 동료 아카데미입니다.',
      },
    },
  },
  {
    id: 'collab-gravzero',
    name: 'Gravzero',
    koreanName: '그라브제로',
    group: 'partner',
    kind: 'Photo and video',
    logo: '/Collaboration/Gravzero.png',
    place: 'Phnom Penh, Cambodia',
    summary: 'A media team in Phnom Penh.',
    relation: 'Works with us on photos and videos of our Taekwondo.',
    translations: {
      km: {
        name: 'Gravzero',
        kind: 'រូបថត និងវីដេអូ',
        summary: 'ក្រុមផលិតមេឌៀនៅភ្នំពេញ។',
        relation: 'ធ្វើការជាមួយយើងលើរូបថត និងវីដេអូតេក្វាន់ដូរបស់យើង។',
      },
      zh: { name: 'Gravzero', kind: '摄影与视频', summary: '位于金边的媒体团队。', relation: '与我们合作拍摄跆拳道照片与视频。' },
      ko: { name: 'Gravzero', kind: '사진과 영상', summary: '프놈펜의 미디어 팀입니다.', relation: '우리 태권도의 사진과 영상을 함께 만듭니다.' },
    },
  },
  {
    id: 'collab-sela',
    name: 'Sela Studio',
    koreanName: '셀라 스튜디오',
    group: 'partner',
    kind: 'Design',
    place: 'Phnom Penh, Cambodia',
    summary: 'A design studio in Phnom Penh.',
    relation: 'Works with us on the look of Infinity Taekwondo.',
    translations: {
      km: { name: 'Sela Studio', kind: 'ការរចនា', summary: 'ស្ទូឌីយោរចនានៅភ្នំពេញ។', relation: 'ធ្វើការជាមួយយើងលើរូបរាងរបស់ អុីនហ្វីនីធី តេក្វាន់ដូ។' },
      zh: { name: 'Sela Studio', kind: '设计', summary: '位于金边的设计工作室。', relation: '与我们合作设计 Infinity 跆拳道的形象。' },
      ko: { name: '셀라 스튜디오', kind: '디자인', summary: '프놈펜의 디자인 스튜디오입니다.', relation: '인피니티 태권도의 디자인을 함께합니다.' },
    },
  },
  {
    id: 'collab-pla',
    name: 'Play-Based Learning Academy (PLA)',
    koreanName: '놀이 기반 학습 아카데미',
    group: 'partner',
    kind: 'School',
    place: 'Phnom Penh, Cambodia',
    summary: 'A school in Phnom Penh where young children learn through play.',
    relation: 'Works with us on Taekwondo for young children.',
    translations: {
      km: {
        name: 'Play-Based Learning Academy (PLA)',
        kind: 'សាលារៀន',
        summary: 'សាលារៀននៅភ្នំពេញ ដែលកុមារតូចៗរៀនតាមរយៈការលេង។',
        relation: 'ធ្វើការជាមួយយើងលើតេក្វាន់ដូសម្រាប់កុមារតូចៗ។',
      },
      zh: { name: 'Play-Based Learning Academy (PLA)', kind: '学校', summary: '位于金边、让幼儿在游戏中学习的学校。', relation: '与我们合作开展幼儿跆拳道。' },
      ko: {
        name: 'Play-Based Learning Academy (PLA)',
        kind: '학교',
        summary: '어린아이들이 놀이로 배우는 프놈펜의 학교입니다.',
        relation: '어린이 태권도를 함께합니다.',
      },
    },
  },
]
