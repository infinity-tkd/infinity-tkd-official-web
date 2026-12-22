import { KhmerText } from '@/components/ui/KhmerText'
import type { Phrase, PhraseBook } from '@/lib/useKhmer'

/**
 * useKhmer (lib/useKhmer.ts) for a component that runs on the server: `const say = khmerText(BLOG_KM)`, then
 * `{say('Read article')}`. It returns an element, not a string, so it cannot fill an attribute such as aria-label.
 */
export function khmerText<Book extends PhraseBook>(book: Book) {
  return function say(english: Phrase<Book>) {
    return <KhmerText en={english} km={book[english]} />
  }
}

/** The same for words from a content file (a blog subject): a word the book does not know is shown as written. */
export function khmerWords(book: PhraseBook) {
  return function word(english: string) {
    return <KhmerText en={english} km={book[english] ?? english} />
  }
}
