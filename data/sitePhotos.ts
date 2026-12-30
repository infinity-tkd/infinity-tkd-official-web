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
import { wordPack } from '@/lib/words'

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
  /** What the photo shows, in English. The other languages are in data/words/photos.*.ts. */
  alt: string
  /** Only for photos that are not ours. */
  credit?: PhotoCreditInfo
}

export const SITE_PHOTOS: Record<string, SitePhoto> = {
  '/photos/flying-kick-at-a-board.jpg': {
    width: 1331,
    height: 1600,
    alt: 'A black belt in the air, kicking up at a wooden board that another black belt holds',
  },
  '/photos/board-break-in-the-air.jpg': {
    width: 1920,
    height: 1080,
    alt: 'A jumping kick breaks a wooden board held high by a partner',
  },
  '/photos/kick-towards-a-held-board.jpg': {
    width: 1920,
    height: 1079,
    alt: 'In the middle of a jump, the knee folds before the kick reaches the board',
  },
  '/photos/spin-in-the-air.jpg': {
    width: 1465,
    height: 824,
    alt: 'A black belt turning sideways in the air during a tricking move',
  },
  '/photos/spinning-kick.jpg': {
    width: 1920,
    height: 1079,
    alt: 'A black belt turning in the air at the start of a spinning kick',
  },
  '/photos/chon-sovan-flying-kick.jpg': {
    width: 1920,
    height: 1443,
    alt: 'Chon Sovan breaks a stack of boards with a flying kick',
  },
  '/photos/four-black-belts.jpg': {
    width: 1920,
    height: 1079,
    alt: 'Four black belts in white uniforms, two of them facing each other in low stances',
  },
  // The owner's photos of 2026-12-28. The owner confirmed both places and that everyone in them may be shown.
  '/photos/stadium-flying-side-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: 'A black belt in a flying side kick above the National Olympic Stadium in Phnom Penh at sunset',
  },
  '/photos/stadium-two-black-belts.jpg': {
    width: 1920,
    height: 1080,
    alt: 'Two black belts at the National Olympic Stadium in Phnom Penh: one kicks high, the other turns upside down in the air',
  },
  // The first screen of the home page: the owner's choice of 2026-12-28.
  '/photos/high-kick-at-sunset.jpg': {
    width: 2560,
    height: 1829,
    alt: 'A black belt kicks straight up during a jump, in front of the National Olympic Stadium at sunset',
  },
  '/photos/kouk-khleang-board-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: 'In the Kouk Khleang dojang, one black belt holds a board and the other kicks it upside down in the air',
  },
  '/photos/black-belt-at-the-top-of-the-stairs.jpg': {
    width: 1280,
    height: 1434,
    alt: 'A long staircase under a blue sky, and at the top a black belt with one leg kicked straight up',
  },
  '/photos/three-black-belts.jpg': {
    width: 1920,
    height: 1083,
    alt: 'Three black belts with their arms crossed, standing among the seats of a stadium',
  },
  // Not a photo: a 3D picture made for /free-class (Blender, 2026-12-28). Its description says so.
  '/photos/white-belt-infinity.jpg': {
    width: 1920,
    height: 1080,
    alt: 'A 3D picture of a white belt laid on a dark mat in the shape of the Infinity logo',
  },
  '/photos/punch.jpg': {
    width: 1920,
    height: 1080,
    alt: 'A black belt in a white uniform punching towards the camera',
  },
  '/photos/high-kick.jpg': {
    width: 1920,
    height: 1080,
    alt: 'A high kick held under a single light, the leg pointing almost straight up',
  },
  // For the blog articles (2026-12-23).
  // For the articles that had no picture (2026-12-29): the owner's photos in landscape, three outside photos, and 3D
  // pictures made in Blender. Those show things, never a student, and their description says that they are 3D.
}

/** What we know about a photo, or undefined for a picture that is not in public/photos. */
export function sitePhoto(src: string | undefined): SitePhoto | undefined {
  return src && Object.hasOwn(SITE_PHOTOS, src) ? SITE_PHOTOS[src] : undefined
}

/** What the photos show in the other languages, by address. */
export const PHOTO_WORDS = wordPack<Record<string, string>>({}, {
  km: () => import('@/data/words/photos.km'),
  zh: () => import('@/data/words/photos.zh'),
  ko: () => import('@/data/words/photos.ko'),
})
