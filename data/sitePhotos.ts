/**
 * The photos in public/photos: what each one shows, in every language of the site, and who to credit.
 *
 * Most are the owner's own photos (folder "website photo", 2026-12-22). A few come from Wikimedia Commons, under a
 * licence that lets anyone use them when the author is named: those have a `credit`, and the page that shows one also
 * shows <PhotoCredit>. An outside photo never stands for our own students, coaches or dojang, and says what it is.
 *
 * To add a photo: save it in public/photos (1920 px wide at most, under 400 KB), then add it here. A file that is not
 * listed, or a listed file that is missing, fails tests/unit/photos.test.ts. People are named only when the owner has
 * said who they are or their belt says so. Children: only with a parent's written yes.
 *
 * The Khmer, Chinese and Korean descriptions are written for review: a native reader should check them.
 */
import type { Language } from '@/data/translations'

export interface PhotoCreditInfo {
  author: string
  licence: string
  licenceUrl: string
  /** The page the photo comes from. */
  source: string
}

export interface SitePhoto {
  width: number
  height: number
  alt: Record<Language, string>
  /** Only for photos that are not ours. */
  credit?: PhotoCreditInfo
}

export const SITE_PHOTOS: Record<string, SitePhoto> = {
  '/photos/flying-kick-at-a-board.jpg': {
    width: 1331,
    height: 1600,
    alt: {
      en: 'A black belt in the air, kicking up at a wooden board that another black belt holds',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់លោតទាត់ឡើងលើ ទៅរកក្តារដែលខ្សែក្រវាត់ខ្មៅម្នាក់ទៀតកាន់',
      zh: '一名黑带腾空踢向另一名黑带手持的木板',
      ko: '유단자가 공중에서 다른 유단자가 든 송판을 향해 차는 모습',
    },
  },
  '/photos/board-break-in-the-air.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A jumping kick breaks a wooden board held high by a partner',
      km: 'ការលោតទាត់បំបែកក្តារដែលដៃគូកាន់នៅកន្លែងខ្ពស់',
      zh: '腾空踢击破同伴高举的木板',
      ko: '뛰어차기로 파트너가 높이 든 송판을 격파하는 모습',
    },
  },
  '/photos/kick-towards-a-held-board.jpg': {
    width: 1920,
    height: 1079,
    alt: {
      en: 'In the middle of a jump, the knee folds before the kick reaches the board',
      km: 'កណ្តាលការលោត ជង្គង់បត់មុនពេលជើងទៅដល់ក្តារ',
      zh: '腾空途中先收膝，再踢向木板',
      ko: '뛰어오른 상태에서 송판을 차기 전에 무릎을 접는 모습',
    },
  },
  '/photos/upside-down-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt upside down in the air, kicking a board that a partner holds',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់ក្រឡាប់ក្នុងអាកាស ហើយទាត់ក្តារដែលដៃគូកាន់',
      zh: '一名黑带在空中倒翻，踢向同伴手持的木板',
      ko: '유단자가 공중에서 거꾸로 돌며 파트너가 든 송판을 차는 모습',
    },
  },
  '/photos/spin-in-the-air.jpg': {
    width: 1465,
    height: 824,
    alt: {
      en: 'A black belt turning sideways in the air during a tricking move',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់បង្វិលខ្លួនផ្តេកក្នុងអាកាស ពេលធ្វើចលនា Tricking',
      zh: '一名黑带在空中横身旋转，完成特技动作',
      ko: '유단자가 공중에서 몸을 옆으로 돌리는 트리킹 동작',
    },
  },
  '/photos/spinning-kick.jpg': {
    width: 1920,
    height: 1079,
    alt: {
      en: 'A black belt turning in the air at the start of a spinning kick',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់បង្វិលខ្លួនក្នុងអាកាស នៅដើមការទាត់បង្វិល',
      zh: '一名黑带在空中转身，准备旋踢',
      ko: '유단자가 공중에서 몸을 돌리며 회전 차기를 시작하는 모습',
    },
  },
  '/photos/chon-sovan-flying-kick.jpg': {
    width: 1920,
    height: 1443,
    alt: {
      en: 'Chon Sovan breaks a stack of boards with a flying kick',
      km: 'Chon Sovan លោតទាត់បំបែកក្តារមួយគំនរ',
      zh: 'Chon Sovan 腾空踢破一叠木板',
      ko: '촌 소반이 뛰어차기로 여러 장의 송판을 격파하는 모습',
    },
  },
  '/photos/four-black-belts.jpg': {
    width: 1920,
    height: 1079,
    alt: {
      en: 'Four black belts in white uniforms, two of them facing each other in low stances',
      km: 'ខ្សែក្រវាត់ខ្មៅបួននាក់ក្នុងឯកសណ្ឋានស ពីរនាក់ឈរជំហរទាបទល់មុខគ្នា',
      zh: '四名身穿白色道服的黑带，其中两人以低姿势相对',
      ko: '흰 도복을 입은 유단자 네 명, 그중 두 명이 낮은 자세로 마주 선 모습',
    },
  },
  // The owner's photos of 2026-12-28. The owner confirmed both places and that everyone in them may be shown.
  '/photos/stadium-flying-side-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt in a flying side kick above the National Olympic Stadium in Phnom Penh at sunset',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់លោតទាត់ពីលើពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ ពេលថ្ងៃលិច',
      zh: '日落时分，一名黑带在金边国家奥林匹克体育场上空腾空侧踢',
      ko: '해 질 무렵 프놈펜 국립 올림픽 경기장 위로 뛰어 옆차기를 하는 유단자',
    },
  },
  '/photos/stadium-two-black-belts.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Two black belts at the National Olympic Stadium in Phnom Penh: one kicks high, the other turns upside down in the air',
      km: 'ខ្សែក្រវាត់ខ្មៅពីរនាក់នៅពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ៖ ម្នាក់ទាត់ខ្ពស់ ម្នាក់ទៀតបង្វិលខ្លួនលើអាកាស',
      zh: '金边国家奥林匹克体育场的两名黑带：一人高踢，另一人在空中倒转',
      ko: '프놈펜 국립 올림픽 경기장의 유단자 두 명, 한 명은 높이 차고 한 명은 공중에서 거꾸로 돈다',
    },
  },
  // The first screen of the home page: the owner's choice of 2026-12-28.
  '/photos/high-kick-at-sunset.jpg': {
    width: 2560,
    height: 1829,
    alt: {
      en: 'A black belt kicks straight up during a jump, in front of the National Olympic Stadium at sunset',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់លោតទាត់ត្រង់ទៅលើ នៅពីមុខពហុកីឡដ្ឋានជាតិអូឡាំពិក ពេលថ្ងៃលិច',
      zh: '日落时分，一名黑带在国家奥林匹克体育场前跳起，向正上方踢腿',
      ko: '해 질 무렵 국립 올림픽 경기장을 배경으로 뛰어올라 위로 곧게 차는 유단자',
    },
  },
  '/photos/stadium-high-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt kicks straight up during a jump, in front of the National Olympic Stadium at sunset',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់លោតទាត់ត្រង់ទៅលើ នៅពីមុខពហុកីឡដ្ឋានជាតិអូឡាំពិក ពេលថ្ងៃលិច',
      zh: '日落时分，一名黑带在国家奥林匹克体育场前跳起，向正上方踢腿',
      ko: '해 질 무렵 국립 올림픽 경기장을 배경으로 뛰어올라 위로 곧게 차는 유단자',
    },
  },
  '/photos/stadium-turn-at-sunset.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A Taekwondo student turns in the air above the National Olympic Stadium in Phnom Penh at sunset',
      km: 'សិស្សតេក្វាន់ដូម្នាក់បង្វិលខ្លួនលើអាកាស ពីលើពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ ពេលថ្ងៃលិច',
      zh: '日落时分，一名跆拳道学员在金边国家奥林匹克体育场上空转体',
      ko: '해 질 무렵 프놈펜 국립 올림픽 경기장 위에서 몸을 돌리는 태권도 수련생',
    },
  },
  '/photos/kouk-khleang-board-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'In the Kouk Khleang dojang, one black belt holds a board and the other kicks it upside down in the air',
      km: 'នៅដូជាំងគោកឃ្លាង ខ្សែក្រវាត់ខ្មៅម្នាក់កាន់ក្តារ ហើយម្នាក់ទៀតទាត់ក្តារទាំងខ្លួនបញ្ច្រាសលើអាកាស',
      zh: '在 Kouk Khleang 道馆，一名黑带手持木板，另一人在空中倒身踢板',
      ko: '코욱 클레앙 도장에서 한 유단자가 송판을 들고, 다른 유단자가 공중에서 거꾸로 송판을 찬다',
    },
  },
  '/photos/two-black-belts-guard.jpg': {
    width: 1920,
    height: 1371,
    alt: {
      en: 'Two black belts in white uniforms face each other with their fists raised, in front of a running track in the sun',
      km: 'ខ្សែក្រវាត់ខ្មៅពីរនាក់ក្នុងឯកសណ្ឋានស ឈរទល់មុខគ្នាលើកដៃការពារ នៅមុខទីលានរត់ ក្រោមពន្លឺថ្ងៃ',
      zh: '阳光下，两名身穿白色道服的黑带在跑道前面对面举拳站立',
      ko: '햇살이 비치는 육상 트랙 앞에서 흰 도복을 입은 유단자 두 명이 주먹을 들고 마주 선 모습',
    },
  },
  '/photos/black-belt-at-the-top-of-the-stairs.jpg': {
    width: 1280,
    height: 1434,
    alt: {
      en: 'A long staircase under a blue sky, and at the top a black belt with one leg kicked straight up',
      km: 'ជណ្តើរវែងមួយក្រោមមេឃពណ៌ខៀវ ហើយនៅខាងលើមានខ្សែក្រវាត់ខ្មៅម្នាក់ទាត់ជើងត្រង់ទៅលើ',
      zh: '蓝天下长长的台阶，最上面有一名黑带正把一条腿笔直踢起',
      ko: '파란 하늘 아래 긴 계단, 그 맨 위에서 한쪽 다리를 곧게 차올린 유단자',
    },
  },
  '/photos/three-black-belts.jpg': {
    width: 1920,
    height: 1083,
    alt: {
      en: 'Three black belts with their arms crossed, standing among the seats of a stadium',
      km: 'ខ្សែក្រវាត់ខ្មៅបីនាក់ឈរឱបដៃ នៅកណ្តាលកៅអីពហុកីឡដ្ឋាន',
      zh: '三名黑带双臂交叉，站在体育场的座位之间',
      ko: '경기장 좌석 사이에 팔짱을 끼고 선 유단자 세 명',
    },
  },
  '/photos/two-side-kicks-together.jpg': {
    width: 1920,
    height: 1083,
    alt: {
      en: 'Two black belts do the same high side kick at the same moment, on the top row of a stadium',
      km: 'ខ្សែក្រវាត់ខ្មៅពីរនាក់ទាត់ចំហៀងខ្ពស់ដូចគ្នា ក្នុងពេលតែមួយ នៅជួរខាងលើនៃពហុកីឡដ្ឋាន',
      zh: '两名黑带在体育场最高一排同时做出相同的高位侧踢',
      ko: '경기장 맨 윗줄에서 유단자 두 명이 동시에 똑같은 높은 옆차기를 하는 모습',
    },
  },
  // Not a photo: a 3D picture made for /free-class (Blender, 2026-12-28). Its description says so.
  '/photos/white-belt-infinity.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A 3D picture of a white belt laid on a dark mat in the shape of the Infinity logo',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់ស ដាក់លើកម្រាលពណ៌ខ្មៅ ជារាងឡូហ្គោ Infinity',
      zh: '三维图：深色垫子上的一条白带，摆成 Infinity 标志的形状',
      ko: '어두운 매트 위에 인피니티 로고 모양으로 놓인 흰띠의 3D 이미지',
    },
  },
  '/photos/punch.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt in a white uniform punching towards the camera',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់ក្នុងឯកសណ្ឋានស ដាល់មករកកាមេរ៉ា',
      zh: '一名身穿白色道服的黑带向镜头出拳',
      ko: '흰 도복을 입은 유단자가 카메라를 향해 지르는 모습',
    },
  },
  '/photos/high-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A high kick held under a single light, the leg pointing almost straight up',
      km: 'ការទាត់ខ្ពស់ក្រោមពន្លឺតែមួយ ជើងលើកស្ទើរតែត្រង់ទៅលើ',
      zh: '单束灯光下的高踢，腿几乎笔直向上',
      ko: '한 줄기 조명 아래 다리를 거의 수직으로 올린 높은 차기',
    },
  },
  '/photos/olympic-sparring.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Two fighters in red and blue protectors sparring at the 2008 Olympic Games, with the referee beside them',
      km: 'អ្នកប្រកួតពីរនាក់ពាក់អាវការពារក្រហម និងខៀវ ប្រកួត Kyorugi ក្នុងកីឡាអូឡាំពិកឆ្នាំ ២០០៨ មានអាជ្ញាកណ្តាលនៅក្បែរ',
      zh: '2008年奥运会跆拳道竞技比赛，两名选手身穿红蓝护具，裁判在旁',
      ko: '2008 올림픽에서 홍·청 보호구를 착용한 두 선수가 겨루고 심판이 옆에 선 모습',
    },
    credit: {
      author: 'Luketkd',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      source: 'https://commons.wikimedia.org/wiki/File:COOK_(GBR)_VS_ZHU_(CHN)_BM_-80KGM12.JPG',
    },
  },
  '/photos/black-belt.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A rolled-up Taekwondo black belt with gold embroidery, lying on a white uniform',
      km: 'ខ្សែក្រវាត់ខ្មៅតេក្វាន់ដូមូររួច មានប៉ាក់ពណ៌មាស ដាក់លើឯកសណ្ឋានស',
      zh: '一条卷起的跆拳道黑带，绣有金色字样，放在白色道服上',
      ko: '흰 도복 위에 놓인, 금색 자수가 있는 말아 둔 태권도 검은 띠',
    },
    credit: {
      author: 'Mokkie',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Taekwondo_black_belt.jpg',
    },
  },
  // For the blog articles (2026-12-23).
  '/photos/kukkiwon-entrance.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'The entrance of Kukkiwon in Seoul, with rows of flags in front of the building',
      km: 'ច្រកចូល Kukkiwon នៅទីក្រុងសេអ៊ូល មានទង់ជាជួរនៅខាងមុខអគារ',
      zh: '首尔国技院正门，楼前旗帜成排',
      ko: '깃발이 줄지어 선 서울 국기원 정문',
    },
    credit: {
      author: 'LucaPagani7',
      licence: 'CC0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Kukkiwon_South_Gate_2026.jpg',
    },
  },
  '/photos/kukkiwon-from-above.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'Kukkiwon seen from above, a hall with a blue tiled roof among the towers of Gangnam in Seoul',
      km: 'Kukkiwon មើលពីលើ អគារដំបូលពណ៌ខៀវនៅកណ្តាលអគារខ្ពស់ៗក្នុងទីក្រុងសេអ៊ូល',
      zh: '俯瞰国技院：首尔江南高楼之间的蓝瓦屋顶大厅',
      ko: '위에서 본 국기원, 서울 강남 빌딩 사이의 푸른 기와지붕 건물',
    },
    credit: {
      author: 'Seoul Institute',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Kukkiwon_(2019).jpg',
    },
  },
  '/photos/olympic-taekwondo-rio.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Two fighters and a referee on the Taekwondo mat at the Rio 2016 Olympic Games',
      km: 'អ្នកប្រកួតពីរនាក់ និងអាជ្ញាកណ្តាលម្នាក់នៅលើកម្រាលតេក្វាន់ដូ ក្នុងកីឡាអូឡាំពិក Rio ឆ្នាំ ២០១៦',
      zh: '2016年里约奥运会跆拳道赛场上的两名选手和裁判',
      ko: '2016 리우 올림픽 태권도 경기장의 두 선수와 심판',
    },
    credit: {
      author: 'Marcelo Martins Teixeira',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Rio_2016_(28920862040).jpg',
    },
  },
  '/photos/cambodian-flags-stadium.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A row of Cambodian flags flying at the National Olympic Stadium in Phnom Penh',
      km: 'ទង់ជាតិកម្ពុជាមួយជួរកំពុងបក់រវិចនៅពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ',
      zh: '金边国家奥林匹克体育场上飘扬的一排柬埔寨国旗',
      ko: '프놈펜 국립 올림픽 스타디움에 줄지어 휘날리는 캄보디아 국기',
    },
    credit: {
      author: 'I G',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Cambodian_Flags_at_Phnom_Penh_Olympic_Stadium_(14541246156).jpg',
    },
  },
  '/photos/angkor-wat-fighters.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Fighters carved in stone in a battle scene on a wall of Angkor Wat',
      km: 'ចម្លាក់អ្នកចម្បាំងក្នុងឈុតសង្គ្រាមនៅលើជញ្ជាំងប្រាសាទអង្គរវត្ត',
      zh: '吴哥窟墙上石刻战斗场面中的武士',
      ko: '앙코르와트 벽의 전투 장면에 새겨진 전사들',
    },
    credit: {
      author: 'PeterParkerBioChemistry',
      licence: 'CC0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Angkor_Wat_bas-reliefs_elbowstrike_pradalserey_kunkhmer.jpg',
    },
  },
  '/photos/olympic-stadium-runners.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'People running on the track of the National Olympic Stadium in Phnom Penh',
      km: 'មនុស្សកំពុងរត់នៅលើផ្លូវរត់នៃពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ',
      zh: '人们在金边国家奥林匹克体育场跑道上跑步',
      ko: '프놈펜 국립 올림픽 스타디움 트랙에서 달리는 사람들',
    },
    credit: {
      author: 'I G',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Joggers_or_Runners_at_Phnom_Penh_Olympic_Stadium_(14377712848).jpg',
    },
  },
  '/photos/kukkiwon-team-in-line.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Members of the Kukkiwon demonstration team stand in line in white uniforms',
      km: 'សមាជិកក្រុមសម្តែងរបស់ Kukkiwon ឈរជាជួរក្នុងឯកសណ្ឋានស',
      zh: '国技院示范团成员身穿白色道服列队站立',
      ko: '흰 도복을 입고 줄지어 선 국기원 시범단 단원들',
    },
    credit: {
      author: 'Korea.net / Korean Culture and Information Service (Jeon Han)',
      licence: 'CC BY-SA 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:KOCIS_Korea_Taekwondo_Namsan_41_(7628111352).jpg',
    },
  },
  '/photos/kukkiwon-team-flying-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A member of the Kukkiwon demonstration team flies over a teammate and breaks boards that others hold',
      km: 'សមាជិកក្រុមសម្តែងរបស់ Kukkiwon ម្នាក់លោតរំលងមិត្តរួមក្រុម ហើយទាត់បំបែកក្តារដែលអ្នកដទៃកាន់',
      zh: '国技院示范团一名成员腾空越过队友，踢破他人手持的木板',
      ko: '국기원 시범단원이 동료 위로 뛰어올라 다른 단원들이 든 송판을 격파하는 모습',
    },
    credit: {
      author: 'Korea.net / Korean Culture and Information Service (Jeon Han)',
      licence: 'CC BY-SA 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:KOCIS_Korea_Taekwondo_Namsan_12_(7628125294).jpg',
    },
  },
  '/photos/kukkiwon-team-stage.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'The Kukkiwon demonstration team kicks high together on an open stage in Seoul, 2012',
      km: 'ក្រុមសម្តែងរបស់ Kukkiwon ទាត់ខ្ពស់ព្រមគ្នានៅលើឆាកក្រៅអគារក្នុងទីក្រុងសេអ៊ូល ឆ្នាំ ២០១២',
      zh: '2012年，国技院示范团在首尔露天舞台上齐做高踢',
      ko: '2012년 서울 야외 무대에서 함께 높이 차는 국기원 시범단',
    },
    credit: {
      author: 'Korea.net / Korean Culture and Information Service (Jeon Han)',
      licence: 'CC BY-SA 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:KOCIS_Korea_Taekwondo_Namsan_40_(7628112084).jpg',
    },
  },
  '/photos/kukkiwon-team-punches.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Three black belts of the Kukkiwon demonstration team punch at the same moment',
      km: 'ខ្សែក្រវាត់ខ្មៅបីនាក់នៃក្រុមសម្តែងរបស់ Kukkiwon ដាល់ព្រមគ្នា',
      zh: '国技院示范团三名黑带同时出拳',
      ko: '국기원 시범단 유단자 세 명이 동시에 지르는 모습',
    },
    credit: {
      author: 'Korea.net / Korean Culture and Information Service (Jeon Han)',
      licence: 'CC BY-SA 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:KOCIS_Korea_Taekwondo_Namsan_15_(7628123862).jpg',
    },
  },
  // For the articles that had no picture (2026-12-29): the owner's photos in landscape, three outside photos, and 3D
  // pictures made in Blender. Those show things, never a student, and their description says that they are 3D.
  '/photos/side-kick-silhouette.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt in silhouette holds a side kick with the leg almost straight up',
      km: 'ស្រមោលខ្សែក្រវាត់ខ្មៅម្នាក់កំពុងទប់ការទាត់ចំហៀង ជើងលើកស្ទើរតែត្រង់ទៅលើ',
      zh: '一名黑带的剪影，保持侧踢姿势，腿几乎笔直向上',
      ko: '다리를 거의 수직으로 든 채 옆차기를 멈추고 있는 유단자의 실루엣',
    },
  },
  '/photos/high-kick-on-the-stairs.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt on a long outdoor staircase, leaning back with one leg straight up',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់នៅលើជណ្តើរវែងខាងក្រៅ ផ្អៀងខ្លួនទៅក្រោយ ហើយលើកជើងម្ខាងត្រង់ទៅលើ',
      zh: '一名黑带站在室外长台阶上，身体后仰，一条腿笔直向上',
      ko: '긴 야외 계단에서 몸을 뒤로 젖히고 한쪽 다리를 곧게 올린 유단자',
    },
  },
  '/photos/eyes-on-the-board.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt keeps their eyes on the board above while one foot travels towards it',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់សម្លឹងត្រង់ទៅក្តារខាងលើ ខណៈជើងរបស់គាត់កំពុងទៅរកវា',
      zh: '一名黑带紧盯上方的木板，脚正踢向它',
      ko: '유단자가 위쪽 송판을 똑바로 바라보며 발을 뻗는 모습',
    },
  },
  '/photos/phnom-penh-riverside.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'The riverside walk in Phnom Penh, with palm trees and a bench under a cloudy sky',
      km: 'ផ្លូវដើរមាត់ទន្លេនៅភ្នំពេញ មានដើមត្នោត និងកៅអីអង្គុយ ក្រោមមេឃមានពពក',
      zh: '金边河滨步道，阴天下的棕榈树和长椅',
      ko: '흐린 하늘 아래 야자수와 벤치가 있는 프놈펜 강변 산책로',
    },
    credit: {
      author: 'Christophe95',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Riverside_Park,_Phnom_Penh_2.jpg',
    },
  },
  '/photos/royal-palace-park.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'The wide lawn in front of the Royal Palace in Phnom Penh on a sunny day',
      km: 'ទីធ្លាស្មៅធំទូលាយនៅមុខព្រះបរមរាជវាំង ភ្នំពេញ ក្នុងថ្ងៃមានពន្លឺថ្ងៃ',
      zh: '晴天里金边王宫前的宽阔草坪',
      ko: '맑은 날 프놈펜 왕궁 앞의 넓은 잔디밭',
    },
    credit: {
      author: 'Radosław Botev',
      licence: 'CC BY 3.0 PL',
      licenceUrl: 'https://creativecommons.org/licenses/by/3.0/pl/deed.en',
      source: 'https://commons.wikimedia.org/wiki/File:Royal_Palace_Park,_Phnom_Penh_(1).jpg',
    },
  },
  '/photos/hunminjeongeum.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'An open page of the book from 1446 that explains the Korean alphabet, with the first letters in large print',
      km: 'ទំព័របើកចំហនៃសៀវភៅឆ្នាំ ១៤៤៦ ដែលពន្យល់អំពីអក្សរកូរ៉េ មានតួអក្សរដំបូងៗជាអក្សរធំ',
      zh: '1446年讲解韩文字母的古书翻开的一页，最初的字母以大字印出',
      ko: '1446년에 한글을 풀이한 책의 펼친 면, 첫 글자들이 크게 인쇄되어 있다',
    },
    credit: {
      author: 'Government of Joseon',
      licence: 'Public domain',
      licenceUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Hunminjeongeum_Haerye_03.jpg',
    },
  },
  '/photos/belts-in-a-row.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of seven rolled belts in a row: white, yellow, green, blue, brown, red and black',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់មូរចំនួនប្រាំពីរដាក់ជាជួរ៖ ស លឿង បៃតង ខៀវ ត្នោត ក្រហម និងខ្មៅ',
      zh: '三维图：七条卷好的腰带排成一排：白、黄、绿、蓝、棕、红、黑',
      ko: '3D 이미지: 나란히 놓인 말아 둔 띠 일곱 개: 흰, 노란, 초록, 파란, 갈색, 빨간, 검은 띠',
    },
  },
  '/photos/poom-belt-and-black-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of two rolled belts: one half red and half black, one all black',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់មូរពីរ៖ មួយពាក់កណ្តាលក្រហមពាក់កណ្តាលខ្មៅ មួយទៀតខ្មៅទាំងមូល',
      zh: '三维图：两条卷好的腰带：一条半红半黑，一条全黑',
      ko: '3D 이미지: 말아 둔 띠 두 개: 하나는 빨강과 검정이 반반, 하나는 모두 검정',
    },
  },
  '/photos/one-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of one small white belt, rolled up, on a large empty mat',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់សតូចមួយមូររួច នៅលើកម្រាលធំទទេ',
      zh: '三维图：一条卷好的小白带，放在宽阔的空垫子上',
      ko: '3D 이미지: 넓고 빈 매트 위에 놓인 작은 흰 띠 하나',
    },
  },
  '/photos/three-belts.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of three rolled belts of three sizes: a large black one, a red one and a small white one',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់មូរបីមានទំហំខុសគ្នា៖ ខ្មៅធំ ក្រហម និងសតូច',
      zh: '三维图：三条大小不同的卷好的腰带：大的黑带、红带和小的白带',
      ko: '3D 이미지: 크기가 다른 말아 둔 띠 세 개: 큰 검은 띠, 빨간 띠, 작은 흰 띠',
    },
  },
  '/photos/white-belts-in-four-sizes.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of four rolled white belts, from small to large',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់សមូរចំនួនបួន ពីតូចទៅធំ',
      zh: '三维图：四条卷好的白带，由小到大',
      ko: '3D 이미지: 작은 것부터 큰 것까지 말아 둔 흰 띠 네 개',
    },
  },
  '/photos/white-belt-and-black-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a rolled white belt in front, and a black belt further back',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់សមូរនៅខាងមុខ និងខ្សែក្រវាត់ខ្មៅនៅឆ្ងាយទៅក្រោយ',
      zh: '三维图：前面是一条卷好的白带，远处是一条黑带',
      ko: '3D 이미지: 앞쪽에 말아 둔 흰 띠, 뒤쪽에 검은 띠',
    },
  },
  '/photos/belts-in-a-circle.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of six rolled belts of different colours in a circle',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់មូរចំនួនប្រាំមួយពណ៌ខុសគ្នា ដាក់ជារង្វង់',
      zh: '三维图：六条不同颜色的卷好的腰带围成一圈',
      ko: '3D 이미지: 둥글게 놓인 서로 다른 색의 말아 둔 띠 여섯 개',
    },
  },
  '/photos/five-boards.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of five wooden boards standing side by side on a mat',
      km: 'រូបភាព 3D នៃក្តារឈើប្រាំផ្ទាំងឈរជាជួរនៅលើកម្រាល',
      zh: '三维图：五块木板并排立在垫子上',
      ko: '3D 이미지: 매트 위에 나란히 세운 송판 다섯 장',
    },
  },
  '/photos/folded-uniform-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a folded white uniform tied with a white belt',
      km: 'រូបភាព 3D នៃឯកសណ្ឋានសបត់រួច ចងដោយខ្សែក្រវាត់ស',
      zh: '三维图：叠好的白色道服，用白带系好',
      ko: '3D 이미지: 흰 띠로 묶어 접어 둔 흰 도복',
    },
  },
  '/photos/folded-uniform-black-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a folded white uniform tied with a black belt',
      km: 'រូបភាព 3D នៃឯកសណ្ឋានសបត់រួច ចងដោយខ្សែក្រវាត់ខ្មៅ',
      zh: '三维图：叠好的白色道服，用黑带系好',
      ko: '3D 이미지: 검은 띠로 묶어 접어 둔 흰 도복',
    },
  },
  '/photos/uniform-bottle-towel.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a folded uniform, a red water bottle and a rolled grey towel',
      km: 'រូបភាព 3D នៃឯកសណ្ឋានបត់រួច ដបទឹកពណ៌ក្រហម និងកន្សែងពណ៌ប្រផេះមូរ',
      zh: '三维图：叠好的道服、红色水瓶和卷好的灰色毛巾',
      ko: '3D 이미지: 접어 둔 도복, 빨간 물병, 말아 둔 회색 수건',
    },
  },
  '/photos/stacked-mats.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of five thick training mats in blue and red, with a white belt on top',
      km: 'រូបភាព 3D នៃកម្រាលហ្វឹកហាត់ក្រាស់ប្រាំផ្ទាំងពណ៌ខៀវ និងក្រហមដាក់លើគ្នា មានខ្សែក្រវាត់សនៅខាងលើ',
      zh: '三维图：五块蓝红相间的厚训练垫叠在一起，上面放着一条白带',
      ko: '3D 이미지: 파랑과 빨강의 두꺼운 훈련 매트 다섯 장, 맨 위에 흰 띠',
    },
  },
  '/photos/belts-on-steps.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of five steps going up, with a rolled belt on each: white, yellow, green, blue and black',
      km: 'រូបភាព 3D នៃជណ្តើរប្រាំកាំឡើងទៅលើ កាំនីមួយៗមានខ្សែក្រវាត់មូរ៖ ស លឿង បៃតង ខៀវ និងខ្មៅ',
      zh: '三维图：五级向上的台阶，每级放一条卷好的腰带：白、黄、绿、蓝、黑',
      ko: '3D 이미지: 위로 올라가는 다섯 계단에 하나씩 놓인 띠: 흰, 노란, 초록, 파란, 검은 띠',
    },
  },
  '/photos/unbroken-board.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a wooden board that has not been broken, beside a white belt',
      km: 'រូបភាព 3D នៃក្តារឈើមួយដែលមិនទាន់បាក់ នៅក្បែរខ្សែក្រវាត់ស',
      zh: '三维图：一块没有被踢破的木板，旁边是一条白带',
      ko: '3D 이미지: 아직 깨지지 않은 송판과 그 옆의 흰 띠',
    },
  },
  '/photos/practice-mat-at-home.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a red mat on a wooden floor, with a rolled white belt on it',
      km: 'រូបភាព 3D នៃកម្រាលក្រហមមួយនៅលើកម្រាលឈើ មានខ្សែក្រវាត់សមូរនៅលើ',
      zh: '三维图：木地板上的一块红色垫子，上面放着卷好的白带',
      ko: '3D 이미지: 나무 바닥 위의 빨간 매트와 그 위에 말아 둔 흰 띠',
    },
  },
}

/** What we know about a photo, or undefined for a picture that is not in public/photos. */
export function sitePhoto(src: string | undefined): SitePhoto | undefined {
  return src && Object.hasOwn(SITE_PHOTOS, src) ? SITE_PHOTOS[src] : undefined
}
