import { splitBlocks } from '@/lib/blogBlocks'

/** The invitation stands before this "## " heading: far enough in to be of use first, long before the end. */
const BEFORE_HEADING = 3

/**
 * Cuts an article in two where its invitation to the free class goes. The second part is empty when there is no good
 * place: a short article, a text that already links to the free class by then, or a cut that would fall inside a block.
 */
export function splitForInvitation(markdown: string): [string, string] {
  const lines = markdown.split('\n')
  let inFence = false
  const headings: number[] = []
  lines.forEach((line, index) => {
    if (/^ {0,3}(```|~~~)/.test(line)) inFence = !inFence
    else if (!inFence && line.startsWith('## ')) headings.push(index)
  })
  const at = headings[BEFORE_HEADING - 1]
  // The last heading is the list of sources.
  if (at === undefined || headings.length <= BEFORE_HEADING) return [markdown, '']
  const before = `${lines.slice(0, at).join('\n')}\n`
  if (before.includes('](/free-class')) return [markdown, '']
  // Notes and named links are looked up in the whole text, so such an article stays in one piece.
  if (/^\[[^\]]+\]: /m.test(markdown)) return [markdown, '']
  if (splitBlocks(before).problems.length > splitBlocks(markdown).problems.length) return [markdown, '']
  return [before, lines.slice(at).join('\n')]
}
