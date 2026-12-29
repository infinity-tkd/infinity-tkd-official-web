/** One article as the search box on /blog knows it (app/blog/articles.data). */
export interface SearchableArticle {
  slug: string
  title: string
  subject: string
  /** The description and the tags: searched, not shown. */
  about: string
}

const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

/** "belts" also finds "belt". */
const stem = (word: string) => (word.length > 3 && word.endsWith('s') ? word.slice(0, -1) : word)

/** The articles that hold every word of `query`, those with the words in the title first. An empty query finds nothing. */
export function searchArticles(articles: SearchableArticle[], query: string, limit = 8): SearchableArticle[] {
  const wanted = plain(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(stem)
  if (wanted.length === 0) return []
  return articles
    .map((article) => {
      const title = plain(article.title)
      const all = `${title} ${plain(article.subject)} ${plain(article.about)}`
      return { article, found: wanted.every((word) => all.includes(word)), inTitle: wanted.filter((word) => title.includes(word)).length }
    })
    .filter(({ found }) => found)
    .sort((a, b) => b.inTitle - a.inTitle)
    .slice(0, limit)
    .map(({ article }) => article)
}
