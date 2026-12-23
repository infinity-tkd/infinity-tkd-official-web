/**
 * The sources a blog post names in its "## Sources" list, for the article's structured data (schema.org `citation`), so
 * a search engine or an AI assistant can see where the facts come from. Pure: no file or network access.
 */
import { plainText } from '@/lib/blogFaq'

export interface PostSource {
  name: string
  url: string
}

export const SOURCES_HEADING = 'Sources'

const LIST_ITEM = /^\s{0,3}(?:[-*+]|\d{1,3}[.)])\s+(.*)$/
const WEB_LINK = /\[([^\]]{1,500})\]\((https?:\/\/[^)\s]{1,2048})\)/

/** One entry per line of the Sources list that has a web link: its text as a reader sees it, and the first link. */
export function sourcesOf(markdown: string): PostSource[] {
  const lines = markdown.split(/\r?\n/)
  const start = lines.findIndex((line) => line.trim() === `## ${SOURCES_HEADING}`)
  if (start < 0) return []
  const after = lines.slice(start + 1)
  const end = after.findIndex((line) => /^#{1,2}\s/.test(line))
  return (end < 0 ? after : after.slice(0, end)).flatMap((line) => {
    const item = LIST_ITEM.exec(line)?.[1]
    const link = item ? WEB_LINK.exec(item) : null
    return item && link ? [{ name: plainText(item).replace(/\.$/, ''), url: link[2] }] : []
  })
}