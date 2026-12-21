import type { LibraryItem } from '../types'

export const historyItems: LibraryItem[] = [
  {
    // The plain-language starting point of the library: the one page that answers "What is Taekwondo?"
    // (data/searchQuestions.ts). It comes first, so the history lessons open on it. Pages that say more
    // about a part of it (the origins, the belts, the tenets) are linked from here, not copied.
    id: 'hist-08',
    slug: 'what-is-taekwondo',
    name: 'What Is Taekwondo?',
    koreanName: '태권도 · 跆拳道',
    romanized: 'Taegwondo',
    category: 'history',
    difficulty: 'Beginner',
    beltLevel: 'All Ranks',
    badgeColor: '#EF2F38',
    author: 'Infinity Taekwondo Coaching Team',
    publishDate: 'December 2026',
    readTime: '4 min read',
    sourceName: 'World Taekwondo and Kukkiwon',
    sourceUrl: 'https://www.worldtaekwondo.org',
    answerId: 'what-is-taekwondo',
    summary:
      'A plain guide to Taekwondo: what the name means, what you practice in class, how the belts work and who can learn.',
    seo: {
      title: 'What Is Taekwondo? Meaning, Belts and Classes',
      description:
        'Taekwondo is a Korean martial art and Olympic sport built on kicks, patterns and sparring. Learn what the name means, what you practice and how belts work.',
      keywords: ['what is taekwondo', 'taekwondo meaning', 'taekwondo for beginners', 'taekwondo belts', 'is taekwondo an olympic sport'],
    },
    blogContent: [
      'Taekwondo (태권도) is a martial art from Korea. World Taekwondo, its international federation, counts more than 200 national member associations. Beyond physical training, classes teach etiquette, focus and perseverance.',
      'At Infinity Taekwondo in Phnom Penh, classes follow the Kukkiwon curriculum, the standard syllabus used by Taekwondo schools around the world, and students train at their own pace.',
    ],
    sections: [
      {
        heading: 'What does the name Taekwondo mean?',
        paragraphs: [
          'Taekwondo is written 태권도 in Korean and has three parts. Tae (跆) means foot, or to kick. Kwon (拳) means fist, or to strike. Do (道) means the way: a path of study and character as well as technique.',
          'Korean martial arts schools began to use the name in the 1950s, and it became the shared name of the art as those schools came together. The older roots of Taekwondo, and the story of how its styles were unified, are told in the history lessons of this library.',
        ],
        links: [
          { href: '/library/history/ancient-korean-martial-origins-subak-taekkyeon', label: 'Ancient roots: Subak and Taekkyeon' },
          { href: '/library/history/the-nine-original-kwans-unification-kta', label: 'The nine kwans and the unification of Taekwondo' },
        ],
      },
      {
        heading: 'What do you practice in a Taekwondo class?',
        paragraphs: [
          'A class combines a warm-up, conditioning and basic techniques with the main parts of the art. Kicks and strikes are practiced alone and with training equipment. Poomsae are set patterns of blocks, strikes and kicks performed against imaginary opponents. Kyorugi is sparring, done with protective gear and rules. Many schools also teach breaking (gyeokpa) and self-defense (hosinsul).',
          'Classes also teach etiquette: bowing, respect for coaches and training partners, and the five tenets that guide students on the mat and in daily life.',
        ],
        links: [
          { href: '/library/poomsae', label: 'Poomsae: the patterns' },
          { href: '/library/kicking-fundamentals', label: 'Kicking fundamentals' },
          { href: '/library/hosinsul', label: 'Self-defense (hosinsul)' },
          { href: '/library/history/taekwondo-philosophy-five-tenets-theory-of-power', label: 'The five tenets of Taekwondo' },
        ],
      },
      {
        heading: 'Is Taekwondo an Olympic sport?',
        paragraphs: [
          'Yes. Taekwondo was a demonstration sport at the 1988 Seoul and 1992 Barcelona Olympic Games, and it became a full medal sport at Sydney 2000. World Taekwondo, the international federation recognized by the International Olympic Committee, sets the competition rules.',
          'Kukkiwon, in Seoul, is the World Taekwondo Headquarters. It maintains the standard curriculum and issues the Poom and Dan certificates that black belts hold.',
        ],
        links: [
          { href: '/library/history/olympic-integration-2018-kukki-national-sport', label: 'Olympic integration and national sport status' },
          { href: '/library/history/world-organizations-itf-wt-kukkiwon-ata', label: 'WT, ITF and other Taekwondo organizations compared' },
        ],
      },
      {
        heading: 'How do the belts work?',
        paragraphs: [
          'Students start as white belts and move up through colored belts, passing a grading before each new belt. Each belt adds new patterns and techniques. The first black belt is 1st Dan, and black belt holders keep training for higher Dan ranks.',
        ],
        links: [{ href: '/belt-journey', label: 'The belt journey: every rank from white belt to 2nd Dan' }],
      },
      {
        heading: 'Who can learn Taekwondo?',
        paragraphs: [
          'Children, teens and adults all train, and many students begin with no martial arts experience. Each student works at their own pace.',
        ],
        links: [
          { href: '/programs/kids-taekwondo', label: 'Kids Taekwondo classes' },
          { href: '/programs/adult-taekwondo', label: 'Taekwondo for adults and beginners' },
          { href: '/contact?subject=Free%20Trial%20Booking', label: 'Book a free trial class' },
        ],
      },
      {
        heading: 'How is Taekwondo different from other martial arts?',
        paragraphs: ['Taekwondo is best known for its kicks. How it compares with karate, Kun Khmer and Bokator has its own guide.'],
        links: [{ href: '/blog/taekwondo-vs-karate-kun-khmer-bokator', label: 'Taekwondo vs karate, Kun Khmer and Bokator' }],
      },
    ],
    steps: [
      '1950s: Korean martial arts schools begin to use the name Taekwondo.',
      '1972: Kukkiwon, the World Taekwondo Headquarters, opens in Seoul.',
      '1973: The World Taekwondo Federation, now called World Taekwondo, is founded.',
      '1988 and 1992: Taekwondo is shown as a demonstration sport at the Olympic Games.',
      '2000: Taekwondo becomes a medal sport at the Sydney Olympic Games.',
    ],
    keyDetails: [
      'The name: Tae (foot), Kwon (fist), Do (way).',
      'The main parts: kicks and strikes, poomsae (patterns), kyorugi (sparring), gyeokpa (breaking) and hosinsul (self-defense).',
      'The bodies: World Taekwondo runs the sport; Kukkiwon sets the curriculum and issues black belt certificates.',
    ],
    commonMistakes: [
      'Thinking Taekwondo is only kicking. Patterns, balance, flexibility, discipline and basic self-defense are part of the art too.',
      'Thinking Taekwondo is only for children. Adults train too, and many begin later in life.',
    ],
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    translations: {
      // Written for review: a native Khmer reader should check the wording before it is relied on.
      km: {
        name: 'តើតេក្វាន់ដូជាអ្វី?',
        summary: 'ការណែនាំសាមញ្ញអំពីតេក្វាន់ដូ៖ អត្ថន័យនៃឈ្មោះ អ្វីដែលអ្នកហាត់ក្នុងថ្នាក់រៀន របៀបដែលខ្សែក្រវាត់ដំណើរការ និងអ្នកណាអាចរៀនបាន។',
        blogContent: [
          'តេក្វាន់ដូ (태권도) ជាក្បាច់គុនមកពីប្រទេសកូរ៉េ។ World Taekwondo ដែលជាសហព័ន្ធអន្តរជាតិរបស់វា មានសមាគមជាតិជាសមាជិកលើសពី ២០០។ ក្រៅពីការហ្វឹកហាត់រាងកាយ ថ្នាក់រៀនក៏បង្រៀនសុជីវធម៌ ការផ្តោតអារម្មណ៍ និងការតស៊ូផងដែរ។',
          'នៅ អុីនហ្វីនីធី តេក្វាន់ដូ ក្នុងទីក្រុងភ្នំពេញ ថ្នាក់រៀនធ្វើតាមកម្មវិធី Kukkiwon ដែលជាកម្មវិធីស្តង់ដារដែលសាលាតេក្វាន់ដូទូទាំងពិភពលោកប្រើ ហើយសិស្សហាត់តាមល្បឿនរៀងៗខ្លួន។',
        ],
        sections: [
          {
            heading: 'តើឈ្មោះតេក្វាន់ដូមានន័យដូចម្តេច?',
            paragraphs: [
              'ពាក្យតេក្វាន់ដូសរសេរជា 태권도 ជាភាសាកូរ៉េ ហើយមានបីផ្នែក។ Tae (跆) មានន័យថាជើង ឬការទាត់។ Kwon (拳) មានន័យថាកណ្តាប់ដៃ ឬការវាយ។ Do (道) មានន័យថាមាគ៌ា គឺជាផ្លូវនៃការសិក្សា និងចរិតលក្ខណៈ មិនត្រឹមតែបច្ចេកទេសប៉ុណ្ណោះទេ។',
              'សាលាក្បាច់គុនកូរ៉េចាប់ផ្តើមប្រើឈ្មោះនេះក្នុងទសវត្សរ៍ ១៩៥០ ហើយវាបានក្លាយជាឈ្មោះរួមនៃក្បាច់គុននេះ នៅពេលដែលសាលាទាំងនោះរួមគ្នា។ ឫសគល់បុរាណនៃតេក្វាន់ដូ និងរឿងរ៉ាវនៃការបង្រួបបង្រួមរចនាបថរបស់វា ត្រូវបានរៀបរាប់នៅក្នុងមេរៀនប្រវត្តិសាស្ត្រនៃបណ្ណាល័យនេះ។',
            ],
            links: [
              { href: '/library/history/ancient-korean-martial-origins-subak-taekkyeon', label: 'ឫសគល់បុរាណ៖ Subak និង Taekkyeon' },
              { href: '/library/history/the-nine-original-kwans-unification-kta', label: 'Kwan ទាំង ៩ និងការបង្រួបបង្រួមតេក្វាន់ដូ' },
            ],
          },
          {
            heading: 'តើអ្នកហាត់អ្វីខ្លះក្នុងថ្នាក់តេក្វាន់ដូ?',
            paragraphs: [
              'ថ្នាក់មួយរួមមានការឡើងកម្តៅ ការហាត់ប្រាណ និងបច្ចេកទេសមូលដ្ឋាន ជាមួយផ្នែកសំខាន់ៗនៃក្បាច់គុន។ ការទាត់ និងការវាយត្រូវបានហាត់តែម្នាក់ឯង និងជាមួយឧបករណ៍ហ្វឹកហាត់។ មេគុន (Poomsae) ជាលំដាប់ក្បាច់រារាំង វាយ និងទាត់ដែលបានកំណត់ទុក ធ្វើប្រឆាំងនឹងគូប្រជែងស្រមៃ។ ការប្រកួតជាគូ (Kyorugi) ធ្វើជាមួយឧបករណ៍ការពារ និងច្បាប់ច្បាស់លាស់។ សាលាជាច្រើនក៏បង្រៀនការបំបែកក្តារ (Gyeokpa) និងការពារខ្លួន (Hosinsul) ដែរ។',
              'ថ្នាក់រៀនក៏បង្រៀនសុជីវធម៌ផងដែរ៖ ការឱនគោរព ការគោរពគ្រូបង្វឹក និងដៃគូហាត់ និងគុណធម៌ទាំង ៥ ដែលណែនាំសិស្សទាំងលើកម្រាល និងក្នុងជីវិតប្រចាំថ្ងៃ។',
            ],
            links: [
              { href: '/library/poomsae', label: 'មេគុន (Poomsae)' },
              { href: '/library/kicking-fundamentals', label: 'មូលដ្ឋានក្បាច់ទាត់' },
              { href: '/library/hosinsul', label: 'ការពារខ្លួន (Hosinsul)' },
              { href: '/library/history/taekwondo-philosophy-five-tenets-theory-of-power', label: 'គុណធម៌ទាំង ៥ របស់តេក្វាន់ដូ' },
            ],
          },
          {
            heading: 'តើតេក្វាន់ដូជាកីឡាអូឡាំពិកឬទេ?',
            paragraphs: [
              'មែន។ តេក្វាន់ដូជាកីឡាបង្ហាញនៅអូឡាំពិកសេអ៊ូលឆ្នាំ ១៩៨៨ និងបាសេឡូនឆ្នាំ ១៩៩២ ហើយបានក្លាយជាកីឡាជាប់មេដាយពេញលេញនៅស៊ីដនីឆ្នាំ ២០០០។ World Taekwondo ជាសហព័ន្ធអន្តរជាតិដែលគណៈកម្មាធិការអូឡាំពិកអន្តរជាតិទទួលស្គាល់ ហើយជាអ្នកកំណត់ច្បាប់ប្រកួត។',
              'Kukkiwon នៅទីក្រុងសេអ៊ូល គឺជាទីស្នាក់ការកណ្តាល World Taekwondo។ វាថែរក្សាកម្មវិធីស្តង់ដារ និងចេញវិញ្ញាបនបត្រ Poom និង Dan ដែលអ្នកកាន់ខ្សែក្រវាត់ខ្មៅកាន់។',
            ],
            links: [
              { href: '/library/history/olympic-integration-2018-kukki-national-sport', label: 'ការបញ្ចូលអូឡាំពិក និងឋានៈកីឡាជាតិ' },
              { href: '/library/history/world-organizations-itf-wt-kukkiwon-ata', label: 'ការប្រៀបធៀប WT, ITF និងអង្គការតេក្វាន់ដូផ្សេងទៀត' },
            ],
          },
          {
            heading: 'តើខ្សែក្រវាត់ដំណើរការយ៉ាងដូចម្តេច?',
            paragraphs: [
              'សិស្សចាប់ផ្តើមពីខ្សែក្រវាត់ស ហើយឡើងតាមខ្សែក្រវាត់ពណ៌ ដោយប្រឡងឡើងខ្សែក្រវាត់មុនពេលទទួលខ្សែថ្មីនីមួយៗ។ ខ្សែក្រវាត់នីមួយៗបន្ថែមមេគុន និងបច្ចេកទេសថ្មី។ ខ្សែក្រវាត់ខ្មៅដំបូងគឺ Dan ទី ១ ហើយអ្នកកាន់ខ្សែក្រវាត់ខ្មៅបន្តហាត់ដើម្បីឡើង Dan ខ្ពស់ជាង។',
            ],
            links: [{ href: '/belt-journey', label: 'ដំណើរឡើងខ្សែក្រវាត់៖ គ្រប់កម្រិតពីខ្សែក្រវាត់សដល់ Dan ទី ២' }],
          },
          {
            heading: 'តើអ្នកណាអាចរៀនតេក្វាន់ដូបាន?',
            paragraphs: [
              'កុមារ យុវជន និងមនុស្សពេញវ័យសុទ្ធតែអាចហាត់បាន ហើយសិស្សជាច្រើនចាប់ផ្តើមដោយគ្មានបទពិសោធន៍ក្បាច់គុនពីមុន។ សិស្សម្នាក់ៗហាត់តាមល្បឿនរៀងៗខ្លួន។',
            ],
            links: [
              { href: '/programs/kids-taekwondo', label: 'ថ្នាក់តេក្វាន់ដូសម្រាប់កុមារ' },
              { href: '/programs/adult-taekwondo', label: 'តេក្វាន់ដូសម្រាប់មនុស្សពេញវ័យ និងអ្នកចាប់ផ្តើម' },
              { href: '/contact?subject=Free%20Trial%20Booking', label: 'ចុះឈ្មោះរៀនសាកល្បងឥតគិតថ្លៃ' },
            ],
          },
          {
            heading: 'តើតេក្វាន់ដូខុសពីក្បាច់គុនផ្សេងទៀតយ៉ាងដូចម្តេច?',
            paragraphs: ['តេក្វាន់ដូល្បីខាងការទាត់។ ការប្រៀបធៀបជាមួយការ៉ាតេ គុនខ្មែរ និង Bokator មានមគ្គុទ្ទេសក៍ដាច់ដោយឡែក។'],
            links: [{ href: '/blog/taekwondo-vs-karate-kun-khmer-bokator', label: 'តេក្វាន់ដូ ទល់នឹងការ៉ាតេ គុនខ្មែរ និង Bokator' }],
          },
        ],
        steps: [
          'ទសវត្សរ៍ ១៩៥០៖ សាលាក្បាច់គុនកូរ៉េចាប់ផ្តើមប្រើឈ្មោះតេក្វាន់ដូ។',
          '១៩៧២៖ Kukkiwon ជាទីស្នាក់ការកណ្តាល World Taekwondo បើកនៅទីក្រុងសេអ៊ូល។',
          '១៩៧៣៖ សហព័ន្ធតេក្វាន់ដូពិភពលោក (World Taekwondo Federation) ដែលឥឡូវហៅថា World Taekwondo ត្រូវបានបង្កើត។',
          '១៩៨៨ និង ១៩៩២៖ តេក្វាន់ដូជាកីឡាបង្ហាញនៅអូឡាំពិក។',
          '២០០០៖ តេក្វាន់ដូក្លាយជាកីឡាជាប់មេដាយនៅអូឡាំពិកស៊ីដនី។',
        ],
        keyDetails: [
          'ឈ្មោះ៖ Tae (ជើង), Kwon (កណ្តាប់ដៃ), Do (មាគ៌ា)។',
          'ផ្នែកសំខាន់ៗ៖ ការទាត់ និងការវាយ មេគុន (Poomsae) ការប្រកួតជាគូ (Kyorugi) ការបំបែកក្តារ (Gyeokpa) និងការពារខ្លួន (Hosinsul)។',
          'ស្ថាប័ន៖ World Taekwondo គ្រប់គ្រងកីឡា ហើយ Kukkiwon កំណត់កម្មវិធី និងចេញវិញ្ញាបនបត្រខ្សែក្រវាត់ខ្មៅ។',
        ],
        commonMistakes: [
          'គិតថាតេក្វាន់ដូគឺគ្រាន់តែជាការទាត់។ មេគុន ការរក្សាលំនឹង ភាពបត់បែន វិន័យ និងការពារខ្លួនមូលដ្ឋាន ក៏ជាផ្នែកនៃក្បាច់គុននេះដែរ។',
          'គិតថាតេក្វាន់ដូសម្រាប់តែកុមារ។ មនុស្សពេញវ័យក៏ហាត់ដែរ ហើយច្រើននាក់ចាប់ផ្តើមនៅពេលក្រោយក្នុងជីវិត។',
        ],
      },
    },
  },
  {
    id: 'hist-01',
    slug: 'ancient-korean-martial-origins-subak-taekkyeon',
    name: 'Ancient Roots & Dynastic Evolution (Subak, Taekkyeon & Muyedobotongji)',
    koreanName: '고대 한국 무예의 기원 (수박, 택견 & 무예도보통지)',
    romanized: 'Godae Hanguk Muyeui Giwon (Subak, Taekkyeon & Muyedobotongji)',
    category: 'history',
    difficulty: 'Beginner',
    beltLevel: 'All Ranks',
    badgeColor: '#EF2F38',
    author: 'Infinity Scholarly Martial Archive',
    publishDate: 'August 2026',
    readTime: '7 min read',
    sourceName: 'Muyedobotongji (1790) & Kukkiwon Heritage Records',
    sourceUrl: 'http://www.kukkiwon.or.kr/front/page/page.do?mid=23',
    summary:
      'The chronological evolution of Korean bare-handed combat across the Three Kingdoms (Goguryeo Sun Bae, Silla Hwarang), the Goryeo Subakhui military examinations, and the Joseon Muyedobotongji martial compendium.',
    meaning: 'Tae (跆 - to strike with foot), Kwon (拳 - to strike with fist), Do (道 - the philosophical art or way).',
    philosophy: 'Unarmed martial prowess as state defense, ethical character cultivation, and spiritual discipline.',
    blogContent: [
      'Taekwondo (태권도) is an unarmed Korean martial art and combat sport centered on rapid kicking, punching, and defensive maneuvers. The name is formed by three Hanja elements: Tae (跆, to kick, trample, or strike with the foot), Kwon (拳, to strike with the fist or hand), and Do (道, the art, discipline, or way).',
      'The Three Kingdoms Era (c. 1st Century BC – 7th Century AD): In Goguryeo (37 BC – 668 AD), an elite warrior corps named the Sun Bae ("men of virtue who never recoil from fighting") studied martial techniques alongside literature and history. Warriors were selected at the annual Sin Su Do festivals in archery, swordsmanship, and Subak. Vivid 1st-century frescoes in the Myung-Chong (Muyongchong) royal tomb depict two figures engaging in unarmed upright sparring.',
      'In the kingdom of Silla (57 BC – 935 AD), the Hwarang (Hwarangdo / Flower Knights), an aristocratic warrior group bound by the strict ethical code of Sesok-Ogye (Loyalty, Filial Obedience, Trust, Courage, and Restraint), established the moral and philosophical bedrock for modern Taekwondo tenets.',
      'During the Goryeo Dynasty (918–1392 AD), unarmed combat was formalized as Subak (or Subakhui). The military instituted mandatory Subak training for cadets, held national tournaments to recruit martial talent, and promoted masters directly to general officer ranks.',
      'In the Joseon Dynasty (1392–1910 AD), Confucian civil service prioritized academic pursuits over martial arts. However, unarmed combat survived as folk games (Subakhui, Taekkyeon) and royal bodyguard selections through the Ue Hung Bu. In 1790, King Chongjo commissioned General Lee Deok-mu to compile the Muyedobotongji (Me Ye Do Bo Tong Ji), the landmark illustrated compendium documenting Korea’s surviving armed and unarmed combat disciplines (Gwonbeop).',
    ],
    steps: [
      'Three Kingdoms (Goguryeo Sun Bae & Silla Hwarang): Integration of martial combat, literature, and the Sesok-Ogye ethical code.',
      'Royal Tomb Murals: Discovery of upright sparring figures in the Myung-Chong tomb verifying 2,000-year-old unarmed fighting forms.',
      'Goryeo Subakhui System: Mandatory military examinations, officer promotions, and state-sponsored national tournaments.',
      'Joseon & Ue Hung Bu: Preservation through public folk combat (Taekkyeon) and imperial bodyguard selection trials.',
      'Muyedobotongji (1790): Commissioned by King Chongjo as the definitive illustrated military treatise recording Korean Gwonbeop.',
    ],
    keyDetails: [
      'Goguryeo Sun Bae: Warriors tested at Sin Su Do festival tournaments in Subak and Taekkyeon.',
      'Silla Hwarang: Aristocratic order adhering to Sesok-Ogye (Five Secular Injunctions).',
      'Muyedobotongji: 4-volume illustrated military manual published in 1790.',
    ],
    commonMistakes: [
      'Assuming Korean martial arts originated solely from foreign karate without recognizing the 2,000-year Subak and Taekkyeon lineage.',
      'Overlooking the transition from Goryeo military Subakhui to Joseon folk Taekkyeon.',
    ],
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    translations: {
      km: {
        name: 'ឫសគល់បុរាណ & ការវិវត្តតាមរាជវង្ស (Subak, Taekkyeon & Muyedobotongji)',
        summary: 'ការវិវត្តនៃក្បាច់គុនដៃទទេកូរ៉េឆ្លងកាត់សម័យនគរបី (Goguryeo, Silla), រាជវង្ស Goryeo និងសៀវភៅក្បាច់គុន Muyedobotongji ឆ្នាំ ១៧៩០។',
      },
      zh: {
        name: '韩国传统武艺起源与历代王朝演进 (手搏、跆跟与《武艺图谱通志》)',
        summary: '高句丽先辈与舞踊冢壁画、新罗花郎道五戒、高丽时代手搏戏武举选拔及1790年朝鲜正祖御命编纂之《武艺图谱通志》手搏篇。',
      },
      ko: {
        name: '고대 한국 무예의 기원 (수박, 택견 & 무예도보통지)',
        summary: '삼국시대 고구려 조의선인과 무용총 벽화, 신라 화랑도 세속오계, 고려 수박희 무예 시험 및 1790년 정조 명으로 편찬된 무예도보통지의 역사적 기록입니다.',
      },
    },
  },
  {
    id: 'hist-02',
    slug: 'dobok-and-ddi-philosophy-uniform-and-belts',
    name: 'Philosophy of Dobok (Uniform) & Ddi (Belt Ranking System)',
    koreanName: '도복(道服)의 철학과 띠(帶) 승급 체계의 역사',
    romanized: 'Dobok-ui Cheolhak-gwa Ddi Seung-geup Chegyeui Yeoksa',
    category: 'history',
    difficulty: 'Beginner',
    beltLevel: 'All Ranks',
    badgeColor: '#FFD505',
    author: 'Infinity Grandmaster Archives',
    publishDate: 'August 2026',
    readTime: '8 min read',
    sourceName: 'Kukkiwon Martial Arts Philosophy & World Taekwondo Uniform Standards',
    sourceUrl: 'http://www.kukkiwon.or.kr/front/page/page.do?mid=48',
    summary:
      'The sacred cosmology of the Dobok (Heaven, Earth, and Man principle / Cheon-Ji-In), the historical evolution from Hanbok to modern Poomsae & Kyorugi uniforms, and the spiritual journey of the belt (Ddi) from pure white to worn black.',
    meaning: 'The Dobok is the sacred robe of self-cultivation; the belt is the unbroken record of perseverance.',
    philosophy:
      'Wearing the Dobok cleanses worldly ego. The circular collar represents Heaven (Cheon / 天), the pants represent Earth (Ji / 地), and the belt tied around the center of gravity unites Human (In / 人) with the universe.',
    blogContent: [
      'The Taekwondo uniform is called the Dobok (도복 / 道服), combining "Do" (the philosophical path or way of enlightenment) and "Bok" (clothing or sacred robes). More than simple sportswear, the Dobok is a sacred garment designed for spiritual self-perfection, humility, and moral purification.',
      'The Cosmological Principle of Cheon-Ji-In (Heaven, Earth, and Humanity): The traditional white Dobok is constructed around ancient Eastern cosmology: (1) The Upper Jacket (Jeogori) represents Heaven (Cheon / 天, Yang energy) surrounding the upper torso in a circle; (2) The Trousers (Baji) represent Earth (Ji / 地, Yin energy) grounding both legs in square stability; (3) The Belt (Ddi / 帶) tied around the lower abdomen (Danjeon) represents the Human Being (In / 人) harmonizing Heaven and Earth.',
      'White Color Symbolism: The pristine white color honors Korea’s ancestral identity as the "White-Clad People" (Baekuiminjok / 白衣民族), symbolizing purity, innocence, peace, and a clean beginner’s mind that rejects external vanity.',
      'Evolution of Dobok Styles across Federations and Disciplines:',
      '• Standard Training Dobok: The pullover V-neck jacket standardized by Kukkiwon and World Taekwondo. Color belt ranks wear a pure white collar; junior black belt holders under age 15 wear a red-and-black "Poom" collar; Dan black belts wear a black collar.',
      '• ITF Traditional Dobok: Features an open crossover jacket with Velcro/ties and black ribbon hem borders representing military precision.',
      '• Official Competition Poomsae Dobok: Standardized by World Taekwondo with color coding based on age and gender (Cadets wear red/blue pants; Juniors wear dark blue pants; Seniors wear golden-yellow jackets with dark trousers; Grandmasters wear majestic golden silk).',
      '• High-Performance Kyorugi Sparring Uniform: Modern breathable, ultra-lightweight, aerodynamic stretch fabric engineered to integrate seamlessly with electronic PSS sensor protectors.',
      'The Philosophy and Evolution of the Belt (Ddi / 띠):',
      'In ancient martial traditions, there were no colored belts. A practitioner received a simple white cotton sash. Over years of grueling outdoor training in mud, dust, sweat, and blood, the white sash naturally darkened to yellow, green, brown, and eventually pitch black. In traditional lore, after decades of continuous practice, the black belt begins to fray and wear thin, exposing the white fibers underneath—symbolizing that true mastery returns to the humble, open mind of a beginner (Shoshin / 초심).',
      'The Spiritual Meaning of Color Belt Progression:',
      '⚪ White Belt (Baektti / 白): Purity and innocence; a blank sheet of paper with no prior martial knowledge; the seed resting in winter soil.',
      '🟡 Yellow Belt (Hwangtti / 黃): The fertile earth; the seed germinating and planting initial roots as fundamentals are established.',
      '🟢 Green Belt (Noktti / 綠): The sprouting plant; rapid technical growth as kicking combinations and forms branch out.',
      '🔵 Blue Belt (Cheongtti / 靑): The vast sky and heavens; the growing plant reaching upward toward physical and mental maturity.',
      '🔴 Red Belt (Hongtti / 紅): Danger and fire; cautioning the student to exercise strict mental self-control while warning adversaries of lethal power.',
      '🔴⚫ Poom Belt (Poomtti / 품띠): Half-red and half-black; awarded to elite junior practitioners under 15 years old who possess black belt technical mastery (symbolizing the balance of Um and Yang).',
      '⚫ Black Belt (Heuktti / 黑 - 1st to 9th Dan): Imperviousness to darkness and fear; the culmination of basic training and the true beginning of the lifelong martial path (Dan / 段).',
      'The Belt Knot Etiquette (Ddi Maegi): The belt is wrapped around the waist (symbolizing an undivided single purpose / Ilsim) and tied in a neat square triangle knot directly over the Danjeon (center of energy). Both hanging ends must be of equal length, signifying the perfect balance of physical technique and moral integrity.',
    ],
    steps: [
      'Cheon-Ji-In Cosmology: Upper jacket = Heaven (Cheon), Pants = Earth (Ji), Belt = Human (In).',
      'White Color Heritage: Baekuiminjok tradition representing pure conscience and beginner’s humility.',
      'Uniform Evolution: Standard V-neck, ITF cross-over, WT Official Poomsae uniforms, and Olympic PSS sparring dobok.',
      'Belt Journey: White (seed) -> Yellow (earth) -> Green (sprout) -> Blue (sky) -> Red (danger) -> Black (mastery).',
      'Ddi Maegi Knot: Equal hanging ends tied over the Danjeon energy center representing single-minded focus (Ilsim).',
    ],
    keyDetails: [
      'Poom Collar (Red/Black): Reserved for junior Dan-level practitioners under 15 years of age.',
      'WT Poomsae Uniforms: Golden-yellow jackets denote Senior and Master competitors.',
      'Belt Knot Balance: Both ends must be precisely equal length to reflect technical and moral equilibrium.',
    ],
    commonMistakes: [
      'Washing the martial belt in hot water machines; traditional etiquette forbids washing the belt to honor the accumulated training effort.',
      'Tying the belt with uneven ends, violating the principle of physical-spiritual balance.',
      'Wearing the Dobok outside the Dojang for casual street recreation.',
    ],
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop',
    translations: {
      km: {
        name: 'ទស្សនវិជ្ជានៃឯកសណ្ឋាន (Dobok) & ប្រព័ន្ធខ្សែក្រវាត់ (Ddi)',
        summary:
          'អត្ថន័យមេឃ ដី មនុស្ស (Cheon-Ji-In) នៃឯកសណ្ឋានតេក្វាន់ដូ ការវិវត្តពី Hanbok ដល់ឯកសណ្ឋាន Poomsae & Kyorugi និងដំណើរវិញ្ញាណនៃខ្សែក្រវាត់ពីពណ៌សរហូតដល់ខ្មៅ។',
      },
      zh: {
        name: '道服 (Dobok) 宇宙观哲学与段位带 (Ddi) 进阶全史',
        summary:
          '深度解析道服“天地人”三才宇宙观、白衣民族纯洁传统、品势与竞技比赛道服演进、以及从白带（初萌胚种）到黑带（返璞归真）的晋级哲学。',
      },
      ko: {
        name: '도복(道服)의 철학과 띠(帶) 승급 체계의 역사',
        summary:
          '도복에 깃든 천지인(天地人) 삼재 사상과 백의민족 정신, 공인 품새·겨루기 도복의 변천사, 그리고 흰 띠에서 검은 띠로 이어지는 수련의 도(道)를 설명합니다.',
      },
    },
  },
  {
    id: 'hist-03',
    slug: 'historiography-traditionalism-vs-revisionism',
    name: 'Historiographical Perspectives: Traditionalism vs. Revisionism',
    koreanName: '역사학적 관점: 전통주의 vs 수정주의',
    romanized: 'Yeoksahakjeok Gwanjeom: Jeontong-juui vs Sujeong-juui',
    category: 'history',
    difficulty: 'Intermediate',
    beltLevel: 'Yellow Belt+',
    badgeColor: '#A05B00',
    author: 'Infinity Research Department',
    publishDate: 'August 2026',
    readTime: '6 min read',
    sourceName: 'Journal of Asian Martial Arts & Martial History Consensus',
    sourceUrl: 'http://www.kukkiwon.or.kr',
    summary:
      'A scholarly analysis of the two primary historiographical perspectives of Taekwondo: Traditionalism (2,000–5,000 year indigenous roots) vs Revisionism (1940s–1950s post-colonial synthesis).',
    meaning: 'Balancing cultural heritage pride with academic historical rigor.',
    philosophy: 'Seeking truth through historical inquiry, honoring both ancient roots and modern technical innovations.',
    blogContent: [
      'Scholarly and organizational accounts of Taekwondo’s development generally align with two primary historiographical viewpoints:',
      '1. The Traditionalist Perspective: Maintains that Taekwondo is an ancient, purely indigenous Korean martial art tracing back 2,000 to 5,000 years through traditional bare-handed styles such as Subak, Subak-hui, and Taekkyeon. This narrative was actively promoted and supported by the South Korean government and postwar martial institutions in the 1960s–1970s to establish a distinct national cultural identity divorced from Japanese colonial rule.',
      '2. The Revisionist Perspective: Identifies modern Taekwondo as an art created during the 1940s and 1950s by Korean martial artists who studied Japanese Karate (Shotokan, Shito-ryu), Chinese combat systems (Quanfa), and indigenous Korean kicking disciplines (Taekkyeon). Revisionism represents the prevailing consensus among modern academic martial arts historians, acknowledging that post-liberation masters adapted linear striking fundamentals and synthesized them with Korean dynamic kicking physics to create a brand new global combat sport.',
      'Modern Perspective: Today, scholars recognize that Taekwondo embodies both perspectives: its spiritual philosophy, moral tenets, and kicking fluidity trace back to ancestral Korean traditions, while its technical standardization, sparring rules, and administrative frameworks are products of 20th-century Korean innovation.',
    ],
    steps: [
      'Traditionalist School: Asserts 2,000+ year unbroken lineage from Goguryeo/Silla Subak and Taekkyeon.',
      'Post-War Nation Building: Promotion of traditionalism in the 1960s to restore cultural pride after Japanese colonial suppression.',
      'Revisionist Scholarly School: Documentation of 1940s–1950s Kwan founders incorporating Shotokan Karate, Chinese boxing, and Taekkyeon.',
      'Synthetic Consensus: Modern recognition of ancient Korean ethical/philosophical roots paired with 20th-century biomechanical breakthroughs.',
    ],
    keyDetails: [
      'Traditionalist View: Focuses on ancestral cultural continuity, tomb murals, and Hwarangdo ethics.',
      'Revisionist View: Focuses on post-1945 Kwans, Japanese occupation training records, and Karate-Tang Soo Do hybrid forms.',
      'Academic Consensus: Modern Taekwondo is a unique 20th-century Korean creation deeply infused with ancestral cultural identity.',
    ],
    commonMistakes: [
      'Rejecting one perspective entirely without understanding the political and historical context of post-war Korea.',
    ],
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
    translations: {
      km: {
        name: 'ទស្សនៈប្រវត្តិសាស្ត្រ: ប្រពៃណីនិយម vs កែប្រែនិយម',
        summary: 'ការវិភាគបែបសិក្សាស្រាវជ្រាវលើទស្សនៈប្រវត្តិសាស្ត្រធំៗទាំងពីរនៃតេក្វាន់ដូ: ប្រពៃណីនិយម (ឫសគល់ ២០០០ ឆ្នាំ) និងកែប្រែនិយម (ការបង្កើតក្នុងទសវត្សរ៍ ១៩៤០-១៩៥០)។',
      },
      zh: {
        name: '史学双重视角：传统主义与修正主义辨析',
        summary: '深入辨析现代跆拳道史学界两大核心流派：传统主义（主张二千年古朝鲜手搏脉络）与修正主义（主张战后融合空手道与本国腿法创新之学术共识）。',
      },
      ko: {
        name: '역사학적 관점: 전통주의 vs 수정주의',
        summary: '태권도의 2천 년 수박·택견 기원설을 지지하는 전통주의와 1940~50년대 관(館) 태동기 가라테·택견 융합을 설명하는 수정주의의 학술적 비교입니다.',
      },
    },
  },
  {
    id: 'hist-04',
    slug: 'the-nine-original-kwans-unification-kta',
    name: 'Colonial Era, The 9 Kwans & Standardization (1910–1965)',
    koreanName: '일제강점기, 기간 9대 관의 개원 & 명칭 제정 (1910–1965)',
    romanized: 'Ilje Gangjeomgi, Gigan Gudaegwan & Myeongching Jejeong',
    category: 'history',
    difficulty: 'Intermediate',
    beltLevel: 'Green Belt+',
    badgeColor: '#09BB00',
    author: 'Master Chon Sovan (4th Dan)',
    publishDate: 'August 2026',
    readTime: '7 min read',
    sourceName: 'Korea Taekwondo Association (KTA) Archive & Official Records',
    sourceUrl: 'http://www.koreataekwondo.org',
    summary:
      'From clandestine training during the Japanese occupation (1910–1945) to the founding of the 9 Kwans in post-liberation Seoul, the 1952 presidential military demo, the naming of "Taekwondo" in 1955, and the foundation of KTA in 1959–1965.',
    meaning: 'The historic unification of independent martial academies into a singular national system.',
    blogContent: [
      'Japanese Occupation (1910–1945): Japanese colonial authorities strictly banned Korean cultural practices, the Korean language, and indigenous martial arts. Korean martial artists trained clandestinely or traveled abroad, learning Japanese Karate (Tang Soo Do / Kong Soo Do), Judo, Kendo, and Northern/Southern Chinese boxing.',
      'The Original Kwans (1945–1950s): Following the 1945 liberation of Korea, seminal martial arts academies (Kwans) opened in Seoul. The founding kwans included Chung Do Kwan (Lee Won-kuk), Moo Duk Kwan (Hwang Kee), Song Moo Kwan (Ro Byung-jik), Chang Moo Kwan (Yoon Byung-in), Jidokwan (Chun Sang-sup), Han Moo Kwan, Oh Do Kwan (Choi Hong-hi & Nam Tae-hi), Kang Duk Won, and Jung Do Kwan.',
      '1952 Military Demonstration: During the Korean War in 1952, military officers Choi Hong-hi and Nam Tae-hi staged a memorable combat demonstration for South Korean President Syngman Rhee. Impressed when Nam broke 13 roof tiles with a single downward punch, President Rhee misidentified the art as Taekkyeon and ordered the armed forces to unify combat training under a single martial discipline.',
      'Adoption of the Name "Taekwondo" (April 11, 1955): Kwan leaders, masters, and military officials convened to unify their systems. Major General Choi Hong-hi proposed the name "Tae Kwon Do" (태권도), replacing "Su" (hand) with "Kwon" (fist) to reflect both high kicking and bare-hand strikes while preserving phonetic resemblance to ancestral Taekkyeon.',
      'Creation of the Korea Taekwondo Association (1959–1965): In 1959, the Korea Tae Soo Do Association was formed to standardize curriculum and ranking across the disparate kwans, formally renaming itself the Korea Taekwondo Association (KTA) in 1965.',
    ],
    steps: [
      '1910–1945: Clandestine martial training during Japanese occupation and foreign martial study abroad.',
      '1945–1950s: Establishment of the original Kwans (Chung Do Kwan, Moo Duk Kwan, Song Moo Kwan, Chang Moo Kwan, Jidokwan, etc.) in Seoul.',
      '1952: Milestone military demonstration for President Syngman Rhee by Gen. Choi Hong-hi and Nam Tae-hi.',
      'April 11, 1955: Unanimous adoption of the definitive name "Tae Kwon Do" (태권도).',
      '1959–1965: Foundation of the Korea Tae Soo Do Association, standardized into the Korea Taekwondo Association (KTA).',
    ],
    keyDetails: [
      '1952 Syngman Rhee Demo: The catalyst for South Korean government endorsement of military martial unification.',
      'Etymology of Taekwondo: Proposed in 1955 to bridge modern striking with ancient Taekkyeon phonetics.',
      'Consolidation of Kwans: 9 original schools merged their diplomas into unified KTA / Kukkiwon Dan numbers in 1978.',
    ],
    commonMistakes: [
      'Thinking Taekwondo was formed in a single day; it was an evolutionary 20-year unification process between 1945 and 1965.',
    ],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    translations: {
      km: {
        name: 'សម័យអាណានិគម សាលាទាំង ៩ & ការបង្កើតឈ្មោះតេក្វាន់ដូ (១៩១០–១៩៦៥)',
        summary: 'ការហ្វឹកហាត់សម្ងាត់ក្នុងសម័យជប៉ុន ការបើកសាលាទាំង ៩ នៅសេអ៊ូល ការបង្ហាញមុខប្រធានាធិបតីឆ្នាំ ១៩៥២ និងការដាក់ឈ្មោះតេក្វាន់ដូឆ្នាំ ១៩៥៥។',
      },
      zh: {
        name: '殖民暗夜、九大流派开宗与跆拳道定名 (1910–1965)',
        summary: '从日据暗伏到光复后九大馆鼎立、1952年李承晚总统军中汇演、1955年崔泓熙将军倡议定名“跆拳道”及1965年大韩跆拳道协会 (KTA) 统合。',
      },
      ko: {
        name: '일제강점기, 기간 9대 관의 개원 & 명칭 제정 (1910–1965)',
        summary: '일제강점기 수난을 극복하고 해방 후 9대 관 창설, 1952년 이승만 대통령 시범, 1955년 태권도 명칭 제정 및 대한태권도협회(KTA) 통합 과정입니다.',
      },
    },
  },
  {
    id: 'hist-05',
    slug: 'world-organizations-itf-wt-kukkiwon-ata',
    name: 'Major Organizations, Styles & Sparring Systems (WT, ITF & ATA)',
    koreanName: '세계 주요 기구 및 경기 양식 비교 (WT, ITF, 국기원, ATA)',
    romanized: 'Segye Juyo Gigu & Gyeonggi Yangsik Bigyo (WT, ITF, ATA)',
    category: 'history',
    difficulty: 'Advanced',
    beltLevel: 'Blue Belt+',
    badgeColor: '#0042EA',
    author: 'Infinity Technical Directorate',
    publishDate: 'August 2026',
    readTime: '8 min read',
    sourceName: 'World Taekwondo (WT) & International Taekwon-Do Federation (ITF) Charters',
    sourceUrl: 'http://www.worldtaekwondo.org',
    // Search snippet for the "WT vs ITF" comparison people look for. This is the one page that answers it.
    seo: {
      title: 'WT vs ITF Taekwondo: Key Differences Explained',
      description:
        'WT and ITF are the two main styles of Taekwondo. WT is the Olympic style with Kukkiwon forms; ITF uses Chang Hon patterns and different sparring rules.',
      keywords: ['WT vs ITF taekwondo', 'difference between WT and ITF', 'Kukkiwon vs ITF', 'World Taekwondo vs ITF', 'ATA taekwondo'],
    },
    summary:
      'A comprehensive comparative analysis of the world’s major Taekwondo governing bodies: Kukkiwon & World Taekwondo (WT), International Taekwon-Do Federation (ITF), and American Taekwondo Association (ATA).',
    meaning: 'Understanding stylistic divergence, rulebook architectures, and pedagogical expressions.',
    blogContent: [
      'Over the latter half of the 20th century, Taekwondo diverged into distinct organizational federations and stylistic expressions:',
      '1. International Taekwon-Do Federation (ITF): Founded in 1966 by General Choi Hong-hi. ITF emphasizes traditional military self-defense and the "Sine Wave" biomechanical movement principle (down-up-down body motion during stepping to maximize kinetic potential). Sparring is semi-contact / continuous, utilizing hand and foot pads with punches to the head permitted, but no chest protectors (hogu). ITF practices the 24 Chang Hon patterns (Tul).',
      '2. Kukkiwon (1972) & World Taekwondo (1973): Designated the World Taekwondo Headquarters (Kukkiwon) in Seoul and the IOC-recognized global governing body (WT). WT features full-contact Olympic sparring with chest protectors (hogu), headgear, and electronic impact sensor socks (PSS). Punches to the body are scored (1pt) while punches to the head are prohibited to encourage dynamic, high-velocity linear and spinning head kicks. WT practices the standardized Kukkiwon Taegeuk and Yudanja Poomsae forms.',
      '3. American Taekwondo Association (ATA / Songahm): Founded in 1969 by Grandmaster Haeng Ung Lee in the United States. ATA represents an independent private martial arts system featuring Songahm patterns, integrated weapon forms (Jahng Bong, Ssahng Jeol Bong), and point / continuous sparring divisions unified under ATA International.',
    ],
    steps: [
      'ITF (1966): Founded by Choi Hong-hi; features 24 Chang Hon Tul, Sine Wave mechanics, semi-contact sparring, and head punching.',
      'Kukkiwon (1972): Established in Seoul as the global Dan issuing authority, technical research dojang, and master academy.',
      'World Taekwondo (1973): Founded by Kim Un-yong; official IOC international federation governing Olympic full-contact PSS combat.',
      'ATA (1969): Established in Omaha, Nebraska by Haeng Ung Lee; utilizes Songahm forms and integrated traditional martial weapon systems.',
    ],
    keyDetails: [
      'ITF Sparring: Semi-contact, head punches allowed, no chest protector (hogu), uses Sine Wave motion.',
      'WT Sparring: Full-contact, body punches only, electronic sensor chest guard (hogu), Olympic medal sport.',
      'Forms Comparison: ITF (24 Tul / Chon-Ji to Tong-Il) vs WT/Kukkiwon (8 Taegeuk & 9 Yudanja forms) vs ATA (Songahm 1–18).',
    ],
    commonMistakes: [
      'Confusing Kukkiwon with WT; Kukkiwon is the educational and Dan certification headquarters, while WT is the Olympic tournament federation.',
      'Assuming all Taekwondo sparring allows punches to the face; WT forbids face punches, whereas ITF permits them.',
    ],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    translations: {
      km: {
        name: 'ស្ថាប័នធំៗលើពិភពលោក & ទម្រង់ប្រកួត (WT, ITF, Kukkiwon, ATA)',
        summary: 'ការប្រៀបធៀបលម្អិតនៃស្ថាប័នតេក្វាន់ដូពិភពលោក: WT/Kukkiwon (អូឡាំពិក), ITF (Sine Wave & ២៤ Tul) និង ATA (Songahm)។',
      },
      zh: {
        name: '全球主要组织体系、技术流派与竞技规则对比 (WT, ITF, 国技院, ATA)',
        summary: '全面对比世跆联WT（全接触电子护具奥运体系）、国际跆拳道联盟ITF（波动原理与24套特尔）、国技院段位体系与美洲ATA松暗流派。',
      },
      ko: {
        name: '세계 주요 기구 및 경기 양식 비교 (WT, ITF, 국기원, ATA)',
        summary: '세계태권도연맹(WT) 올림픽 풀컨택 호구 경기, 국제태권도연맹(ITF) 사인웨이브 24틀, 국기원 단증 체계 및 ATA 송암태권도의 심층 비교입니다.',
      },
    },
  },
  {
    id: 'hist-06',
    slug: 'taekwondo-philosophy-five-tenets-theory-of-power',
    name: 'Philosophy, The 5 Tenets & Theory of Power',
    koreanName: '태권도 정신 철학, 5대 훈 & 파워의 이론',
    romanized: 'Taekwondo Jeongsin Cheolhak, O-dae Hun & Power Theory',
    category: 'history',
    difficulty: 'Intermediate',
    beltLevel: 'Red Belt+',
    badgeColor: '#A855F7',
    author: 'Infinity Master Council',
    publishDate: 'August 2026',
    readTime: '7 min read',
    sourceName: 'Kukkiwon Martial Textbook & Theory of Power Treatise',
    sourceUrl: 'http://www.kukkiwon.or.kr',
    // The one page that answers "What are the five tenets of Taekwondo?" (data/searchQuestions.ts).
    answerId: 'five-tenets',
    seo: {
      title: 'The Five Tenets of Taekwondo: Meaning and Korean Names',
      description:
        'The five tenets of Taekwondo are courtesy, integrity, perseverance, self-control and indomitable spirit. Learn their Korean names and what each one asks of you.',
      keywords: ['five tenets of taekwondo', 'taekwondo tenets', 'taekwondo philosophy', 'yeui yeomchi innae geukgi baekjeolbulgul', 'taekwondo theory of power'],
    },
    summary:
      'The foundational four pillars of Taekwondo curriculum, the Five Tenets (Courtesy, Integrity, Perseverance, Self-Control, Indomitable Spirit), and the biomechanical Theory of Power.',
    meaning: 'Harmonizing internal moral character with explosive biomechanical velocity.',
    blogContent: [
      'Taekwondo training is constructed upon four core curriculum pillars: (1) Poomsae / Tul (Standardized Patterns), (2) Gyeorugi / Matseogi (Sparring), (3) Gyeokpa (Power, Speed & Special Breaking), and (4) Hosinsul & Conditioning (Practical Self-Defense, falling techniques / tteoreojigi, and cardiovascular stamina).',
      'The Five Tenets of Taekwondo (태권도 5대 훈):',
      '1. Courtesy (Yeui / 禮儀): Demonstrating mutual respect, bowing with sincerity, honoring instructors, and showing polite humility.',
      '2. Integrity (Yeomchi / 廉恥): Knowing right from wrong, having the conscience to feel shame when at fault, and refusing deceitful conduct.',
      '3. Perseverance (Innae / 忍耐): Enduring hardship, pushing through physical fatigue, and pursuing mastery with relentless patience.',
      '4. Self-Control (Geukgi / 克己): Mastering emotional impulses, temper, and maintaining discipline both inside the Dojang and in society.',
      '5. Indomitable Spirit (Baekjeolbulgul / 百折不屈): Possessing unyielding courage in the face of injustice, danger, or overwhelming adversity.',
      'The Biomechanical Theory of Power (힘의 원리): Formulated to explain how a human body generates maximum destructive kinetic energy:',
      '• Reaction Force (Bandongryeok): Utilizing the opponent’s forward momentum or pulling the counter-hand backwards to double impact velocity.',
      '• Concentration (Jipjung): Focusing maximum kinetic force onto the smallest striking surface (e.g. ball of foot, knife hand) at the exact millisecond of impact.',
      '• Equilibrium (Gyunhyeong): Maintaining dynamic balance so body mass translates completely into the strike without loss of posture.',
      '• Breath Control (Hohup): Exhaling sharply at impact (Kihap) to tighten the core, brace internal organs, and accelerate muscle contraction.',
      '• Mass (Zillyang): Utilizing hip rotation and ground reaction force to drive total body mass behind the strike.',
      '• Speed (Sokdo): Kinetic energy scales quadratically with velocity (E = 1/2 * m * v²), making striking acceleration far more impactful than raw muscle weight.',
    ],
    steps: [
      'Curriculum Quadrant: Daily integration of Poomsae (Forms), Gyeorugi (Sparring), Gyeokpa (Breaking), and Hosinsul (Self-Defense).',
      'The 5 Tenets: Reciting and living by Yeui (Courtesy), Yeomchi (Integrity), Innae (Perseverance), Geukgi (Self-Control), and Baekjeolbulgul (Indomitable Spirit).',
      'Kinetic Equation: E = 1/2 * m * v² — emphasizing speed, hip rotational torque, and relaxed acceleration into final snap impact.',
      'Breath & Reaction Force: Simultaneous Kihap core brace and opposite chamber pull to double striking velocity.',
    ],
    keyDetails: [
      'Five Tenets: Yeui (Courtesy), Yeomchi (Integrity), Innae (Perseverance), Geukgi (Self-Control), Baekjeolbulgul (Indomitable Spirit).',
      'Theory of Power Factors: Reaction Force, Concentration, Equilibrium, Breath Control, Mass, Speed.',
      'Four Pillars: Poomsae, Gyeorugi, Gyeokpa, Hosinsul.',
    ],
    commonMistakes: [
      'Assuming power comes from arm or leg muscle size alone; true power is generated by hip drive, speed, and kinetic chain alignment.',
      'Treating the Five Tenets as mere words without practicing them outside the Dojang in daily life.',
    ],
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
    translations: {
      km: {
        name: 'ទស្សនវិជ្ជា គុណធម៌ទាំង ៥ & ទ្រឹស្តីនៃកម្លាំង (Theory of Power)',
        summary: 'សសរស្តម្ភទាំង ៤ នៃតេក្វាន់ដូ គុណធម៌ទាំង ៥ (ការគួរសម ភាពស្មោះត្រង់ ការអត់ធ្មត់ ការទប់ចិត្ត ស្មារតីមិនចុះចាញ់) និងរូបមន្តបង្កើតកម្លាំង។',
      },
      zh: {
        name: '跆拳道精神哲学、五大训条与发力力学理论 (Theory of Power)',
        summary: '四大技术支柱（品势、对战、击破、防身）、五大精神训条（礼义、廉耻、忍耐、克己、百折不屈）及基于动能公式的六大发力力学法则。',
      },
      ko: {
        name: '태권도 정신 철학, 5대 훈 & 파워의 이론 (Theory of Power)',
        summary: '4대 수련 영역(품새, 겨루기, 격파, 호신술), 태권도 5대 훈(예의, 염치, 인내, 극기, 백절불굴) 및 운동에너지 역학에 기반한 힘의 원리입니다.',
      },
    },
  },
  {
    id: 'hist-07',
    slug: 'olympic-integration-2018-kukki-national-sport',
    name: 'Olympic Integration & 2018 Statutory National Martial Art Status',
    koreanName: '올림픽 정식 종목 도약 & 2018년 대한민국 국기(國技) 법제화',
    romanized: 'Olympic Jeongshik Jongmok & 2018 Kukki Beopjehwa',
    category: 'history',
    difficulty: 'Advanced',
    beltLevel: 'Black Belt (Dan)',
    badgeColor: '#EF2F38',
    author: 'Infinity International Bureau',
    publishDate: 'August 2026',
    readTime: '6 min read',
    sourceName: 'International Olympic Committee (IOC) & National Assembly of Korea',
    sourceUrl: 'https://olympics.com/en/sports/taekwondo/',
    summary:
      'The historical progression from the 1986 Asian Games and 1988/1992 Olympic demonstrations to the 1994 IOC Paris vote, Sydney 2000 medal debut, and the 2018 statutory designation of Taekwondo as the National Martial Art of Korea.',
    meaning: 'Universal global recognition and statutory sovereign enshrinement.',
    blogContent: [
      '1986–1988: Taekwondo debuted as an official international multi-sport discipline in the 1986 Asian Games in Seoul, followed by its historic introduction as an official Olympic demonstration sport at the 1988 Seoul Summer Olympics before an electric audience of 80,000 spectators.',
      '1992–1994: Following a second demonstration appearance at the 1992 Barcelona Olympics, the International Olympic Committee (IOC) unanimously adopted Taekwondo as a full official Olympic medal sport during the 103rd IOC General Assembly in Paris on September 4, 1994 (now officially celebrated worldwide as World Taekwondo Day).',
      '2000 Sydney Olympic Games: Taekwondo made its historic competitive debut as an official medal sport with 103 athletes from 51 countries competing in 8 weight categories under World Taekwondo rules.',
      '2018 Statutory Designation: On March 30, 2018, the National Assembly of the Republic of Korea passed a historic statutory law officially designating Taekwondo as the legally recognized National Martial Art of South Korea (Kukki Taekwondo / 국기 태권도), enshrining state preservation, master development, and global cultural expansion into statutory law.',
      'Present Day: Practiced by over 100 million martial artists across 213 member nations, Taekwondo stands as the world’s most globally diverse combat sport, featured in Athens 2004, Beijing 2008, London 2012, Rio 2016, Tokyo 2020, Paris 2024, and confirmed through Los Angeles 2028 and Brisbane 2032.',
    ],
    steps: [
      '1986–1988: Asian Games medal debut and 1988 Seoul Olympic demonstration.',
      'September 4, 1994: 103rd IOC Paris Session votes Taekwondo into the full Olympic programme (World Taekwondo Day).',
      '2000 Sydney Olympics: Official medal sport debut across 8 weight categories.',
      'March 30, 2018: South Korean National Assembly enacts statutory law designating Taekwondo as the National Martial Art (Kukki Taekwondo).',
      '2026+: Permanent Olympic core sport practiced across 213 national federations.',
    ],
    keyDetails: [
      'September 4: World Taekwondo Day commemorating the 1994 IOC Paris vote.',
      '2018 Statutory Law: Formal legislative designation as the sovereign National Martial Art of South Korea.',
      'Universality: One of only a handful of Olympic sports where every continent has produced gold medal champions.',
    ],
    commonMistakes: [
      'Thinking Taekwondo was only an Olympic demonstration; it has been a permanent full-medal Olympic sport since Sydney 2000.',
    ],
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    translations: {
      km: {
        name: 'ការចូលរួមអូឡាំពិក & ឋានៈក្បាច់គុនជាតិកូរ៉េឆ្នាំ ២០១៨',
        summary: 'ពីការបង្ហាញខ្លួននៅសេអ៊ូល ១៩៨៨ ដល់មេដាយអូឡាំពិកស៊ីដនី ២០០០ និងការអនុម័តច្បាប់ជាតិកូរ៉េឆ្នាំ ២០១៨ ជាក្បាច់គុនជាតិ Kukki Taekwondo។',
      },
      zh: {
        name: '奥运全额奖牌项目演进与2018韩国法定“国技”确立',
        summary: '从1988汉城与1992巴塞罗那奥运表演，到1994年9月4日巴黎IOC全会表决通过（世界跆拳道日）、2000悉尼奥运首秀及2018年国会立法确立为法定国技。',
      },
      ko: {
        name: '올림픽 정식 종목 도약 & 2018년 대한민국 국기(國技) 법제화',
        summary: '1988 서울 올림픽 시범 종목, 1994년 9월 4일 IOC 파리 총회 정식 종목 채택(태권도의 날), 2000 시드니 올림픽 데뷔 및 2018년 대한민국 국기(國技) 법제화 기록입니다.',
      },
    },
  },
]
