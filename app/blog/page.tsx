import type { Metadata } from 'next'
import { ArrowRight, Newspaper } from 'lucide-react'
import Link from '@/components/ui/SiteLink'
import { PageHero } from '@/components/ui/PageHero'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PostCard } from '@/components/blog/PostCard'
import { BlogSearch } from '@/components/blog/BlogSearch'
import { CategoryNav } from '@/components/blog/CategoryNav'
import { getAllPostMetas, getCategories } from '@/lib/blog'
import { newestThenPlan } from '@/lib/blogOrder'
import { BLOG_KM } from '@/data/khmer/blog'
import { PILLARS } from '@/data/searchQuestions'
import { khmerText, khmerWords } from '@/lib/khmerText'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'

const say = khmerText(BLOG_KM)
const subject = khmerWords(BLOG_KM)

/** How many articles of a subject the blog page shows; the subject's own page has them all. */
const SHOWN_PER_SUBJECT = 6
/** On a phone the cards stand in one column, so fewer of them: the page would be thirty cards long. */
const SHOWN_ON_PHONE = 3

const seo = pageMetadata({
  title: 'Taekwondo Blog: Training Tips, Belts & Poomsae',
  description:
    'The Infinity Taekwondo blog: Taekwondo training guides, belt and grading advice, Poomsae and competition insights, and stories from our Phnom Penh dojangs.',
  path: '/blog',
  keywords: ['Taekwondo blog', 'Taekwondo training tips', 'Taekwondo belt test', 'Poomsae tips', 'Taekwondo for beginners'],
})

export const metadata: Metadata = {
  ...seo,
  alternates: { ...seo.alternates, types: { 'application/rss+xml': '/blog/feed.xml' } },
}

export default function BlogIndexPage() {
  const posts = getAllPostMetas()
  const categories = getCategories()

  // Lead story: an explicitly featured post, otherwise the newest.
  const lead = posts.find((post) => post.featured) ?? posts[0]
  const rest = newestThenPlan(posts.filter((post) => post.slug !== lead?.slug))

  // The five subjects in the order of the content plan, then any category the plan does not know.
  const planned = PILLARS.map((pillar) => pillar.name)
  const place = (name: string) => (planned.includes(name) ? planned.indexOf(name) : planned.length)
  const subjects = [...categories]
    .sort((a, b) => place(a.name) - place(b.name))
    .map((category) => ({ category, shown: rest.filter((post) => post.categorySlug === category.slug).slice(0, SHOWN_PER_SUBJECT) }))
    .filter(({ shown }) => shown.length > 0)

  return (
    <div className="bg-white dark:bg-black text-zinc-900 dark:text-white">
      <JsonLd data={[pageTrail('/blog')]} />
      <PageHero
        eyebrow={say('Blog')}
        eyebrowIcon={Newspaper}
        title={say('The Infinity')}
        accent={say('Journal')}
        description={say('Training guides, belt-test advice and stories from our Phnom Penh dojangs.')}
      />

      <section className="pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-10 text-center">
              <p className="text-lg font-bold uppercase">{say('New articles are on the way')}</p>
              <p className="mt-2 text-sm font-light text-zinc-600 dark:text-zinc-400">
                {say('Check back soon for training guides and news from the dojang.')}
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8 space-y-5 sm:mb-10">
                <BlogSearch />
                <CategoryNav categories={categories} totalCount={posts.length} />
              </div>

              {lead && (
                <div className="mb-8 sm:mb-10">
                  <PostCard post={lead} featured priority headingLevel={2} />
                </div>
              )}

              {subjects.map(({ category, shown }) => (
                <section key={category.slug} aria-labelledby={`subject-${category.slug}`} className="mt-14 sm:mt-20">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                    <h2 id={`subject-${category.slug}`} className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                      {subject(category.name)}
                    </h2>
                    <Link
                      href={`/blog/category/${category.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red hover:underline"
                    >
                      {say('All articles')} ({category.count})
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                  {/* Two posts fill a 2-column grid instead of leaving an empty third column. */}
                  <ul className={`grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 ${shown.length === 2 ? '' : 'lg:grid-cols-3'}`}>
                    {shown.map((post, index) => (
                      <li key={post.slug} className={index < SHOWN_ON_PHONE ? undefined : 'hidden sm:block'}>
                        <PostCard post={post} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </>
          )}

          <div className="mt-16 sm:mt-24">
            <CtaBanner
              eyebrow={say('Train with us')}
              title={say('Ready to step on the mat?')}
              description={say('Your first class is free, at either of our Phnom Penh dojangs.')}
              href="/free-class"
              label={say('Book a free class')}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
