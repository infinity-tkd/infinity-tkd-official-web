import type { LibraryCategoryMeta } from './types'

export const libraryCategoriesMeta: LibraryCategoryMeta[] = [
  {
    id: 'poomsae',
    title: 'Poomsae (Forms)',
    koreanTitle: '공인 품새',
    subtitle: 'Taegeuk 1 to 8 and the black belt forms',
    description:
      'Set patterns of blocks, strikes, kicks and stances, from Taegeuk 1 for beginners to the forms of the highest Dan ranks.',
    iconName: 'BookOpen',
    accentColor: '#EF2F38',
    bgGradient: 'from-brand-red/20 to-transparent',
    translations: {
      km: {
        title: 'Poomsae (មេគុន)',
        subtitle: 'Taegeuk 1 ដល់ 8 និងមេគុនខ្សែក្រវាត់ខ្មៅ',
        description: 'លំនាំចលនាដែលបានកំណត់ នៃការទប់ ការវាយ ការទាត់ និងជំហរ ចាប់ពី Taegeuk 1 សម្រាប់អ្នកចាប់ផ្តើមថ្មី រហូតដល់មេគុនកម្រិត Dan ខ្ពស់បំផុត។',
      },
      zh: {
        title: '品势 (Poomsae)',
        subtitle: '太极一至八章与黑带品势',
        description: '由格挡、击打、踢腿和步法组成的固定套路，从初学者的太极一章到最高段位的品势。',
      },
      ko: {
        title: '품새 (Poomsae)',
        subtitle: '태극 1장부터 8장, 그리고 유단자 품새',
        description: '막기, 치기, 차기, 서기를 정해진 순서로 이어 가는 동작입니다. 초보자의 태극 1장부터 고단자 품새까지 있습니다.',
      },
    },
  },
  {
    id: 'kicking-fundamentals',
    title: 'Basic kicks',
    koreanTitle: '기본 발차기',
    subtitle: 'The kicks every student learns first',
    description:
      'Front kick, roundhouse kick, side kick, axe kick and the other kicks that everything else is built on.',
    iconName: 'Zap',
    accentColor: '#FFD505',
    bgGradient: 'from-amber-500/20 to-transparent',
    translations: {
      km: {
        title: 'ការទាត់មូលដ្ឋាន',
        subtitle: 'ការទាត់ដែលសិស្សគ្រប់រូបរៀនមុនគេ',
        description: 'ការទាត់ចំមុខ (Front Kick) Roundhouse ទាត់ចំហៀង (Side Kick) ទាត់សង្កត់ចុះ (Axe Kick) និងការទាត់ផ្សេងទៀតដែលជាមូលដ្ឋាននៃអ្វីៗទាំងអស់។',
      },
      zh: {
        title: '基础腿法',
        subtitle: '每位学员最先学的踢法',
        description: '前踢、横踢、侧踢、下劈，以及其他一切动作所依赖的基本踢法。',
      },
      ko: {
        title: '기본 발차기',
        subtitle: '모든 수련생이 가장 먼저 배우는 발차기',
        description: '앞차기, 돌려차기, 옆차기, 내려차기 등 다른 모든 기술의 바탕이 되는 발차기입니다.',
      },
    },
  },
  {
    id: 'kicking-advanced',
    title: 'Advanced kicks',
    koreanTitle: '특수 및 회전 발차기',
    subtitle: 'Jumping, spinning and 540° kicks',
    description:
      'Spinning and jumping kicks for demonstrations, freestyle poomsae and competition.',
    iconName: 'Flame',
    accentColor: '#09BB00',
    bgGradient: 'from-emerald-500/20 to-transparent',
    translations: {
      km: {
        title: 'ការទាត់កម្រិតខ្ពស់',
        subtitle: 'ការលោតទាត់ ការទាត់បង្វិល និងការទាត់ 540°',
        description: 'ការទាត់បង្វិលខ្លួន និងលោតទាត់ សម្រាប់ការបង្ហាញ Freestyle Poomsae និងការប្រកួត។',
      },
      zh: {
        title: '高级腿法',
        subtitle: '跳踢、旋踢与 540° 踢',
        description: '用于示范、自由品势和比赛的旋转与腾空腿法。',
      },
      ko: {
        title: '고급 발차기',
        subtitle: '뛰어차기, 회전 발차기, 540도 발차기',
        description: '시범, 자유품새, 겨루기에서 쓰는 회전 발차기와 뛰어차기입니다.',
      },
    },
  },
  {
    id: 'hand-techniques',
    title: 'Hand Techniques',
    koreanTitle: '손기술 및 막기',
    subtitle: 'Blocks, knife-hands, elbows and punches',
    description:
      'Low, middle and high blocks, knife-hand guards, punches and elbow strikes.',
    iconName: 'Shield',
    accentColor: '#0042EA',
    bgGradient: 'from-blue-600/20 to-transparent',
    translations: {
      km: {
        title: 'បច្ចេកទេសដៃ',
        subtitle: 'ការទប់ កាំបិតដៃ កែងដៃ និងការដាល់',
        description: 'ការទប់ក្រោម កណ្តាល និងលើ កាំបិតដៃ ការដាល់ និងការវាយដោយកែងដៃ។',
      },
      zh: {
        title: '手部技术',
        subtitle: '格挡、手刀、肘击与冲拳',
        description: '下段、中段与上段格挡，手刀防守，冲拳和肘击。',
      },
      ko: {
        title: '손기술',
        subtitle: '막기, 손날, 팔굽, 지르기',
        description: '아래막기, 몸통막기, 얼굴막기, 손날막기, 지르기와 팔굽치기입니다.',
      },
    },
  },
  {
    id: 'stances',
    title: 'Stances (Seogi)',
    koreanTitle: '서기 (자세)',
    subtitle: 'Where your weight is, and why',
    description:
      'What every other technique stands on: walking stance, forward long stance, back stance, cat stance, and crane stance.',
    iconName: 'Layers',
    accentColor: '#A05B00',
    bgGradient: 'from-amber-800/20 to-transparent',
    translations: {
      km: {
        title: 'ជំហរ (Seogi)',
        subtitle: 'ទម្ងន់ខ្លួនរបស់អ្នកនៅត្រង់ណា និងហេតុអ្វី',
        description: 'អ្វីដែលបច្ចេកទេសផ្សេងទៀតទាំងអស់ពឹងផ្អែក៖ ជំហរដើរ (Ap-seogi) ជំហរវែង (Ap-kubi) ជំហរក្រោយ (Dwit-kubi) ជំហរខ្លា (Beom-seogi) និងជំហរក្រៀល (Hakdari-seogi)។',
      },
      zh: {
        title: '步法 (Seogi)',
        subtitle: '重心在哪里，为什么',
        description: '其他所有技术的立足点：前行步 (Ap-seogi)、弓步 (Ap-kubi)、后弓步 (Dwit-kubi)、虎步 (Beom-seogi) 与鹤立步 (Hakdari-seogi)。',
      },
      ko: {
        title: '서기 (Seogi)',
        subtitle: '무게중심이 어디에 있고, 왜 그런지',
        description: '다른 모든 기술이 딛고 서는 자세입니다. 앞서기, 앞굽이, 뒷굽이, 범서기, 학다리서기.',
      },
    },
  },
  {
    id: 'hosinsul',
    title: 'Hosinsul (self-defence)',
    koreanTitle: '실전 호신술 및 관절기',
    subtitle: 'Escapes, joint locks and staying safe',
    description:
      'How to get free from a grab, control a joint and leave safely. Walking away always comes first.',
    iconName: 'Shield',
    accentColor: '#09BB00',
    bgGradient: 'from-emerald-600/20 to-transparent',
    translations: {
      km: {
        title: 'Hosinsul (ការការពារខ្លួន)',
        subtitle: 'ការដោះខ្លួន ការចាក់សន្លាក់ និងការរក្សាសុវត្ថិភាព',
        description: 'របៀបដោះខ្លួនពីការចាប់ គ្រប់គ្រងសន្លាក់ និងចាកចេញដោយសុវត្ថិភាព។ ការដើរចេញតែងតែមកមុនគេ។',
      },
      zh: {
        title: '护身术 (Hosinsul)',
        subtitle: '解脱、关节技与自我保护',
        description: '如何挣脱抓握、控制关节并安全离开。能走开时，先走开。',
      },
      ko: {
        title: '호신술 (Hosinsul)',
        subtitle: '빠져나오기, 관절 꺾기, 안전하게 피하기',
        description: '잡혔을 때 빠져나오고, 관절을 제어하고, 안전하게 자리를 피하는 방법입니다. 피할 수 있으면 먼저 피합니다.',
      },
    },
  },
  {
    id: 'tricking-acrobatics',
    title: 'Tricking',
    koreanTitle: '마샬아츠 트릭킹',
    subtitle: 'Flips and twists for freestyle poomsae',
    description:
      'Taekwondo kicks joined with flips and twists, used in freestyle poomsae and demonstrations.',
    iconName: 'Sparkles',
    accentColor: '#A855F7',
    bgGradient: 'from-purple-600/20 to-transparent',
    translations: {
      km: {
        title: 'Tricking',
        subtitle: 'ការហក់ និងការបង្វិលខ្លួន សម្រាប់ Freestyle Poomsae',
        description: 'ការទាត់តេក្វាន់ដូរួមជាមួយការបង្វិលខ្លួន និងការហោះ សម្រាប់ Freestyle Poomsae និងការបង្ហាញ។',
      },
      zh: {
        title: '特技 (Tricking)',
        subtitle: '用于自由品势的空翻与转体',
        description: '跆拳道腿法与空翻、转体相结合，用于自由品势与示范表演。',
      },
      ko: {
        title: '트릭킹',
        subtitle: '자유품새를 위한 공중제비와 비틀기',
        description: '태권도 발차기에 공중 회전과 트위스트를 더한 기술로, 자유품새와 시범에서 사용합니다.',
      },
    },
  },
  {
    id: 'history',
    title: 'History',
    koreanTitle: '태권도 역사 & 국기원 유산',
    subtitle: 'From old Korea to the Olympic Games',
    description:
      'How Taekwondo grew: old Korean fighting arts, the first schools (kwans), Kukkiwon in 1972 and the Olympic Games.',
    iconName: 'BookOpen',
    accentColor: '#EF2F38',
    bgGradient: 'from-red-600/20 to-transparent',
    translations: {
      km: {
        title: 'ប្រវត្តិតេក្វាន់ដូ',
        subtitle: 'ពីកូរ៉េសម័យបុរាណ ដល់កីឡាអូឡាំពិក',
        description: 'របៀបដែលតេក្វាន់ដូរីកចម្រើន៖ ក្បាច់គុនកូរ៉េបុរាណ សាលាដំបូងៗ (Kwan) Kukkiwon ក្នុងឆ្នាំ ១៩៧២ និងកីឡាអូឡាំពិក។',
      },
      zh: {
        title: '跆拳道历史',
        subtitle: '从古代朝鲜到奥运会',
        description: '跆拳道的发展：古代朝鲜武艺、最早的道馆（馆）、1972年的国技院，以及奥运会。',
      },
      ko: {
        title: '태권도 역사',
        subtitle: '옛 한국 무예에서 올림픽까지',
        description: '태권도가 걸어온 길입니다. 옛 한국 무예, 처음 생긴 관, 1972년 국기원, 그리고 올림픽.',
      },
    },
  },
  {
    id: 'competition-rules',
    title: 'Competition rules',
    koreanTitle: '세계연맹 공인 경기 규칙',
    subtitle: 'How points and penalties work',
    description:
      'The World Taekwondo competition rules in plain words: points, penalties, video review and how poomsae is judged.',
    iconName: 'Award',
    accentColor: '#0042EA',
    bgGradient: 'from-blue-600/20 to-transparent',
    translations: {
      km: {
        title: 'ច្បាប់ប្រកួត',
        subtitle: 'របៀបរាប់ពិន្ទុ និងការពិន័យ',
        description: 'ច្បាប់ប្រកួតរបស់ World Taekwondo ជាពាក្យសាមញ្ញ៖ ពិន្ទុ ការពិន័យ ការពិនិត្យវីដេអូ និងរបៀបដាក់ពិន្ទុ Poomsae។',
      },
      zh: {
        title: '比赛规则',
        subtitle: '得分与判罚怎么算',
        description: '用简单的话解释世界跆拳道联盟的比赛规则：得分、判罚、录像审议，以及品势如何评分。',
      },
      ko: {
        title: '경기 규칙',
        subtitle: '점수와 감점은 어떻게 매기나',
        description: '세계태권도연맹 경기 규칙을 쉬운 말로 풀었습니다. 득점, 감점, 비디오 판독, 품새 채점 방법.',
      },
    },
  },
]
