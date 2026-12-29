export interface AcademyCourse {
  id: string
  division: 'taekwondo' | 'science'
  title: string
  subtitle: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'
  beltRequirement?: string
  /** The Korean word shown large on the card when the course has no photo of its own. */
  plate: string
  /** A photo that shows what the course teaches (listed in data/sitePhotos.ts). */
  image?: string
  badge: string
  description: string
  learningObjectives: string[]
  prerequisites: string
  translations?: {
    km?: Partial<Omit<AcademyCourse, 'id' | 'division' | 'translations' | 'level'>> & { level?: string }
    zh?: Partial<Omit<AcademyCourse, 'id' | 'division' | 'translations' | 'level'>> & { level?: string }
    ko?: Partial<Omit<AcademyCourse, 'id' | 'division' | 'translations' | 'level'>> & { level?: string }
  }
}

/**
 * What the academy teaches. Class times live in one place only (content/schedule.json, shown as the timetable), so a
 * course never states its own days: the ones written here before said Monday, which is the rest day.
 */
export const academyCourses: AcademyCourse[] = [
  // Taekwondo
  {
    id: 'poomsae-fundamentals',
    division: 'taekwondo',
    title: 'Traditional Taekwondo & Poomsae',
    subtitle: 'Basics, etiquette and recognized poomsae',
    level: 'All Levels',
    beltRequirement: 'White belt and above',
    plate: '품새',
    image: '/photos/punch.jpg',
    badge: 'Taekwondo',
    description: 'Our core belt programme in traditional Kukkiwon Taekwondo: basic movements (gibon), etiquette and the recognized poomsae, from Taegeuk 1 to 8 through the black belt forms (Koryo, Keumgang, Taebaek, Pyongwon, Sipjin, Jitae, Cheonkwon, Hansu, Ilyeo). Black belts also learn the Kukkiwon New Poomsae.',
    learningObjectives: [
      'The main stances: ap-seogi, ap-kubi, dwit-kubi and hakdari-seogi',
      'How to turn the hips so blocks and strikes arrive with power',
      'Breathing and timing through a whole form',
      'What examiners look for in a Kukkiwon Poom or Dan test',
    ],
    prerequisites: 'None. Beginners are welcome.',
    translations: {
      km: {
        title: 'តេក្វាន់ដូប្រពៃណី & Poomsae',
        subtitle: 'ចលនាមូលដ្ឋាន សីលធម៌ និង Poomsae ផ្លូវការ',
        description: 'កម្មវិធីខ្សែក្រវាត់ស្នូលរបស់យើងតាមតេក្វាន់ដូប្រពៃណី Kukkiwon៖ ចលនាមូលដ្ឋាន (gibon) សីលធម៌ និង Poomsae ផ្លូវការ ចាប់ពី Taegeuk 1 ដល់ 8 រហូតដល់ Poomsae ខ្សែក្រវាត់ខ្មៅ (Koryo, Keumgang, Taebaek, Pyongwon, Sipjin, Jitae, Cheonkwon, Hansu, Ilyeo)។ ខ្សែក្រវាត់ខ្មៅក៏រៀន Poomsae ថ្មីរបស់ Kukkiwon ដែរ។',
        level: 'គ្រប់កម្រិត',
        beltRequirement: 'ចាប់ពីខ្សែក្រវាត់ស',
        badge: 'តេក្វាន់ដូ',
        learningObjectives: [
          'ជំហរសំខាន់ៗ៖ ap-seogi, ap-kubi, dwit-kubi និង hakdari-seogi',
          'របៀបបង្វិលត្រគាក ដើម្បីឱ្យការទប់ និងការវាយមានកម្លាំង',
          'ការដកដង្ហើម និងចង្វាក់ពេញមួយ Poomsae',
          'អ្វីដែលគណៈកម្មការពិនិត្យ ក្នុងការប្រឡង Poom ឬ Dan របស់ Kukkiwon',
        ],
        prerequisites: 'គ្មាន។ យើងស្វាគមន៍អ្នកចាប់ផ្តើមដំបូង។',
      },
      zh: {
        title: '传统跆拳道与品势',
        subtitle: '基本动作、礼仪与公认品势',
        description: '我们的核心晋级课程，教授国技院传统跆拳道：基本动作、道场礼仪，以及从太极一章至八章到黑带品势（高丽、金刚、太白、平原、十进、地跆、天拳、汉水、一如）的公认品势。黑带学员还会学习国技院新品势。',
        level: '所有级别',
        beltRequirement: '白带及以上',
        badge: '跆拳道',
        learningObjectives: [
          '主要步法：前行步、弓步、后弓步与鹤立步',
          '如何转动髋部，让格挡和击打有力',
          '整套品势中的呼吸与节奏',
          '国技院品/段考试中考官看重什么',
        ],
        prerequisites: '无。欢迎初学者。',
      },
      ko: {
        title: '전통 태권도 & 품새',
        subtitle: '기본동작, 예절, 공인품새',
        description: '국기원 전통 태권도를 바탕으로 한 핵심 승급 과정입니다. 기본동작과 예절, 태극 1장부터 8장, 그리고 유단자 품새(고려, 금강, 태백, 평원, 십진, 지태, 천권, 한수, 일여)를 배웁니다. 유단자는 국기원 새품새도 함께 배웁니다.',
        level: '모든 수준',
        beltRequirement: '흰띠 이상',
        badge: '태권도',
        learningObjectives: [
          '주요 서기: 앞서기, 앞굽이, 뒷굽이, 학다리서기',
          '막기와 지르기에 힘이 실리도록 허리를 쓰는 법',
          '품새 전체의 호흡과 완급',
          '국기원 품·단 심사에서 심사위원이 보는 것',
        ],
        prerequisites: '없음. 초보자도 환영합니다.',
      },
    },
  },
  {
    id: 'freestyle-poomsae-tricking',
    division: 'taekwondo',
    title: 'Freestyle Poomsae & Tricking',
    subtitle: 'Jumping and spinning kicks, set to music',
    level: 'Intermediate',
    beltRequirement: 'Green belt and above',
    plate: '자유품새',
    image: '/photos/spin-in-the-air.jpg',
    badge: 'Taekwondo',
    description: 'Learn jumping, spinning and acrobatic kicks one step at a time, then put them into a freestyle poomsae with music. Every new kick starts low and simple, and gets higher only when the landing is safe.',
    learningObjectives: [
      'Take-offs and landings for jumping and spinning kicks',
      'Clean 540 and 720 degree kicks, with height and control',
      'Knowing where you are in the air during a twist',
      'Building a freestyle routine that fits the music',
    ],
    prerequisites: 'You can already do a roundhouse kick, a tornado kick and a cartwheel.',
    translations: {
      km: {
        title: 'Freestyle Poomsae & Tricking',
        subtitle: 'ការលោតទាត់ និងទាត់បង្វិល តាមចង្វាក់ភ្លេង',
        description: 'រៀនលោតទាត់ ទាត់បង្វិល និងក្បាច់ហក់ ម្តងមួយជំហាន រួចដាក់បញ្ចូលក្នុង Freestyle Poomsae ជាមួយភ្លេង។ ក្បាច់ទាត់ថ្មីនីមួយៗចាប់ផ្តើមពីទាប និងសាមញ្ញ ហើយកាន់តែខ្ពស់តែនៅពេលដែលការចុះចតមានសុវត្ថិភាព។',
        level: 'កម្រិតមធ្យម',
        beltRequirement: 'ចាប់ពីខ្សែក្រវាត់បៃតង',
        badge: 'តេក្វាន់ដូ',
        learningObjectives: [
          'ការលោតឡើង និងចុះចត សម្រាប់ក្បាច់លោតទាត់ និងទាត់បង្វិល',
          'ក្បាច់ទាត់ 540 និង 720 ដឺក្រេឱ្យបានត្រឹមត្រូវ មានកម្ពស់ និងគ្រប់គ្រងបាន',
          'ដឹងពីទីតាំងខ្លួនក្នុងអាកាស ពេលបង្វិលខ្លួន',
          'រៀបចំការសម្តែង Freestyle ឱ្យត្រូវនឹងភ្លេង',
        ],
        prerequisites: 'អ្នកចេះទាត់ Roundhouse ទាត់ Tornado និងធ្វើ Cartwheel រួចហើយ។',
      },
      zh: {
        title: '自由品势与特技踢腿',
        subtitle: '配合音乐的跳踢与旋踢',
        description: '循序渐进地学习跳踢、旋踢与空翻踢，再配上音乐编入自由品势。每个新动作都从低而简单开始，落地稳了才加高度。',
        level: '中级',
        beltRequirement: '绿带及以上',
        badge: '跆拳道',
        learningObjectives: [
          '跳踢与旋踢的起跳和落地',
          '干净的 540 度与 720 度踢腿，有高度也有控制',
          '旋转时清楚自己在空中的位置',
          '编排与音乐相配的自由品势',
        ],
        prerequisites: '您已经会横踢、旋风踢和侧手翻。',
      },
      ko: {
        title: '자유품새 & 트릭킹',
        subtitle: '음악에 맞춘 뛰어차기와 회전 발차기',
        description: '뛰어차기, 회전 발차기, 아크로바틱 발차기를 한 단계씩 배우고 음악에 맞춰 자유품새로 완성합니다. 새로운 발차기는 낮고 쉬운 동작부터 시작하며, 착지가 안전해진 뒤에 높이를 올립니다.',
        level: '중급',
        beltRequirement: '초록띠 이상',
        badge: '태권도',
        learningObjectives: [
          '뛰어차기와 회전 발차기의 도약과 착지',
          '높이와 조절력을 갖춘 깔끔한 540도·720도 발차기',
          '회전하는 동안 공중에서 내 위치 알기',
          '음악에 맞는 자유품새 구성',
        ],
        prerequisites: '돌려차기, 회오리차기(턴차기), 옆돌기를 할 수 있어야 합니다.',
      },
    },
  },
  {
    id: 'hosinsul-breaking',
    division: 'taekwondo',
    title: 'Hosinsul Self-Defence & Board Breaking',
    subtitle: 'Kukkiwon hosinsul (호신술) and kyukpa (격파)',
    level: 'All Levels',
    beltRequirement: 'White belt and above',
    plate: '호신술 격파',
    image: '/photos/board-break-in-the-air.jpg',
    badge: 'Taekwondo',
    description: 'Practical Kukkiwon self-defence and board breaking. Learn to get out of grabs, chokes and strikes with releases, locks and throws, then build accuracy and power by breaking one board, and later several in a row.',
    learningObjectives: [
      'Getting free from wrist, clothing and hair grabs, chokes and bear hugs',
      'Joint locks, takedowns and falling safely (nakbeop)',
      'Breaking a board with hand strikes, kicks and spinning kicks',
      'Breaking several targets in a row for a demonstration',
    ],
    prerequisites: 'None. The techniques get harder with your belt.',
    translations: {
      km: {
        title: 'Hosinsul ការការពារខ្លួន & ការបំបែកក្តារ',
        subtitle: 'Hosinsul (호신술) និង Kyukpa (격파) តាម Kukkiwon',
        description: 'ការការពារខ្លួនជាក់ស្តែងតាម Kukkiwon និងការបំបែកក្តារ។ រៀនដោះខ្លួនពីការចាប់ ការច្របាច់ក និងការវាយ ដោយប្រើការដោះ ការចាក់សោសន្លាក់ និងការទម្លាក់ បន្ទាប់មកបង្កើនភាពត្រឹមត្រូវ និងកម្លាំង ដោយបំបែកក្តារមួយសន្លឹក រួចច្រើនសន្លឹកជាប់គ្នា។',
        level: 'គ្រប់កម្រិត',
        beltRequirement: 'ចាប់ពីខ្សែក្រវាត់ស',
        badge: 'តេក្វាន់ដូ',
        learningObjectives: [
          'ដោះខ្លួនពីការចាប់កដៃ អាវ និងសក់ ការច្របាច់ក និងការឱបរឹត',
          'ការចាក់សោសន្លាក់ ការទម្លាក់ និងការដួលដោយសុវត្ថិភាព (nakbeop)',
          'បំបែកក្តារដោយដៃ ដោយការទាត់ និងការទាត់បង្វិល',
          'បំបែកគោលដៅច្រើនជាប់គ្នា សម្រាប់ការសម្តែង',
        ],
        prerequisites: 'គ្មាន។ បច្ចេកទេសកាន់តែពិបាក តាមកម្រិតខ្សែក្រវាត់របស់អ្នក។',
      },
      zh: {
        title: '护身术与击破',
        subtitle: '国技院护身术 (호신술) 与击破 (격파)',
        description: '实用的国技院护身术与击破训练。学习用解脱、关节技与摔法应对抓握、锁喉与击打，再从击破一块木板开始，逐步提升精准与力量，直到连续击破多个目标。',
        level: '所有级别',
        beltRequirement: '白带及以上',
        badge: '跆拳道',
        learningObjectives: [
          '挣脱抓手腕、抓衣服、抓头发、锁喉和熊抱',
          '关节技、摔法与安全倒地（落法）',
          '用手技、踢腿和旋踢击破木板',
          '表演中的连续击破',
        ],
        prerequisites: '无。技术随腰带级别逐步加深。',
      },
      ko: {
        title: '호신술 & 격파',
        subtitle: '국기원 호신술과 격파',
        description: '국기원 호신술과 격파를 함께 배웁니다. 잡기, 목조르기, 타격에서 빠져나오기, 꺾기, 던지기로 대응하는 법을 익히고, 송판 한 장부터 연속 격파까지 정확성과 힘을 단계적으로 기릅니다.',
        level: '모든 수준',
        beltRequirement: '흰띠 이상',
        badge: '태권도',
        learningObjectives: [
          '손목·옷·머리카락 잡기, 목 조르기, 끌어안기에서 벗어나기',
          '관절 꺾기, 넘기기, 안전하게 넘어지기(낙법)',
          '손기술, 발차기, 회전 발차기로 송판 격파하기',
          '시범을 위한 연속 격파',
        ],
        prerequisites: '없음. 띠가 오를수록 기술이 어려워집니다.',
      },
    },
  },
  {
    id: 'elite-competition-team',
    division: 'taekwondo',
    title: 'Competition Training',
    subtitle: 'For national and international competitions',
    level: 'Advanced',
    beltRequirement: 'By selection',
    plate: '선수부',
    image: '/photos/spinning-kick.jpg',
    badge: 'Elite performance',
    description: 'Training for students who want to compete in recognized poomsae, freestyle poomsae and demonstration, in Cambodia and abroad.',
    learningObjectives: [
      'Performing a full form under competition rules and time limits',
      'Accuracy (4.0) and presentation (6.0), the two halves of a recognized poomsae score',
      'Pair and team poomsae: moving as one',
      'Planning training so you are at your best on the day',
    ],
    prerequisites: 'Talk to your coach. Places are by selection.',
    translations: {
      km: {
        title: 'ការហ្វឹកហាត់សម្រាប់ការប្រកួត',
        subtitle: 'សម្រាប់ការប្រកួតថ្នាក់ជាតិ និងអន្តរជាតិ',
        description: 'ការហ្វឹកហាត់សម្រាប់សិស្សដែលចង់ប្រកួត Poomsae ផ្លូវការ Freestyle Poomsae និងការសម្តែង ក្នុងប្រទេសកម្ពុជា និងនៅក្រៅប្រទេស។',
        level: 'កម្រិតខ្ពស់',
        beltRequirement: 'តាមការជ្រើសរើស',
        badge: 'កីឡាករប្រកួត',
        learningObjectives: [
          'សម្តែង Poomsae មួយពេញលេញ តាមវិធាន និងពេលវេលាប្រកួត',
          'ភាពត្រឹមត្រូវ (4.0) និងការបង្ហាញ (6.0) ដែលជាផ្នែកពីរនៃពិន្ទុ Poomsae ផ្លូវការ',
          'Poomsae ជាគូ និងជាក្រុម៖ ធ្វើចលនាដូចមនុស្សតែម្នាក់',
          'រៀបចំផែនការហ្វឹកហាត់ ដើម្បីឱ្យអ្នកល្អបំផុតនៅថ្ងៃប្រកួត',
        ],
        prerequisites: 'និយាយជាមួយគ្រូរបស់អ្នក។ ការចូលរួមគឺតាមការជ្រើសរើស។',
      },
      zh: {
        title: '比赛训练',
        subtitle: '备战国内与国际比赛',
        description: '面向希望参加公认品势、自由品势与表演项目的学员，备战柬埔寨国内与国际比赛。',
        level: '高级',
        beltRequirement: '择优选拔',
        badge: '竞技训练',
        learningObjectives: [
          '按竞赛规则和时间限制完成整套品势',
          '准确度（4.0）与表现力（6.0）：公认品势评分的两个部分',
          '双人与团体品势：动作如一',
          '安排训练，让自己在比赛当天状态最好',
        ],
        prerequisites: '请先和教练沟通。名额通过选拔确定。',
      },
      ko: {
        title: '대회 훈련',
        subtitle: '국내외 대회 준비',
        description: '공인품새, 자유품새, 시범 종목으로 캄보디아와 해외 대회에 출전하려는 수련생을 위한 훈련입니다.',
        level: '고급',
        beltRequirement: '선발제',
        badge: '엘리트 선수 훈련',
        learningObjectives: [
          '경기 규칙과 제한 시간에 맞춰 품새 전체를 수행하기',
          '정확성(4.0)과 표현력(6.0), 공인품새 채점의 두 부분',
          '페어·단체 품새: 한 몸처럼 움직이기',
          '대회 당일 가장 좋은 상태가 되도록 훈련 계획하기',
        ],
        prerequisites: '지도자와 상의하세요. 선발을 통해 참여합니다.',
      },
    },
  },

  // Taekwondo science
  {
    id: 'calisthenics-progression',
    division: 'science',
    title: 'Strength & Flexibility for Taekwondo',
    subtitle: 'Kick higher, hold your balance, land softly',
    level: 'All Levels',
    plate: '근력 유연성',
    image: '/photos/high-kick.jpg',
    badge: 'Taekwondo Science',
    description: 'Body-weight training that serves your Taekwondo: stronger legs and hips for kicking, a strong middle for balance, and the flexibility to raise the leg without straining it.',
    learningObjectives: [
      'Leg and hip strength for higher, faster kicks',
      'Core strength for balance on one leg',
      'Flexibility work that is safe for growing bodies',
      'Jumping and landing with control',
    ],
    prerequisites: 'None. Every exercise has an easier version.',
    translations: {
      km: {
        title: 'កម្លាំង & ភាពបត់បែនសម្រាប់តេក្វាន់ដូ',
        subtitle: 'ទាត់ខ្ពស់ជាងមុន រក្សាលំនឹង និងចុះចតដោយទន់ភ្លន់',
        description: 'ការហ្វឹកហាត់ដោយប្រើទម្ងន់ខ្លួនដែលជួយដល់តេក្វាន់ដូរបស់អ្នក៖ ជើង និងត្រគាករឹងមាំសម្រាប់ទាត់ ពោះរឹងមាំសម្រាប់លំនឹង និងភាពបត់បែនដើម្បីលើកជើងដោយមិនរបួស។',
        level: 'គ្រប់កម្រិត',
        badge: 'វិទ្យាសាស្ត្រតេក្វាន់ដូ',
        learningObjectives: [
          'កម្លាំងជើង និងត្រគាក ដើម្បីទាត់ខ្ពស់ និងលឿនជាងមុន',
          'កម្លាំងពោះ ដើម្បីរក្សាលំនឹងលើជើងម្ខាង',
          'លំហាត់ភាពបត់បែន ដែលមានសុវត្ថិភាពសម្រាប់កុមារកំពុងលូតលាស់',
          'លោត និងចុះចតដោយគ្រប់គ្រងខ្លួនបាន',
        ],
        prerequisites: 'គ្មាន។ លំហាត់នីមួយៗមានទម្រង់ងាយជាង។',
      },
      zh: {
        title: '跆拳道力量与柔韧',
        subtitle: '踢得更高、站得更稳、落地更轻',
        description: '为跆拳道服务的自重训练：强化腿部与髋部以利踢腿，强化核心以保持平衡，提升柔韧以抬高腿而不拉伤。',
        level: '所有级别',
        badge: '跆拳道科学',
        learningObjectives: [
          '腿部和髋部力量，让踢腿更高更快',
          '核心力量，单腿站立更稳',
          '对发育中的身体安全的柔韧练习',
          '有控制地起跳与落地',
        ],
        prerequisites: '无。每个练习都有更简单的做法。',
      },
      ko: {
        title: '태권도를 위한 근력 & 유연성',
        subtitle: '더 높이 차고, 균형을 잡고, 부드럽게 착지하기',
        description: '태권도에 도움이 되는 맨몸 운동입니다. 발차기를 위한 다리와 골반 근력, 균형을 위한 코어, 무리 없이 다리를 들어 올리는 유연성을 기릅니다.',
        level: '모든 수준',
        badge: '태권도 과학',
        learningObjectives: [
          '더 높고 빠른 발차기를 위한 다리와 고관절 근력',
          '한 발로 균형을 잡기 위한 코어 근력',
          '성장기 몸에도 안전한 유연성 운동',
          '조절하며 뛰고 착지하기',
        ],
        prerequisites: '없음. 모든 운동에는 더 쉬운 방법이 있습니다.',
      },
    },
  },
  {
    id: 'sports-first-aid-injury-prevention',
    division: 'science',
    title: 'How Kicks Work & Staying Injury-Free',
    subtitle: 'Movement, warm-up and recovery',
    level: 'All Levels',
    plate: '부상 예방',
    image: '/photos/kick-towards-a-held-board.jpg',
    badge: 'Taekwondo Science',
    description: 'Why a kick works, and how to keep training for years. Students learn the order in which the hip, knee and ankle move, how to warm up, and what to do after a hard session.',
    learningObjectives: [
      'The order of a kick: hip, knee, ankle, and back again',
      'A warm-up that prepares the hips, knees and ankles',
      'Rest and recovery after hard training',
      'When to stop and tell your coach',
    ],
    prerequisites: 'None.',
    translations: {
      km: {
        title: 'របៀបដែលការទាត់ដំណើរការ & ការការពាររបួស',
        subtitle: 'ចលនា ការកម្តៅសាច់ដុំ និងការស្តារកម្លាំង',
        description: 'ហេតុអ្វីបានជាការទាត់មានប្រសិទ្ធភាព និងរបៀបហ្វឹកហាត់បានយូរឆ្នាំ។ សិស្សរៀនពីលំដាប់ចលនារបស់ត្រគាក ជង្គង់ និងកជើង របៀបកម្តៅសាច់ដុំ និងអ្វីដែលត្រូវធ្វើក្រោយការហ្វឹកហាត់ខ្លាំង។',
        level: 'គ្រប់កម្រិត',
        badge: 'វិទ្យាសាស្ត្រតេក្វាន់ដូ',
        learningObjectives: [
          'លំដាប់នៃការទាត់៖ ត្រគាក ជង្គង់ កជើង ហើយត្រឡប់មកវិញ',
          'ការកម្តៅសាច់ដុំ ដែលរៀបចំត្រគាក ជង្គង់ និងកជើង',
          'ការសម្រាក និងការស្តារកម្លាំង ក្រោយការហ្វឹកហាត់ខ្លាំង',
          'ពេលណាត្រូវឈប់ ហើយប្រាប់គ្រូ',
        ],
        prerequisites: 'គ្មាន។',
      },
      zh: {
        title: '踢腿原理与预防受伤',
        subtitle: '动作、热身与恢复',
        description: '了解踢腿为何有效，以及如何长久地练下去。学员学习髋、膝、踝的发力顺序、正确的热身方法，以及高强度训练后的恢复。',
        level: '所有级别',
        badge: '跆拳道科学',
        learningObjectives: [
          '踢腿的顺序：髋、膝、踝，再依次收回',
          '为髋、膝、踝做好准备的热身',
          '高强度训练后的休息与恢复',
          '什么时候该停下来并告诉教练',
        ],
        prerequisites: '无。',
      },
      ko: {
        title: '발차기의 원리 & 부상 예방',
        subtitle: '움직임, 준비운동, 회복',
        description: '발차기가 왜 되는지, 어떻게 오래 수련할 수 있는지 배웁니다. 골반, 무릎, 발목이 움직이는 순서, 준비운동 방법, 힘든 훈련 뒤에 할 일을 익힙니다.',
        level: '모든 수준',
        badge: '태권도 과학',
        learningObjectives: [
          '발차기의 순서: 고관절, 무릎, 발목, 그리고 다시 거두기',
          '고관절, 무릎, 발목을 준비시키는 준비 운동',
          '힘든 훈련 뒤의 휴식과 회복',
          '언제 멈추고 지도자에게 말해야 하는지',
        ],
        prerequisites: '없음.',
      },
    },
  },
]

export default academyCourses
