import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Newspaper } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { PostCard } from '@/components/blog/PostCard'
import { CategoryNav } from '@/components/blog/CategoryNav'
import { BLOG_KM } from '@/data/khmer/blog'
import { khmerText, khmerWords } from '@/lib/khmerText'
import { getAllPostMetas, getCategories, getPostsByCategory } from '@/lib/blog'
import { isThinCategory } from '@/lib/indexing'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata, snippet } from '@/lib/seo'
import { buildCollectionJsonLd } from '@/lib/structuredData'
import { newestThenPlan } from '@/lib/blogOrder'
import { pillarByCategory } from '@/data/searchQuestions'

// Unknown categories 404 instead of rendering an empty archive.
export const dynamicParams = false

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export function generateStaticParams() {
  return getCategories().map((category) => ({ category: category.slug }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params
  const category = getCategories().find((c) => c.slug === slug)
  if (!category) return { title: 'Category not found' }

  // The five content pillars (data/searchQuestions.ts) are the blog's categories, so each has its own plain description.
  const pillar = pillarByCategory(category.name)
  // "Taekwondo Education Articles", not "Taekwondo Taekwondo Education Articles".
  const label = category.name.toLowerCase().includes('taekwondo') ? category.name : `Taekwondo ${category.name}`

  return pageMetadata({
    title: `${label} Articles`,
    description: pillar
      ? snippet(`${pillar.description} Articles from Infinity Taekwondo in Phnom Penh.`)
      : `Infinity Taekwondo articles about ${category.name.toLowerCase()}: practical Taekwondo guides from our academy in Phnom Penh.`,
    path: `/blog/category/${slug}`,
    keywords: [label.toLowerCase(), 'Taekwondo blog', 'Taekwondo guides'],
    noindex: isThinCategory(getPostsByCategory(slug).length),
  })
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params
  const categories = getCategories()
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const posts = newestThenPlan(getPostsByCategory(slug))
  const pillar = pillarByCategory(category.name)

  return (
    <div className="bg-white dark:bg-black text-zinc-900 dark:text-white">
      <JsonLd
        data={[
          pageTrail('/blog', { name: category.name, path: `/blog/category/${slug}` }),
          buildCollectionJsonLd({
            name: category.name,
            description: pillar?.description ?? `Infinity Taekwondo articles about ${category.name.toLowerCase()}.`,
            path: `/blog/category/${slug}`,
            items: posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })),
          }),
        ]}
      />
      <PageHero
        eyebrow={khmerText(BLOG_KM)('Blog')}
        eyebrowIcon={Newspaper}
        title={khmerWords(BLOG_KM)(category.name)}
        description={pillar ? khmerWords(BLOG_KM)(pillar.description) : `${posts.length} ${posts.length === 1 ? 'article' : 'articles'} in this category.`}
      />

      <section className="pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-8 sm:mb-10">
            <CategoryNav categories={categories} activeSlug={slug} totalCount={getAllPostMetas().length} />
          </div>

          <ul className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <li key={post.slug}>
                <PostCard post={post} priority={index === 0} headingLevel={2} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
