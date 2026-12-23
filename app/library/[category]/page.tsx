import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { libraryCategoriesMeta, libraryItems } from '@/data/library'
import { CategoryViewClient } from '@/components/library/CategoryViewClient'
import { pageMetadata, snippet, titleForms, withBrand } from '@/lib/seo'
import { answersHomedOn } from '@/lib/answers'
import { buildBreadcrumbJsonLd, buildCollectionJsonLd, buildFaqJsonLd, jsonLdString } from '@/lib/structuredData'

interface CategoryPageProps {
  params: Promise<{
    category: string
  }>
}

export function generateStaticParams() {
  return libraryCategoriesMeta.map((c) => ({
    category: c.id,
  }))
}

/** Sections whose searchers use other words than the section's own name. */
const SEARCH_TITLES: Record<string, string> = {
  poomsae: 'Taegeuk Poomsae 1–8 & Black Belt Forms',
}

/** "Taekwondo Fundamental Kicking: Complete Guide" and a snippet that names the brand and the sport. */
function categorySeo(categoryId: string) {
  const categoryMeta = libraryCategoriesMeta.find((c) => c.id === categoryId)
  if (!categoryMeta) return null
  const items = libraryItems.filter((i) => i.category === categoryId)
  const searchTitle = SEARCH_TITLES[categoryId]
  const title = searchTitle ?? `Taekwondo ${categoryMeta.title}: Complete Guide`
  // Long discipline names keep the brand and drop ": Complete Guide" rather than the other way round.
  const titleCandidates = searchTitle
    ? titleForms(searchTitle)
    : [withBrand(title), withBrand(`Taekwondo ${categoryMeta.title}`), ...titleForms(title).slice(1)]
  // Brand and sport first: the snippet is trimmed at about 158 characters.
  const description = snippet(`Infinity Taekwondo guide to ${categoryMeta.title} in Taekwondo: ${categoryMeta.description}`)
  return { categoryMeta, items, title, titleCandidates, description }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params
  const seo = categorySeo(category)
  if (!seo) return { title: 'Discipline Not Found' }

  return pageMetadata({
    title: seo.title,
    titleCandidates: seo.titleCandidates,
    description: seo.description,
    path: `/library/${category}`,
    keywords: [
      `Taekwondo ${seo.categoryMeta.title}`,
      seo.categoryMeta.koreanTitle,
      seo.categoryMeta.subtitle,
      ...seo.items.slice(0, 12).map((item) => item.name),
    ],
  })
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params
  const seo = categorySeo(category)

  if (!seo) {
    notFound()
  }

  const path = `/library/${category}`
  // The question this section is the one home of (the Taegeuk poomsae, on /library/poomsae), answered under the title.
  const [answer] = answersHomedOn(path)
  const jsonLd = [
    buildCollectionJsonLd({
      name: seo.title,
      description: seo.description,
      path,
      items: seo.items.map((item) => ({ name: item.name, path: `${path}/${item.slug}` })),
    }),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Taekwondo Library', path: '/library' },
      { name: seo.categoryMeta.title, path },
    ]),
    // Only the question and answer the page shows in its answer box, word for word.
    ...(answer ? [buildFaqJsonLd([{ question: answer.question.en, answer: answer.answer.en }], path)] : []),
  ]

  return (
    <>
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
      ))}
      <CategoryViewClient category={category} items={seo.items} answer={answer} />
    </>
  )
}
