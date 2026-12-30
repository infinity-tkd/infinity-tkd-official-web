import { ALL_PHOTOS } from '@/data/articlePhotos'
import { shareImageUrl } from '@/lib/blog'
import { SHARE_IMAGE } from '@/lib/seo'

/**
 * A picture for shared links, with its size and kind where we know them (our own photos), so that Facebook and Telegram
 * can show the large card the first time somebody shares the link instead of only after they have fetched it once.
 */
export function sharedPhoto(url: string, alt: string) {
  const photo = ALL_PHOTOS[url]
  return photo ? { url, width: photo.width, height: photo.height, type: 'image/jpeg', alt } : { url, alt }
}

/** The picture shown when an article is shared: its own, or the site's picture when it has none that can serve there. */
export function articleShareImage(post: { socialImage?: string; cover?: { src: string } }, alt: string) {
  const url = shareImageUrl(post)
  return url ? sharedPhoto(url, alt) : SHARE_IMAGE
}
