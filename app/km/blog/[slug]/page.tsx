/**
 * A blog article in Khmer, at an address of its own so a Khmer search can find it. The words come from
 * content/blog-km/<slug>.md; everything that is not words (date, author, cover picture) comes from the English post of
 * the same name. A page exists only for a version that is published, or, while
 * previewing, for a draft that says it is one (lib/khmerPostParse.ts).
 *
 * The article is Khmer in the HTML itself; the menus around it switch to Khmer in the browser (context/LanguageContext.tsx).
 */
import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { notFound } from 'next/navigation'
import { ArrowLeft, ChevronRight, Clock, UserRound } from 'lucide-react'
import { LanguageVersionLink } from '@/components/blog/LanguageVersionLink'
import { ArticleInvitation } from '@/components/blog/ArticleInvitation'
import { PostBody } from '@/components/blog/PostBody'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { formatDay, khmerDigits } from '@/components/seo/localized'
import { QuestionLinks } from '@/components/seo/QuestionLinks'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { ALL_PHOTOS } from '@/data/articlePhotos'
import { splitForInvitation } from '@/lib/blogInvitation'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { siteSettings } from '@/config/siteSettings'
import { KHMER_ARTICLE_TEXT as TEXT } from '@/data/khmerArticle'
import { SEARCH_QUESTIONS } from '@/data/searchQuestions'
import { relatedLinks } from '@/lib/answers'
import { shareImageUrl } from '@/lib/blog'
import { faqItemsOf } from '@/lib/blogFaq'
import { DEFAULT_AUTHOR } from '@/lib/blogParse'
import { articleLanguages, englishArticlePath, khmerArticlePath } from '@/lib/khmerAddress'
import { withKhmerLinks } from '@/lib/khmerPostParse'
import { getKhmerPost, getKhmerPosts, getPublishedKhmerPosts } from '@/lib/khmerPosts'
import { SHARE_IMAGE, SITE_NAME, fitTitle, titleForms, withBrand } from '@/lib/seo'
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, jsonLdString } from '@/lib/structuredData'

// A Khmer version that does not exist, or may not be shown yet, is a 404.
export const dynamicParams = false

interface KhmerBlogPostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getKhmerPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: KhmerBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getKhmerPost(slug)
  if (!post) return { title: 'Article not found' }

  const path = khmerArticlePath(post.slug)
  const title = post.seoTitle ?? post.title
  const description = post.seoDescription ?? post.description
  const sharedImage = shareImageUrl(post.english)
  const image = sharedImage ? { url: sharedImage, alt: post.coverAlt ?? post.title } : SHARE_IMAGE
  // Search engines hear about it, and that it is the Khmer of the English article, only once it is published.
  const listed = post.status === 'live' && !post.english.unlisted

  return {
    title: { absolute: fitTitle(titleForms(title)) },
    description,
    authors: [{ name: post.english.author }],
    alternates: { canonical: path, ...(listed ? { languages: articleLanguages(post.slug) } : {}) },
    ...(listed ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: withBrand(title),
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'km_KH',
      alternateLocale: 'en_US',
      type: 'article',
      publishedTime: post.english.date,
      modifiedTime: post.updated ?? post.english.updated ?? post.english.date,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

const crumbClass = 'inline-flex min-h-[32px] coarse:min-h-[44px] min-w-[32px] coarse:min-w-[44px] items-center justify-center transition-colors hover:text-zinc-900 dark:hover:text-white'

export default async function KhmerBlogPostPage({ params }: KhmerBlogPostPageProps) {
  const { slug } = await params
  const post = getKhmerPost(slug)
  if (!post) notFound()

  const { english } = post
  const path = khmerArticlePath(post.slug)
  const englishPath = englishArticlePath(post.slug)
  const updated = post.updated ?? english.updated
  const author = english.author === DEFAULT_AUTHOR ? TEXT.academy : english.author
  const content = withKhmerLinks(post.content, new Set(getPublishedKhmerPosts().map((item) => item.slug)))

  // The search question the English article answers; this is the same answer in Khmer. Only questions whose answer can
  // be read in Khmer are offered next.
  const question = SEARCH_QUESTIONS.find((entry) => entry.delivery === 'article' && entry.home === englishPath)
  const related = question ? relatedLinks(question.id).filter((link) => link.question.km) : []
  const faqItems = faqItemsOf(post.content)

  const jsonLd = [
    buildArticleJsonLd({
      title: post.title,
      description: post.seoDescription ?? post.description,
      path,
      image: shareImageUrl(english),
      publishedAt: english.date,
      updatedAt: updated,
      author: english.author,
      authorIsTeam: english.author === DEFAULT_AUTHOR,
      lang: 'km',
      translationOf: englishPath,
    }),
    buildBreadcrumbJsonLd([
      { name: TEXT.home, path: '/' },
      { name: TEXT.blog, path: '/blog' },
      { name: post.title, path },
    ]),
    // The questions written in the article's question blocks, word for word, in Khmer.
    ...(faqItems.length > 0 ? [buildFaqJsonLd(faqItems, path, 'km')] : []),
  ]

  const hasToc = english.tableOfContents === 'hide' ? false : post.headings.length >= (english.tableOfContents === 'show' ? 1 : 3)
  const caption = post.coverCaption ?? english.cover?.caption
  const [opening, rest] = splitForInvitation(content)

  return (
    // The article is Khmer whatever language the menus are set to.
    <div lang="km" className="bg-white dark:bg-black text-zinc-900 dark:text-white">
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
      ))}

      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          {post.status === 'preview' && (
            <p lang="en" className="mb-6 rounded-2xl border border-brand-red/30 bg-brand-red/5 px-5 py-4 text-sm font-semibold">
              Draft: this Khmer article is not published yet. It is not on the live website.
            </p>
          )}

          {/* Breadcrumbs */}
          <nav aria-label={TEXT.breadcrumb} className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <Link href="/" className={crumbClass}>
              {TEXT.home}
            </Link>
            <ChevronRight className="w-3 h-3" aria-hidden="true" />
            <Link href="/blog" className={crumbClass}>
              {TEXT.blog}
            </Link>
          </nav>

          {/* Header. No tight line spacing or capitals: Khmer letters stack above and below the line. */}
          <header className="max-w-3xl">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black leading-snug text-zinc-900 dark:text-white break-words">{post.title}</h1>
            <p className="mt-5 text-lg sm:text-xl font-light leading-relaxed text-zinc-600 dark:text-zinc-400">{post.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
                <UserRound className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                {author}
              </span>
              <time dateTime={english.date}>{formatDay(english.date, 'km')}</time>
              {updated && updated !== english.date && (
                <span>
                  {TEXT.updated} {formatDay(updated, 'km')}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" aria-hidden="true" />
                {/* The English article's reading time: it is the same article, and counting Khmer letters overstates it. */}
                {TEXT.readingTime.before} {khmerDigits(english.readingMinutes)} {TEXT.readingTime.after}
              </span>
            </div>
            <LanguageVersionLink href={englishPath} lang="en" label="Read this article in English" className="mt-3" />
          </header>

          {/* Cover: the English post's picture */}
          {english.cover && (
            <figure className="mt-8 sm:mt-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-900">
                <OptimizedImage
                  src={english.cover.src}
                  alt={post.coverAlt ?? ALL_PHOTOS[english.cover.src]?.alt.km ?? post.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="object-cover"
                />
              </div>
              {caption && (
                <figcaption lang={post.coverCaption ? undefined : 'en'} className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
                  {caption}
                </figcaption>
              )}
              <PhotoCredit credit={ALL_PHOTOS[english.cover.src]?.credit} className="mt-3 text-zinc-500 dark:text-zinc-400" />
            </figure>
          )}

          {/* Body + sticky contents */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:gap-14 lg:grid-cols-[minmax(0,1fr)_240px]">
            {hasToc && (
              <>
                <div className="lg:hidden">
                  <TableOfContents headings={post.headings} labels={TEXT.contents} collapsible />
                </div>
                <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block">
                  <div className="sticky top-28">
                    <TableOfContents headings={post.headings} labels={TEXT.contents} />
                  </div>
                </aside>
              </>
            )}

            <div className={hasToc ? 'lg:col-start-1 lg:row-start-1 min-w-0' : 'lg:col-span-2 max-w-3xl min-w-0'}>
              <PostBody lang="km">{opening}</PostBody>
              {rest && (
                <>
                  <ArticleInvitation text={TEXT.invitation.short} label={TEXT.invitation.button} />
                  <PostBody lang="km">{rest}</PostBody>
                </>
              )}

              <QuestionLinks links={related} lang="km" className="mt-10" />

              <div className="mt-8 flex flex-col gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <ShareButtons url={`${siteSettings.brand.canonicalDomain}${path}`} title={post.title} labels={TEXT.share} />
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {TEXT.allArticles}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto mt-16 sm:mt-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
          <CtaBanner
            eyebrow={TEXT.invitation.eyebrow}
            title={TEXT.invitation.title}
            description={TEXT.invitation.description}
            href="/free-class"
            label={TEXT.invitation.button}
          />
        </div>
      </article>
    </div>
  )
}
