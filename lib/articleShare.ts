import { ALL_PHOTOS } from '@/data/articlePhotos'
import { shareImageUrl } from '@/lib/blog'
import { SHARE_IMAGE } from '@/lib/seo'

/**
 * The picture shown when an article is shared: its own, or the site's picture when it has none that can serve there.
 * With its size and kind where we know them (our own photos), so that Facebook and Telegram can show the large card the
 * first time somebody shares the link instead of only after they have fetched the picture once.
 */
export function articleShareImage(post: { socialImage?: string; cover?: { src: string } }, alt: string) {
  const url = shareImageUrl(post)
  if (!url) return SHARE_IMAGE
  const photo = ALL_PHOTOS[url]
  return photo ? { url, width: photo.width, height: photo.height, type: 'image/jpeg', alt } : { url, alt }
}
