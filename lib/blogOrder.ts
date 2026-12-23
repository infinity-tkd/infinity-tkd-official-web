import { PILLARS } from '@/data/searchQuestions'
import type { BlogPostMeta } from '@/lib/blog'

/** The articles of the content plan, in the order the plan lists them (data/searchQuestions.ts). */
const PLANNED = PILLARS.flatMap((pillar) => pillar.clusters.flatMap((cluster) => cluster.home ?? []))

const place = (post: BlogPostMeta) => {
  const index = PLANNED.indexOf(`/blog/${post.slug}`)
  return index === -1 ? PLANNED.length : index
}

/**
 * Newest first, by the day a post was last written on. Posts of the same day follow the content plan, so the articles a
 * beginner needs come before the special ones instead of in the order of the alphabet.
 */
export function newestThenPlan<Post extends BlogPostMeta>(posts: Post[]): Post[] {
  const day = (post: Post) => post.updated ?? post.date
  return [...posts].sort((a, b) => day(b).localeCompare(day(a)) || place(a) - place(b) || a.title.localeCompare(b.title))
}
