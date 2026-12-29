import { getAllPostMetas } from '@/lib/blog'
import type { SearchableArticle } from '@/lib/blogSearch'

// Written once, when the site is built. The search box on /blog asks for it when somebody uses the box.
export const dynamic = 'force-static'

export function GET() {
  const articles: SearchableArticle[] = getAllPostMetas().map(({ slug, title, category, description, tags }) => ({
    slug,
    title,
    subject: category,
    about: [description, ...tags].join(' '),
  }))
  return Response.json(articles, { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=3600' } })
}
