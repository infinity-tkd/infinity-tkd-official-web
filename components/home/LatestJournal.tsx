import Link from '@/components/ui/SiteLink'
import { ArrowRight, Newspaper } from 'lucide-react'
import { PostCard } from '@/components/blog/PostCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { BLOG_KM } from '@/data/khmer/blog'
import { getAllPostMetas } from '@/lib/blog'
import { newestThenPlan } from '@/lib/blogOrder'
import { khmerText } from '@/lib/khmerText'

const TEASER_COUNT = 3
const say = khmerText(BLOG_KM)

/** Homepage teaser for the blog. Server component: reads Markdown at build time, ships no JS. */
export function LatestJournal() {
  // The featured article first, as on the blog page, then the newest.
  const all = newestThenPlan(getAllPostMetas())
  const posts = [...all.filter((post) => post.featured), ...all.filter((post) => !post.featured)].slice(0, TEASER_COUNT)
  if (posts.length === 0) return null

  return (
    <section className="py-16 sm:py-20 lg:py-24 border-t border-zinc-200 bg-white transition-colors duration-500 dark:border-zinc-900 dark:bg-black">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <SectionHeader
            align="left"
            eyebrow={say('Blog')}
            eyebrowIcon={Newspaper}
            title={say('Latest from the')}
            accent={say('dojang')}
          />

          <Link
            href="/blog"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-widest text-brand-red hover:underline touch-press"
          >
            {say('All articles')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
