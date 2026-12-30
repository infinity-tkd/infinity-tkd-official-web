/**
 * The photos of library lessons, by the lesson's id. Only the server reads this list (app/library/[category]/[slug]), and it
 * sends a lesson no more than its own photo.
 *
 * A photo of a technique must show exactly that technique, done correctly. When a coach is not sure, leave it out: the page
 * then shows the Korean name on a plate. A photo from outside is only for a lesson about history or rules, never for our own
 * technique, and it carries its author's name (data/articlePhotos.ts).
 */
import { ALL_PHOTOS, type DescribedPhoto } from '@/data/articlePhotos'

export const LIBRARY_PHOTOS: Record<string, string> = {
  'side-kick-yop-chagi': '/photos/high-kick-between-the-seats.jpg',
  'rule-01': '/photos/olympic-sparring.jpg',
  'hist-02': '/photos/folded-uniform-white-belt.jpg',
  'hist-05': '/photos/kukkiwon-entrance.jpg',
  'hist-07': '/photos/paris-2024-taekwondo-hall.jpg',
}

/** A lesson's photo with its size, its description in every language and its credit. */
export type LessonPhoto = DescribedPhoto & { src: string }

export function lessonPhoto(id: string): LessonPhoto | undefined {
  const src = LIBRARY_PHOTOS[id]
  return src ? { src, ...ALL_PHOTOS[src] } : undefined
}
