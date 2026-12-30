import { KhmerText } from '@/components/ui/KhmerText'
import type { NamedPhrases } from '@/data/khmer/books'
import type { Phrase } from '@/lib/useKhmer'

/**
 * useKhmer (lib/useKhmer.ts) for a component that runs on the server: `const say = khmerText('blog')`, then
 * `{say('Read article')}`. It returns an element, not a string, so it cannot fill an attribute such as aria-label.
 */
export function khmerText<Name extends keyof NamedPhrases>(book: Name) {
  return function say(english: Phrase<NamedPhrases[Name]>) {
    return <KhmerText en={english} book={book} />
  }
}

/** The same for words from a content file (a blog subject): a word the book does not know is shown as written. */
export function khmerWords(book: keyof NamedPhrases) {
  return function word(english: string) {
    return <KhmerText en={english} book={book} />
  }
}
