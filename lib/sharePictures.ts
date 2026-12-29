import pictures from '../data/sharePictures.json' with { type: 'json' }
import { membership } from '@/data/pricing'
import { membershipPrices } from '@/lib/membership'

/**
 * The pages with a picture of their own for shared links (Telegram, Facebook, Messenger, WhatsApp, X), by the address
 * of the English page; its Khmer page shows the same one. The words and photos are in data/sharePictures.json and
 * `npm run og-image` draws them. Chat apps keep a copy of a picture by its address: after a change, give it a new
 * file name there (prices-2.jpg).
 */
export interface SharePicture {
  file: string
  photo: string
  /** Which part of the photo stays in view (CSS object-position). */
  at: string
  headline: string[]
  khmer: string
  /** What the photo shows, for people who cannot see it. */
  shows: string
  /** The price written in the picture. Once the real price differs, the page goes back to the brand picture. */
  price?: number
}

export const SHARE_PICTURES: Record<string, SharePicture> = pictures

export function sharePictureOf(path: string) {
  const picture = SHARE_PICTURES[path]
  if (!picture) return undefined
  if (picture.price !== undefined && picture.price !== membershipPrices(membership).registration.now) return undefined
  return {
    url: picture.file,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: `Infinity Taekwondo, Phnom Penh: ${picture.headline.join(' ')} The picture shows ${picture.shows}.`,
  }
}
