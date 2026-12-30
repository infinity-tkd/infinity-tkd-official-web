/**
 * Links to blog articles for pages outside the blog, such as a library lesson: the article's own title, and for a Khmer
 * reader the published Khmer version. Reads the article files, so it is for the server only.
 */
import type { QuestionLink } from '@/data/searchQuestions'
import { getPostBySlug } from '@/lib/blog'
import { englishArticlePath, khmerArticlePath } from '@/lib/khmerAddress'
import { getPublishedKhmerPosts } from '@/lib/khmerPosts'

/** The links, in the order given. An article that is a draft or does not exist is left out. */
export function articleLinks(slugs: string[]): QuestionLink[] {
  const khmer = getPublishedKhmerPosts()
  return slugs.flatMap((slug) => {
    const post = getPostBySlug(slug)
    if (!post) return []
    const translated = khmer.find((item) => item.slug === slug)
    return [
      {
        id: slug,
        question: { en: post.title, ...(translated ? { km: translated.title } : {}) },
        href: englishArticlePath(slug),
        ...(translated ? { hrefKm: khmerArticlePath(slug) } : {}),
      },
    ]
  })
}
