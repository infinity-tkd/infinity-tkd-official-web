/**
 * The photos in public/photos: what each one shows, in every language of the site, and who to credit.
 *
 * Most are the owner's own photos (folder "website photo", 2026-12-22). A few come from Wikimedia Commons, under a
 * licence that lets anyone use them when the author is named: those have a `credit`, and the page that shows one also
 * shows <PhotoCredit>. An outside photo never stands for our own students, coaches or dojang, and says what it is.
 *
 * To add a photo: save it in public/photos (1920 px wide at most, under 400 KB), then add it here, or in
 * data/articlePhotos.ts when only articles show it: every page downloads this list, so it stays short. A file that is
 * not listed, or a listed file that is missing, fails tests/unit/photos.test.ts. People are named only when the owner has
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
  // For the blog articles (2026-12-23).
  // For the articles that had no picture (2026-12-29): the owner's photos in landscape, three outside photos, and 3D
  // pictures made in Blender. Those show things, never a student, and their description says that they are 3D.
}

/** What we know about a photo, or undefined for a picture that is not in public/photos. */
export function sitePhoto(src: string | undefined): SitePhoto | undefined {
  return src && Object.hasOwn(SITE_PHOTOS, src) ? SITE_PHOTOS[src] : undefined
}
