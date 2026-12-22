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
  '/photos/olympic-stadium-seats.jpg': {
    width: 1920,
    height: 1080,
    alt: {
      en: 'The curved stands of the National Olympic Stadium in Phnom Penh',
      km: 'កន្លែងអង្គុយរាងកោងនៃពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ',
      zh: '金边国家奥林匹克体育场的弧形看台',
      ko: '프놈펜 국립 올림픽 스타디움의 곡선형 관중석',
    },
    credit: {
      author: 'I G',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Seats_in_Phnom_Penh_Olympic_Stadium_(14562683674).jpg',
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
}

/** What we know about a photo, or undefined for a picture that is not in public/photos. */
export function sitePhoto(src: string | undefined): SitePhoto | undefined {
  return src && Object.hasOwn(SITE_PHOTOS, src) ? SITE_PHOTOS[src] : undefined
}
