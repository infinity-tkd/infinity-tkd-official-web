'use client'

import * as React from 'react'
import { Search } from 'lucide-react'
import Link from '@/components/ui/SiteLink'
import { searchArticles, type SearchableArticle } from '@/lib/blogSearch'
import { useEarlySearch } from '@/lib/earlyTyping'
import { BLOG_BOOK } from '@/data/khmer/books'
import { useKhmer, useKhmerWords } from '@/lib/useKhmer'

/** Finds an article by its title, subject and tags. The list of articles is fetched when somebody first uses the box. */
export function BlogSearch() {
  const say = useKhmer(BLOG_BOOK)
  const subject = useKhmerWords(BLOG_BOOK)
  const [query, setQuery] = React.useState('')
  const [articles, setArticles] = React.useState<SearchableArticle[] | null>(null)
  const [failed, setFailed] = React.useState(false)
  const box = useEarlySearch(setQuery)
  const asked = React.useRef(false)
  const results = React.useRef<HTMLUListElement>(null)

  const load = React.useCallback(async () => {
    if (asked.current) return
    asked.current = true
    try {
      const response = await fetch('/blog/articles.data')
      if (!response.ok) throw new Error(String(response.status))
      setArticles(await response.json())
      setFailed(false)
    } catch {
      asked.current = false // the next letter tries again
      setFailed(true)
    }
  }, [])

  const wanted = query.trim()
  React.useEffect(() => {
    if (wanted) void load()
  }, [wanted, load])

  const found = React.useMemo(() => (articles && wanted ? searchArticles(articles, wanted) : []), [articles, wanted])

  // Enter, or the Search key of a phone, goes to the first result: the phone's keyboard closes and no longer covers the
  // list. Safari needs it too, because its Tab key skips links. While a Chinese or Korean word is being put together, Enter
  // only finishes that word.
  const toResults = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) results.current?.querySelector('a')?.focus()
  }

  return (
    <search className="block max-w-xl">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
        <input
          ref={box}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => void load()}
          onKeyDown={toResults}
          aria-label={say('Search the articles')}
          placeholder={say('Search the articles')}
          autoComplete="off"
          enterKeyHint="search"
          className="min-h-[48px] w-full rounded-xl border border-zinc-300 bg-white pl-11 pr-4 text-base text-zinc-900 placeholder:text-zinc-500 focus:border-brand-red focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-400"
        />
      </div>
      {found.length > 0 && (
        <ul ref={results} className="mt-3 divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {found.map((article) => (
            <li key={article.slug}>
              <Link href={`/blog/${article.slug}`} className="block px-4 py-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900">
                <span className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">{article.title}</span>
                <span className="mt-0.5 block text-xs text-zinc-600 dark:text-zinc-400">{subject(article.subject)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p role="status" className={wanted && ((articles && found.length === 0) || failed) ? 'mt-3 text-sm text-zinc-600 dark:text-zinc-400' : 'sr-only'}>
        {!wanted
          ? ''
          : failed
            ? say('The search did not load. Check your connection and type again.')
            : !articles
              ? ''
              : found.length === 0
                ? say('No article found. Try one word, such as belt, kick or shy.')
                : `${found.length} ${say('articles found')}`}
      </p>
    </search>
  )
}
