/**
 * Reads ONE Khmer version of a blog post (content/blog-km/<slug>.md), and says whether the website may show it.
 *
 * A Khmer version is the same article in another language, not a second article: its file has the English post's file
 * name, and it takes the date, author, category and cover picture from that post. Its own file holds the Khmer words.
 *
 * It is published only when it says `checkedByNativeSpeaker: true`. Anything else, a missing line included, keeps it
 * off the live website (see khmerStatus).
 *
 * Pure: no files, so `npm run check:data` and the unit tests run exactly the code the website runs.
 */
import type { MetadataRoute } from 'next'
import { extractHeadings, nonEmptyString, splitFrontMatter, toIsoDate, type BlogHeading, type BlogPost } from '@/lib/blogParse'
import { articleLanguages, englishArticlePath, khmerArticlePath } from '@/lib/khmerAddress'
import { markdocTablesToGfm } from '@/lib/markdocTables'

/** Every field a Khmer version's front matter may have. The content editor (lib/keystatic/blogKm.tsx) offers exactly these; a test keeps the two lists equal. */
export const KHMER_FIELDS = [
  'title',
  'description',
  'checkedByNativeSpeaker',
  'updated',
  'coverAlt',
  'coverCaption',
  'seoTitle',
  'seoDescription',
] as const

export interface KhmerText {
  slug: string
  title: string
  description: string
  /** A native Khmer speaker has read it: the only thing that puts it on the live website. */
  checked: boolean
  updated?: string
  coverAlt?: string
  coverCaption?: string
  seoTitle?: string
  seoDescription?: string
  content: string
  headings: BlogHeading[]
}

export type KhmerStatus = 'live' | 'preview' | 'hidden'

/** A Khmer version the website builds a page for, with the English post it translates. */
export interface KhmerPost extends KhmerText {
  status: Exclude<KhmerStatus, 'hidden'>
  english: BlogPost
}

export type ReadKhmerResult = { ok: true; text: KhmerText } | { ok: false; reason: string }

/** Reads a Khmer version, or says in plain English why it cannot be used. Never throws. */
export function readKhmerText(slug: string, raw: string): ReadKhmerResult {
  const front = splitFrontMatter(raw)
  if (!front.ok) return front
  const { data } = front
  const content = markdocTablesToGfm(front.body)

  const title = nonEmptyString(data.title)
  const description = nonEmptyString(data.description)
  if (!title || !description || !content.trim()) {
    const missing = [!title && 'title', !description && 'description', !content.trim() && 'the article text'].filter(Boolean)
    return { ok: false, reason: `missing -> ${missing.join(', ')}` }
  }

  return {
    ok: true,
    text: {
      slug,
      title,
      description,
      // Only a real true counts: "yes" or "true" typed in quotes by hand must not publish anything by accident.
      checked: data.checkedByNativeSpeaker === true,
      updated: toIsoDate(data.updated) ?? undefined,
      coverAlt: nonEmptyString(data.coverAlt) ?? undefined,
      coverCaption: nonEmptyString(data.coverCaption) ?? undefined,
      seoTitle: nonEmptyString(data.seoTitle) ?? undefined,
      seoDescription: nonEmptyString(data.seoDescription) ?? undefined,
      content,
      headings: extractHeadings(content),
    },
  }
}

/**
 * Whether a Khmer version is shown, and to whom:
 *   live     published: a native speaker has checked it and its English post is published. It is linked, listed in the
 *            sitemap and open to search engines.
 *   preview  not published, but built so the person checking it can read the page: while developing, and on Vercel's
 *            preview builds. The page says it is a draft and asks search engines to stay away. Nothing links to it.
 *   hidden   not built at all. This is what the live website does with anything that has not been checked.
 */
export function khmerStatus(checked: boolean, englishDraft: boolean, env: { NODE_ENV?: string; VERCEL_ENV?: string }): KhmerStatus {
  if (checked && !englishDraft) return 'live'
  if (env.VERCEL_ENV === 'production') return 'hidden'
  if (env.NODE_ENV === 'development') return 'preview'
  // A preview build leaves English drafts out, so there would be no English article to put beside this one.
  if (env.VERCEL_ENV === 'preview' && !englishDraft) return 'preview'
  return 'hidden'
}

/**
 * Keeps a Khmer reader on Khmer pages: a link in the text to an English article goes to its Khmer version when that is
 * published. The writer simply keeps the links of the English post.
 */
export function withKhmerLinks(markdown: string, published: ReadonlySet<string>): string {
  return markdown.replace(/(\]\(|href=")\/blog\/([a-z0-9-]+)(?=[)#?"\s])/g, (link, opening: string, slug: string) =>
    published.has(slug) ? `${opening}${khmerArticlePath(slug)}` : link
  )
}

/**
 * The articles' lines in the sitemap. An article with a published Khmer version gets one line per language, and both
 * lines name both addresses, so a search engine knows they are the same article.
 */
export function articleSitemapEntries(
  siteUrl: string,
  posts: { slug: string; date: string; updated?: string }[],
  published: { slug: string; updated?: string }[]
): MetadataRoute.Sitemap {
  const khmer = new Map(published.map((post) => [post.slug, post]))
  return posts.flatMap((post) => {
    const shared = { changeFrequency: 'monthly' as const, priority: 0.8 }
    const english = { url: `${siteUrl}${englishArticlePath(post.slug)}`, ...shared, lastModified: post.updated ?? post.date }
    const translation = khmer.get(post.slug)
    if (!translation) return [english]

    const languages = Object.fromEntries(
      Object.entries(articleLanguages(post.slug)).map(([language, path]) => [language, `${siteUrl}${path}`])
    )
    return [
      { ...english, alternates: { languages } },
      {
        url: `${siteUrl}${khmerArticlePath(post.slug)}`,
        ...shared,
        lastModified: translation.updated ?? english.lastModified,
        alternates: { languages },
      },
    ]
  })
}
