/**
 * Photos in public/photos that only articles show. They have the same rules as data/sitePhotos.ts, but only the server
 * reads this list, so visitors do not download it. A photo that a page shows belongs in data/sitePhotos.ts.
 */
import { SITE_PHOTOS, type SitePhoto } from '@/data/sitePhotos'
import type { Language } from '@/data/translations'
import khmer from '@/data/words/photos.km'
import korean from '@/data/words/photos.ko'
import chinese from '@/data/words/photos.zh'

/** A photo with its description in every language. Only the server reads these, so they can stand together. */
export type DescribedPhoto = Omit<SitePhoto, 'alt'> & { alt: Record<Language, string> }

export const ARTICLE_PHOTOS: Record<string, DescribedPhoto> = {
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
  '/photos/infinity-group-with-flag.jpg': {
    width: 1814,
    height: 1550,
    alt: {
      en: 'Ten people in Taekwondo uniforms and sports clothes stand behind a black Infinity Taekwondo flag outdoors',
      km: 'មនុស្សដប់នាក់ក្នុងឯកសណ្ឋានតេក្វាន់ដូ និងសម្លៀកបំពាក់កីឡា ឈរខាងក្រោយទង់ខ្មៅរបស់ Infinity នៅខាងក្រៅ',
      zh: '十个人身穿跆拳道道服和运动服，站在户外的黑色 Infinity 旗帜后面',
      ko: '태권도 도복과 운동복을 입은 열 명이 야외에서 검은색 Infinity 깃발 뒤에 선 모습',
    },
  },
  '/photos/high-kick-between-the-seats.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt holds a high side kick on the steps of a stadium between white and red seats',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់ទាត់ចំហៀងខ្ពស់ នៅលើជណ្តើរពហុកីឡដ្ឋាន រវាងកៅអីពណ៌ស និងក្រហម',
      zh: '一名黑带站在体育场红白座椅之间的台阶上，保持高位侧踢',
      ko: '경기장의 흰색과 빨간색 좌석 사이 계단에서 높은 옆차기를 유지하는 유단자',
    },
  },
  '/photos/flying-kick-after-sunset.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A black belt in a flying kick against a dark red evening sky over Phnom Penh',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់លោតទាត់លើអាកាស ក្រោមមេឃពណ៌ក្រហមងងឹតពេលល្ងាច នៅភ្នំពេញ',
      zh: '金边暗红色的傍晚天空下，一名黑带腾空飞踢',
      ko: '프놈펜의 검붉은 저녁 하늘을 배경으로 뛰어 차는 유단자',
    },
  },
  '/photos/two-women-black-belts.jpg': {
    width: 1440,
    height: 900,
    alt: {
      en: 'Two women in white uniforms and black belts, one facing the camera and one turned to the side, in low light',
      km: 'ស្ត្រីពីរនាក់ក្នុងឯកសណ្ឋានស និងខ្សែក្រវាត់ខ្មៅ ម្នាក់មើលមកកាមេរ៉ា ម្នាក់បែរទៅចំហៀង ក្នុងពន្លឺតិច',
      zh: '两名身穿白色道服、系黑带的女子，一人面向镜头，一人侧身，光线昏暗',
      ko: '흰 도복에 검은 띠를 맨 여성 두 명, 한 명은 카메라를 보고 한 명은 옆으로 선 어두운 조명의 사진',
    },
  },
  '/photos/kick-at-a-target.jpg': {
    width: 1920,
    height: 1250,
    alt: {
      en: 'An athlete kicks high towards a yellow target that a partner holds up',
      km: 'អត្តពលិកម្នាក់ទាត់ខ្ពស់ទៅរកផ្ទាំងគោលពណ៌លឿងដែលដៃគូលើកកាន់',
      zh: '一名运动员高踢同伴举起的黄色脚靶',
      ko: '파트너가 들어 올린 노란색 미트를 향해 높이 차는 선수',
    },
  },
  '/photos/black-belt-knot.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Close view of the flat knot of a black martial arts belt',
      km: 'រូបថតជិតនៃចំណងរាបស្មើរបស់ខ្សែក្រវាត់ខ្មៅ',
      zh: '武术黑带上扁平绳结的近距离特写',
      ko: '검은 띠의 납작한 매듭을 가까이서 찍은 사진',
    },
    credit: {
      author: 'NainDeathlegs',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Black_belt_tied.jpg',
    },
  },
  '/photos/twelve-rolled-belts.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of twelve rolled belts in three rows on a dark mat, the first one red and the others white',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់មូរដប់ពីរជាបីជួរលើកម្រាលងងឹត ខ្សែទីមួយពណ៌ក្រហម ឯខ្សែផ្សេងទៀតពណ៌ស',
      zh: '三维图：深色垫子上三排共十二条卷好的腰带，第一条是红色，其余是白色',
      ko: '3D 이미지: 어두운 매트 위에 세 줄로 놓인 말아 둔 띠 열두 개, 첫 번째는 빨간색이고 나머지는 흰색',
    },
  },
  '/photos/untied-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of an untied white belt lying on a dark training mat',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់សដែលស្រាយចេញ ដាក់លើកម្រាលហ្វឹកហាត់ពណ៌ងងឹត',
      zh: '三维图：一条解开的白带放在深色训练垫上',
      ko: '3D 이미지: 어두운 훈련 매트 위에 풀어 놓은 흰 띠',
    },
  },
  '/photos/sorn-davin-london-2012.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Sorn Davin of Cambodia in blue and María Espinoza of Mexico in red kick at the London 2012 Olympics, with the referee behind them',
      km: 'កីឡាការិនីកម្ពុជា Sorn Davin ពាក់ពណ៌ខៀវ និង María Espinoza មកពីម៉ិកស៊ិកពាក់ពណ៌ក្រហម កំពុងទាត់គ្នានៅកីឡាអូឡាំពិកឡុងដ៍ ២០១២ ដោយមានអាជ្ញាកណ្តាលនៅខាងក្រោយ',
      zh: '2012 年伦敦奥运会上，穿蓝色护具的柬埔寨选手 Sorn Davin 与穿红色护具的墨西哥选手 María Espinoza 正在踢击，主裁判站在后面',
      ko: '2012년 런던 올림픽에서 파란색 호구의 캄보디아 소른 다빈과 빨간색 호구의 멕시코 마리아 에스피노사가 발차기를 하고, 뒤에 주심이 서 있는 모습',
    },
    credit: {
      author: 'Gbrumfiel',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Davin_Sorn_vs_Mar%C3%ADa_Espinoza_at_the_2012_Olympic_games.jpg',
    },
  },
  '/photos/paris-2024-taekwondo-court.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'Referees stand around the eight-sided Taekwondo court at the Paris 2024 Olympics, with cameras and spectators behind them',
      km: 'អាជ្ញាកណ្តាលឈរជុំវិញសង្វៀនតេក្វាន់ដូរាងប្រាំបីជ្រុងនៅកីឡាអូឡាំពិកប៉ារីស ២០២៤ ដោយមានកាមេរ៉ា និងអ្នកទស្សនានៅខាងក្រោយ',
      zh: '2024 年巴黎奥运会上，裁判站在八角形跆拳道场地周围，后面是摄像机和观众',
      ko: '2024년 파리 올림픽의 팔각형 태권도 경기장 둘레에 심판들이 서 있고, 뒤에 카메라와 관중이 보이는 모습',
    },
    credit: {
      author: 'AlSepPhoenix',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Grand_Palais_-_JO_Paris_2024_-_Taekwondo_(07).jpg',
    },
  },
  '/photos/paris-2024-taekwondo-hall.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'The Taekwondo hall of the Paris 2024 Olympics seen from above, with the court, large screens and rows of computers',
      km: 'សាលប្រកួតតេក្វាន់ដូនៅកីឡាអូឡាំពិកប៉ារីស ២០២៤ មើលពីលើ មានសង្វៀន អេក្រង់ធំៗ និងជួរកុំព្យូទ័រ',
      zh: '从高处看 2024 年巴黎奥运会跆拳道馆：比赛场地、大屏幕和一排排电脑',
      ko: '위에서 본 2024년 파리 올림픽 태권도 경기장, 경기 매트와 대형 화면, 줄지어 놓인 컴퓨터가 보이는 모습',
    },
    credit: {
      author: 'AlSepPhoenix',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Grand_Palais_-_JO_Paris_2024_-_Taekwondo_(03).jpg',
    },
  },
  '/photos/virtual-reality-headset.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'A person seen from behind wears a white virtual reality headset and lifts a controller, with their reflection in dark glass',
      km: 'មនុស្សម្នាក់មើលពីក្រោយ ពាក់ឧបករណ៍ VR ពណ៌ស ហើយលើកឧបករណ៍បញ្ជា ដោយមានស្រមោលឆ្លុះក្នុងកញ្ចក់ងងឹត',
      zh: '一个人的背影：头戴白色虚拟现实头盔，举起手柄，深色玻璃上映出倒影',
      ko: '흰색 가상현실 헤드셋을 쓰고 컨트롤러를 든 사람의 뒷모습, 어두운 유리에 비친 모습이 함께 보임',
    },
    credit: {
      author: 'InclusiveGameLab',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:InclusiveGameLab_Person-Playing-Virtual-Reality_9_CC-BY-SA.jpg',
    },
  },
  '/photos/phone-on-a-tripod.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a phone on a small tripod that films a red kicking pad on a dark training floor',
      km: 'រូបភាព 3D នៃទូរស័ព្ទលើជើងទម្រតូច កំពុងថតទ្រនាប់ទាត់ពណ៌ក្រហមលើកម្រាលហ្វឹកហាត់ងងឹត',
      zh: '三维图：小三脚架上的手机正在拍摄深色训练垫上的红色脚靶',
      ko: '3D 이미지: 어두운 훈련장 바닥에서 작은 삼각대 위의 휴대전화가 빨간 발차기 미트를 촬영하는 모습',
    },
  },
  '/photos/phone-and-black-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a phone with a plain white card on its screen, lying next to a rolled black belt',
      km: 'រូបភាព 3D នៃទូរស័ព្ទដែលមានកាតពណ៌សធម្មតាលើអេក្រង់ ដាក់ក្បែរខ្សែក្រវាត់ខ្មៅដែលមូររួច',
      zh: '三维图：手机屏幕上是一张简单的白色卡片，旁边放着一条卷好的黑带',
      ko: '3D 이미지: 화면에 단순한 흰색 카드가 보이는 휴대전화가 말아 둔 검은 띠 옆에 놓인 모습',
    },
  },
  '/photos/open-door-and-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a rolled white belt in a dark room with a red door that stands open to the light',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់សដែលមូររួច ក្នុងបន្ទប់ងងឹត មានទ្វារក្រហមបើកទៅរកពន្លឺ',
      zh: '三维图：昏暗的房间里放着一条卷好的白带，一扇红门敞开，门外透着光',
      ko: '3D 이미지: 어두운 방에 말아 둔 흰 띠가 있고, 빨간 문이 빛을 향해 열려 있는 모습',
    },
  },
  '/photos/height-ruler-and-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a wooden height ruler with a red marker, next to a rolled white belt',
      km: 'រូបភាព 3D នៃបន្ទាត់ឈើសម្រាប់វាស់កម្ពស់ មានសញ្ញាក្រហម នៅក្បែរខ្សែក្រវាត់សដែលមូររួច',
      zh: '三维图：带红色标记的木制身高尺，旁边是一条卷好的白带',
      ko: '3D 이미지: 빨간 표시가 달린 나무 키재기 자와 그 옆에 말아 둔 흰 띠',
    },
  },
  '/photos/sound-wave-and-black-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a sound wave made of white slats with one tall red beat, behind a rolled black belt',
      km: 'រូបភាព 3D នៃរលកសំឡេងធ្វើពីបន្ទះស មានចង្វាក់ក្រហមមួយខ្ពស់ជាងគេ នៅពីក្រោយខ្សែក្រវាត់ខ្មៅដែលមូររួច',
      zh: '三维图：由白色竖条组成的声波，其中一个红色节拍最高，前面放着一条卷好的黑带',
      ko: '3D 이미지: 흰색 막대로 된 음파에 빨간 박자 하나가 높이 솟아 있고, 앞에 말아 둔 검은 띠가 놓인 모습',
    },
  },
  '/photos/floor-spots-one-red.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of five round floor markers in a curve, four white and one red, with a rolled white belt',
      km: 'រូបភាព 3D នៃសញ្ញាមូលប្រាំលើកម្រាលតម្រៀបជាខ្សែកោង សបួន និងក្រហមមួយ ជាមួយខ្សែក្រវាត់សដែលមូររួច',
      zh: '三维图：五个圆形地面标记排成弧线，四白一红，旁边是一条卷好的白带',
      ko: '3D 이미지: 둥근 바닥 표시 다섯 개가 곡선으로 놓여 있고, 넷은 흰색 하나는 빨간색이며, 말아 둔 흰 띠가 함께 있는 모습',
    },
  },
  '/photos/ear-defenders-and-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of red ear defenders on a dark floor, next to a rolled white belt',
      km: 'រូបភាព 3D នៃកាសការពារត្រចៀកពណ៌ក្រហមលើកម្រាលងងឹត នៅក្បែរខ្សែក្រវាត់សដែលមូររួច',
      zh: '三维图：深色地面上的红色隔音耳罩，旁边是一条卷好的白带',
      ko: '3D 이미지: 어두운 바닥에 놓인 빨간 귀마개와 그 옆에 말아 둔 흰 띠',
    },
  },
  '/photos/rice-bananas-and-water.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a bowl of rice, two bananas and a red water bottle on a dark floor',
      km: 'រូបភាព 3D នៃចានបាយមួយ ចេកពីរផ្លែ និងដបទឹកពណ៌ក្រហមលើកម្រាលងងឹត',
      zh: '三维图：深色地面上的一碗米饭、两根香蕉和一个红色水瓶',
      ko: '3D 이미지: 어두운 바닥 위의 밥 한 그릇, 바나나 두 개, 빨간 물병',
    },
  },
  '/photos/belt-in-the-mirror.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a rolled white belt in front of a tall mirror that shows its reflection',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់សដែលមូររួច នៅមុខកញ្ចក់ខ្ពស់ដែលឆ្លុះឃើញស្រមោលរបស់វា',
      zh: '三维图：一条卷好的白带放在高镜子前，镜中映出它的倒影',
      ko: '3D 이미지: 긴 거울 앞에 놓인 말아 둔 흰 띠와 거울에 비친 모습',
    },
  },
  '/photos/scale-and-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a rolled white belt on a grey bathroom scale with a blank red display',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់សដែលមូររួច ដាក់លើជញ្ជីងពណ៌ប្រផេះដែលអេក្រង់ក្រហមគ្មានលេខ',
      zh: '三维图：灰色体重秤上放着一条卷好的白带，红色显示屏上没有数字',
      ko: '3D 이미지: 숫자가 없는 빨간 화면의 회색 체중계 위에 말아 둔 흰 띠가 놓인 모습',
    },
  },
  '/photos/three-uniform-sizes.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of three folded white uniforms, small, medium and large, tied with their belts',
      km: 'រូបភាព 3D នៃឯកសណ្ឋានសបីកញ្ចប់បត់រួច តូច មធ្យម និងធំ ចងដោយខ្សែក្រវាត់',
      zh: '三维图：三套叠好的白色道服，分为小、中、大号，用腰带系着',
      ko: '3D 이미지: 띠로 묶어 개어 놓은 작은, 중간, 큰 크기의 흰 도복 세 벌',
    },
  },
  '/photos/bare-foot-kick.jpg': {
    width: 1600,
    height: 1067,
    alt: {
      en: 'A black belt kicks in the air with bare feet, one foot close to the camera',
      km: 'ខ្សែក្រវាត់ខ្មៅម្នាក់ទាត់ក្នុងអាកាសដោយជើងទទេ ជើងម្ខាងនៅជិតកាមេរ៉ា',
      zh: '一名黑带赤脚在空中踢腿，一只脚靠近镜头',
      ko: '유단자가 맨발로 공중에서 차는 모습, 한쪽 발이 카메라 가까이에 있음',
    },
  },
  '/photos/kick-past-the-target.jpg': {
    width: 1600,
    height: 1065,
    alt: {
      en: 'An athlete kicks so fast that the yellow target and the leg look blurred in the photo',
      km: 'អត្តពលិកម្នាក់ទាត់លឿនខ្លាំង រហូតដល់គោលដៅពណ៌លឿង និងជើងមើលទៅព្រាលក្នុងរូបថត',
      zh: '一名运动员踢得很快，照片中黄色的靶子和腿都显得模糊',
      ko: '선수가 매우 빠르게 차서 사진 속 노란 표적과 다리가 흐릿하게 보이는 모습',
    },
  },
  '/photos/heart-rate-watch.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a smartwatch with a red heartbeat line on its screen, next to a rolled black belt',
      km: 'រូបភាព 3D នៃនាឡិកាវៃឆ្លាតដែលបង្ហាញខ្សែចង្វាក់បេះដូងពណ៌ក្រហម នៅក្បែរខ្សែក្រវាត់ខ្មៅដែលមូររួច',
      zh: '三维图：智能手表屏幕上显示红色心跳线，旁边是一条卷好的黑带',
      ko: '3D 이미지: 화면에 빨간 심장 박동 선이 보이는 스마트워치와 그 옆에 말아 둔 검은 띠',
    },
  },
  '/photos/laptop-with-kick-figure.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a laptop that shows the joints of a kicking figure, next to a rolled black belt',
      km: 'រូបភាព 3D នៃកុំព្យូទ័រយួរដៃដែលបង្ហាញសន្លាក់របស់រូបមនុស្សកំពុងទាត់ នៅក្បែរខ្សែក្រវាត់ខ្មៅដែលមូររួច',
      zh: '三维图：笔记本电脑屏幕上显示踢腿人形的各个关节，旁边是一条卷好的黑带',
      ko: '3D 이미지: 발차기하는 사람의 관절이 화면에 표시된 노트북과 그 옆에 말아 둔 검은 띠',
    },
  },
  '/photos/lotus-bud-and-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a pink lotus bud lying next to a rolled white belt',
      km: 'រូបភាព 3D នៃក្រពុំផ្កាឈូកពណ៌ផ្កាឈូក ដាក់ក្បែរខ្សែក្រវាត់សដែលមូររួច',
      zh: '三维图：一朵粉色荷花花苞，旁边放着一条卷好的白带',
      ko: '3D 이미지: 분홍색 연꽃 봉오리와 그 옆에 놓인 말아 둔 흰 띠',
    },
  },
  '/photos/rings-around-a-red-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a rolled red belt with rings that spread around it like sound',
      km: 'រូបភាព 3D នៃខ្សែក្រវាត់ក្រហមដែលមូររួច មានរង្វង់រាលដាលជុំវិញដូចសំឡេង',
      zh: '三维图：一条卷好的红带，周围的圆环像声音一样向外扩散',
      ko: '3D 이미지: 말아 둔 빨간 띠를 중심으로 고리가 소리처럼 퍼져 나가는 모습',
    },
  },
  '/photos/hundred-training-days.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a hundred small tiles in rows, a few of them missing and the last one red',
      km: 'រូបភាព 3D នៃបន្ទះតូចមួយរយតម្រៀបជាជួរ ខ្វះខ្លះៗ ហើយបន្ទះចុងក្រោយពណ៌ក្រហម',
      zh: '三维图：一百块小方块排成几行，缺了几块，最后一块是红色',
      ko: '3D 이미지: 작은 조각 백 개가 줄지어 있고, 몇 개는 빠져 있으며 마지막 하나는 빨간색인 모습',
    },
  },
  '/photos/medal-and-white-belt.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of a gold medal with a red ribbon, lying next to a rolled white belt',
      km: 'រូបភាព 3D នៃមេដាយមាសមានខ្សែបូក្រហម ដាក់ក្បែរខ្សែក្រវាត់សដែលមូររួច',
      zh: '三维图：一枚系着红色绶带的金牌，旁边放着一条卷好的白带',
      ko: '3D 이미지: 빨간 리본이 달린 금메달과 그 옆에 놓인 말아 둔 흰 띠',
    },
  },
  '/photos/books-and-belt-bookmark.jpg': {
    width: 1600,
    height: 900,
    alt: {
      en: 'A 3D picture of four stacked books, one with a white belt as its bookmark',
      km: 'រូបភាព 3D នៃសៀវភៅបួនក្បាលដាក់ត្រួតគ្នា មួយក្បាលប្រើខ្សែក្រវាត់សជាសញ្ញាចំណាំទំព័រ',
      zh: '三维图：四本书叠在一起，其中一本用白带当书签',
      ko: '3D 이미지: 쌓아 놓은 책 네 권, 그중 한 권에 흰 띠가 책갈피로 끼워진 모습',
    },
  },
}

/** Every photo in public/photos. For the server and the tests, never for a component that runs in the browser. */
export const ALL_PHOTOS: Record<string, DescribedPhoto> = {
  ...Object.fromEntries(
    Object.entries(SITE_PHOTOS).map(([src, photo]) => [src, { ...photo, alt: { en: photo.alt, km: khmer[src], zh: chinese[src], ko: korean[src] } }])
  ),
  ...ARTICLE_PHOTOS,
}
