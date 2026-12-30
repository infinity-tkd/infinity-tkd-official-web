import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { notFound } from 'next/navigation'
import { ArrowLeft, ChevronRight, Clock, UserRound } from 'lucide-react'
import { ArticleInvitation } from '@/components/blog/ArticleInvitation'
import { CheckedByCoach } from '@/components/blog/CheckedByCoach'
import { PostBody } from '@/components/blog/PostBody'
import { PostCard } from '@/components/blog/PostCard'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { PillarLinks } from '@/components/blog/PillarLinks'
import { QuestionLinks } from '@/components/seo/QuestionLinks'
import { LanguageVersionLink } from '@/components/blog/LanguageVersionLink'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { KhmerOrEnglish } from '@/components/ui/KhmerText'
import { khmerText, khmerWords } from '@/lib/khmerText'
import { formatDay, khmerDigits } from '@/components/seo/localized'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { ALL_PHOTOS } from '@/data/articlePhotos'
import { articleShareImage } from '@/lib/articleShare'
import { formatPostDate, getAllPostSlugs, getPostBySlug, getRelatedPosts, shareImageUrl, toMeta } from '@/lib/blog'
import { DEFAULT_AUTHOR } from '@/lib/blogParse'
import { faqItemsOf } from '@/lib/blogFaq'
import { splitForInvitation } from '@/lib/blogInvitation'
import { sourcesOf } from '@/lib/blogSources'
import { relatedLinks } from '@/lib/answers'
import { articleLanguages, khmerArticlePath } from '@/lib/khmerAddress'
import { getKhmerPost } from '@/lib/khmerPosts'
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, jsonLdString } from '@/lib/structuredData'
import { SITE_NAME, fitTitle, titleForms } from '@/lib/seo'
import { SEARCH_QUESTIONS, pillarByCategory } from '@/data/searchQuestions'
import { READ_IN_KHMER } from '@/data/khmerArticle'
import { siteSettings } from '@/config/siteSettings'

// Unknown slugs 404 immediately instead of rendering on demand.
export const dynamicParams = false

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  // Every published post, the ones hidden from the blog list too: they still have their own page.
  return getAllPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Article not found' }

  const path = `/blog/${post.slug}`
  // Link previews and search engines need the direct picture address, not a Drive/Dropbox share page. The picture
  // chosen for sharing wins over the cover; one that cannot serve there (a link that does not work, a picture
  // embedded in the text) falls back to the next, and finally to the site's own picture.
  const image = articleShareImage(post, post.cover?.alt ?? post.title)
  // What search engines and link previews show can be set apart from what the page shows.
  const searchTitle = post.seoTitle ?? post.title
  const searchDescription = post.seoDescription ?? post.description
  // A published Khmer version is named as this article in Khmer (and it names this one back), so search engines show
  // each language its own page instead of seeing two answers to one question.
  const translated = !post.unlisted && getKhmerPost(post.slug)?.status === 'live'

  return {
    // Long post titles drop the brand suffix rather than being cut off in search results.
    title: { absolute: fitTitle(titleForms(searchTitle)) },
    description: searchDescription,
    authors: [{ name: post.author }],
    keywords: post.tags,
    // A page that sets `alternates` replaces the site-wide ones, so the feed of new articles is named again here.
    alternates: { canonical: path, types: { 'application/rss+xml': '/blog/feed.xml' }, ...(translated ? { languages: articleLanguages(post.slug) } : {}) },
    // A post hidden from the blog list is also kept out of search engines (it is not secret: anyone with the link can open it).
    ...(post.unlisted ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${searchTitle} | Infinity Taekwondo`,
      description: searchDescription,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_US',
      ...(translated ? { alternateLocale: 'km_KH' } : {}),
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: searchTitle,
      description: searchDescription,
      images: [image],
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const meta = toMeta(post)
  const related = getRelatedPosts(meta, 3)
  const path = `/blog/${post.slug}`
  const absoluteUrl = `${siteSettings.brand.canonicalDomain}${path}`

  // The content pillar the post belongs to (its category), and the search question it is the one home of, if any.
  const pillar = pillarByCategory(post.category)
  const question = SEARCH_QUESTIONS.find((q) => q.delivery === 'article' && q.home === path)
  const faqItems = faqItemsOf(post.content)
  // The same article in Khmer: published, or a draft while previewing.
  const khmer = getKhmerPost(post.slug)

  const jsonLd = [
    buildArticleJsonLd({
      title: post.title,
      description: post.seoDescription ?? post.description,
      path,
      image: shareImageUrl(post),
      publishedAt: post.date,
      updatedAt: post.updated,
      checkedByCoach: post.checkedByCoach,
      author: post.author,
      // Posts without a named writer are credited to the academy itself, not to a person who does not exist.
      authorIsTeam: post.author === DEFAULT_AUTHOR,
      section: post.category,
      keywords: post.tags,
      sources: sourcesOf(post.content),
    }),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path },
    ]),
    // The questions written in the post's question blocks, word for word.
    ...(faqItems.length > 0 ? [buildFaqJsonLd(faqItems, path)] : []),
  ]

  // "On this page": automatic from 3 headings up, or always / never when the editor says so.
  const hasToc = post.tableOfContents === 'hide' ? false : post.headings.length >= (post.tableOfContents === 'show' ? 1 : 3)

  // The article is English; the words around it follow the visitor's language.
  const say = khmerText('blog')
  const [opening, rest] = splitForInvitation(post.content)

  return (
    <div className="bg-white dark:bg-black text-zinc-900 dark:text-white">
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
      ))}

      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <Link href="/" className="inline-flex min-h-[32px] coarse:min-h-[44px] coarse:min-w-[44px] items-center transition-colors hover:text-zinc-900 dark:hover:text-white">
              {say('Home')}
            </Link>
            <ChevronRight className="w-3 h-3" aria-hidden="true" />
            <Link href="/blog" className="inline-flex min-h-[32px] coarse:min-h-[44px] min-w-[32px] coarse:min-w-[44px] items-center justify-center transition-colors hover:text-zinc-900 dark:hover:text-white">
              {say('Blog')}
            </Link>
            <ChevronRight className="w-3 h-3" aria-hidden="true" />
            <Link
              href={`/blog/category/${post.categorySlug}`}
              className="inline-flex min-h-[32px] coarse:min-h-[44px] coarse:min-w-[44px] items-center transition-colors hover:text-zinc-900 dark:hover:text-white"
            >
              {khmerWords('blog')(post.category)}
            </Link>
          </nav>

          {/* Header */}
          <header className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[1.02] text-zinc-900 dark:text-white break-words">
              {post.title}
            </h1>
            <p className="mt-5 text-lg sm:text-xl font-light leading-relaxed text-zinc-600 dark:text-zinc-400">{post.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
                <UserRound className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                {post.author}
              </span>
              <time dateTime={post.date}>
                <KhmerOrEnglish en={formatPostDate(post.date)} km={formatDay(post.date, 'km')} />
              </time>
              {post.updated && post.updated !== post.date && (
                <span>
                  {say('Updated')} <KhmerOrEnglish en={formatPostDate(post.updated)} km={formatDay(post.updated, 'km')} />
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <KhmerOrEnglish en={`${post.readingMinutes} min read`} km={`អាន ${khmerDigits(post.readingMinutes)} នាទី`} />
              </span>
            </div>
            <CheckedByCoach date={post.checkedByCoach} />
            {khmer && (
              <LanguageVersionLink
                href={khmerArticlePath(post.slug)}
                lang="km"
                label={khmer.status === 'live' ? READ_IN_KHMER : `${READ_IN_KHMER} (draft)`}
                className="mt-3"
              />
            )}
          </header>

          {/* Cover */}
          {post.cover && (
            <figure className="mt-8 sm:mt-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-900">
                <OptimizedImage
                  src={post.cover.src}
                  alt={post.cover.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="object-cover"
                />
              </div>
              {post.cover.caption && <figcaption className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">{post.cover.caption}</figcaption>}
              <PhotoCredit credit={ALL_PHOTOS[post.cover.src]?.credit} className="mt-3 text-zinc-500 dark:text-zinc-400" />
            </figure>
          )}

          {/* Body + sticky contents */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:gap-14 lg:grid-cols-[minmax(0,1fr)_240px]">
            {hasToc && (
              <>
                {/* Phones/tablets: collapsed disclosure above the article */}
                <div className="lg:hidden">
                  <TableOfContents headings={post.headings} collapsible />
                </div>
                {/* Desktop: sticky sidebar */}
                <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block">
                  <div className="sticky top-28">
                    <TableOfContents headings={post.headings} />
                  </div>
                </aside>
              </>
            )}

            <div className={hasToc ? 'lg:col-start-1 lg:row-start-1 min-w-0' : 'lg:col-span-2 max-w-3xl min-w-0'}>
              <PostBody>{opening}</PostBody>
              {rest && (
                <>
                  <ArticleInvitation text={say('Near Phnom Penh? The first class is free, from age 4.')} label={say('Book a free class')} />
                  <PostBody>{rest}</PostBody>
                </>
              )}

              {post.tags.length > 0 && (
                <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      #{tag}
                    </li>
                  ))}
                </ul>
              )}

              {/* The questions to read next, then the pages this kind of post leads on to. Both only link: nothing is repeated. */}
              {question && <QuestionLinks links={relatedLinks(question.id)} className="mt-10" />}
              {pillar && <PillarLinks pillar={pillar} />}

              <div className="mt-8 flex flex-col gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <ShareButtons url={absoluteUrl} title={post.title} />
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {say('All articles')}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="container mx-auto mt-16 sm:mt-24 px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h2 id="related-heading" className="mb-6 text-2xl sm:text-3xl font-black uppercase tracking-tight">
              {say('Keep')} <span className="text-brand-red">{say('reading')}</span>
            </h2>
            <ul className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <PostCard post={item} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="container mx-auto mt-16 sm:mt-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
          <CtaBanner
            eyebrow={say('Train with us')}
            title={say('Ready to step on the mat?')}
            description={say('Your first class is free, at either of our Phnom Penh dojangs.')}
            href="/free-class"
            label={say('Book a free class')}
          />
        </div>
      </article>
    </div>
  )
}
