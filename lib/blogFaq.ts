/**
 * The questions and answers a blog post shows in its `{% faq question="..." %}` blocks, as the plain text a search engine
 * compares with the page (FAQPage markup must match what the visitor can read). Pure: no file or network access.
 */
import { collectBlocks } from '@/lib/blogBlocks'

export interface PostFaqItem {
  question: string
  answer: string
}

/** Markdown as the text a reader sees: links become their words, emphasis and list marks go, spaces are tidied. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1') // pictures keep their description
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links keep their words
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/^\s{0,3}(?:#{1,6}|[-*+]|\d+[.)])\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Every question block of a post that has both a question and an answer, in the order they appear. */
export function faqItemsOf(markdown: string): PostFaqItem[] {
  return collectBlocks(markdown)
    .blocks.filter((block) => block.name === 'faq')
    .map((block) => ({ question: plainText(block.attributes.question ?? ''), answer: plainText(block.inner) }))
    .filter((item) => item.question !== '' && item.answer !== '')
}
