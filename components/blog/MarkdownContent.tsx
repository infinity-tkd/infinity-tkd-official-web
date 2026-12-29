import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import ReactMarkdown, { defaultUrlTransform, type Components, type ExtraProps } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { headingId } from '@/lib/blogParse'
import { isInternalHref as isInternal, isSafeHref } from '@/lib/safeHref'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { SafeImage } from '@/components/SafeImage'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { ALL_PHOTOS } from '@/data/articlePhotos'

/** Flattens React children to plain text so headings can derive their anchor id. */
function textOf(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

type PictureProps = { src?: string | Blob; alt?: string; title?: string }

// SafeImage understands share links (Google Drive, Dropbox, Imgur...), so a link pasted into a post shows the picture.
// (An address the reader refused, such as javascript:..., arrives as "": no address at all, never an empty src.)
const addressOf = (src: PictureProps['src']) => (typeof src === 'string' && src.trim() ? src : undefined)

const pictureFrame = 'w-full rounded-2xl border border-zinc-200 dark:border-zinc-800'

/**
 * One of our photos has a known size: the page keeps its space free, so the words below do not jump when it arrives, and
 * a phone downloads a small file. A picture from elsewhere is shown by SafeImage, which knows what to do with share links.
 */
function Picture({ src, alt, spaced = false }: PictureProps & { spaced?: boolean }) {
  const address = addressOf(src)
  const photo = address ? ALL_PHOTOS[address] : undefined
  const frame = `${spaced ? 'my-8 ' : ''}${pictureFrame}`
  if (!address || !photo) return <SafeImage src={address} alt={alt ?? ''} className={frame} />
  // An upright photo as wide as the text would fill the whole screen of a tablet or computer.
  const upright = photo.height > photo.width
  return (
    <OptimizedImage
      src={address}
      alt={alt ?? ''}
      width={photo.width}
      height={photo.height}
      sizes={upright ? '(min-width: 640px) 512px, 100vw' : '(min-width: 1024px) 700px, 100vw'}
      className={`h-auto ${frame} ${upright ? 'mx-auto sm:max-w-lg' : ''}`}
    />
  )
}

const contentImage = ({ src, alt }: PictureProps) => <Picture src={src} alt={alt} spaced />

/** The picture when a paragraph holds nothing else: that is how a picture on a line of its own arrives. */
function onlyPicture(children: React.ReactNode): React.ReactElement<PictureProps> | null {
  const items = React.Children.toArray(children).filter((child) => !(typeof child === 'string' && child.trim() === ''))
  const [only] = items
  return items.length === 1 && React.isValidElement<PictureProps>(only) && only.type === contentImage ? only : null
}

type HtmlChild = NonNullable<ExtraProps['node']>['children'][number]

const htmlText = (node: HtmlChild): string =>
  node.type === 'text' ? node.value : node.type === 'element' ? node.children.map(htmlText).join('') : ''

/**
 * Names every table for screen readers after the heading above it, in the article's language ("Table: Stances"). An
 * article can have several, and a list of regions that are all called "Table" helps nobody.
 */
function nameTables(word: string) {
  return (tree: { children: (HtmlChild | { type: 'doctype' })[] }) => {
    const used = new Map<string, number>()
    let heading = ''
    for (const node of tree.children) {
      if (node.type !== 'element') continue
      if (/^h[2-6]$/.test(node.tagName)) heading = htmlText(node).trim()
      if (node.tagName !== 'table') continue
      const name = heading ? `${word}: ${heading}` : word
      const count = (used.get(name) ?? 0) + 1
      used.set(name, count)
      node.properties.ariaLabel = count > 1 ? `${name} (${count})` : name
    }
  }
}

/** Two or three columns fit a phone; a table with more scrolls sideways inside its box. */
function Table({ children, 'aria-label': name }: { children?: React.ReactNode; 'aria-label'?: string }) {
  return (
    // Focusable so keyboard users can scroll it sideways on phones.
    <div
      role="region"
      aria-label={name}
      tabIndex={0}
      className="my-8 overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
    >
      <table className="w-full border-collapse text-left text-sm sm:text-base [&:has(th:nth-child(4))]:min-w-[480px]">{children}</table>
    </div>
  )
}

// Links in a post are text that people write and paste: only the ones lib/safeHref.ts allows become links.
// The text is not raw HTML either: react-markdown has no HTML support here, so <script> and onclick="..." in a post are shown as plain text.
const components: Components = {
  h2: ({ children }) => (
    <h2
      id={headingId(textOf(children))}
      className="scroll-mt-10 mt-12 mb-5 flex items-center gap-3 text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white"
    >
      <span aria-hidden="true" className="block w-1.5 h-6 sm:h-7 rounded-full bg-brand-red shrink-0" />
      {/* One box for the words: a heading with a word in italics would otherwise fall apart into columns. */}
      <span className="min-w-0 break-words">{children}</span>
    </h2>
  ),
  h3: ({ children }) => (
    <h3
      id={headingId(textOf(children))}
      className="scroll-mt-10 mt-8 mb-3 text-lg sm:text-xl font-bold text-zinc-900 dark:text-white"
    >
      {children}
    </h3>
  ),
  p: ({ children }) => {
    // A picture on its own line becomes a figure when it has a caption (the editor's "Caption" box, or ![alt](address "caption"))
    // or, being somebody else's photo, has to name its photographer.
    const picture = onlyPicture(children)?.props
    const credit = picture && ALL_PHOTOS[addressOf(picture.src) ?? '']?.credit
    if (picture && (picture.title || credit)) {
      return (
        <figure className="my-8">
          <Picture src={picture.src} alt={picture.alt} />
          {picture.title && <figcaption className="mt-3 text-center text-sm text-zinc-500 dark:text-zinc-400">{picture.title}</figcaption>}
          {credit && <PhotoCredit credit={credit} className="mt-3 text-center text-zinc-500 dark:text-zinc-400" />}
        </figure>
      )
    }
    return <p className="mb-6 text-base sm:text-lg leading-8 font-light text-zinc-700 dark:text-zinc-300">{children}</p>
  },
  a: ({ href = '', children }) => {
    // The accessible text red (5.7:1 on white, see --color-brand-text): body links are 16-18px, too small for #EF2F38.
    const className =
      'font-medium text-[color:var(--color-brand-text)] underline decoration-brand-red/30 underline-offset-4 hover:decoration-brand-red transition-colors'
    if (!isSafeHref(href)) return <span>{children}</span>
    if (isInternal(href)) {
      return href.startsWith('#') ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      )
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  },
  // Unordered lists get a red dot marker; ordered lists keep native numbering (red, bold).
  ul: ({ children }) => (
    <ul
      className={[
        'mb-6 space-y-2.5 text-base sm:text-lg leading-8 font-light text-zinc-700 dark:text-zinc-300',
        '[&_ul]:mt-2.5 [&_ul]:mb-0',
        '[&>li]:relative [&>li]:pl-6',
        '[&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.8em]',
        '[&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full [&>li]:before:bg-brand-red',
        "[&>li]:before:content-['']",
      ].join(' ')}
    >
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-6 list-decimal space-y-2.5 pl-6 text-base sm:text-lg leading-8 font-light text-zinc-700 dark:text-zinc-300 marker:font-bold marker:text-brand-red [&_ol]:mt-2.5 [&_ol]:mb-0">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-8 rounded-r-2xl border-l-4 border-brand-red bg-brand-red/5 px-5 sm:px-6 py-4 [&_p]:mb-0 [&_p]:italic [&_p]:text-zinc-800 dark:[&_p]:text-zinc-200">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-zinc-200 dark:border-zinc-800" />,
  strong: ({ children }) => <strong className="font-bold text-zinc-900 dark:text-white">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  code: ({ children }) => (
    <code className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-[0.9em] text-zinc-800 dark:text-zinc-200">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 text-sm">
      {children}
    </pre>
  ),
  img: contentImage,
  table: Table,
  thead: ({ children }) => <thead className="bg-zinc-50 dark:bg-zinc-900">{children}</thead>,
  // The empty corner above a column of row names is not a header: screen readers would announce a header without a name.
  th: ({ children }) =>
    textOf(children).trim() ? (
      <th className="px-2 min-[24em]:px-3 sm:px-4 py-3 text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">{children}</th>
    ) : (
      <td />
    ),
  td: ({ children }) => (
    <td className="border-t border-zinc-200 dark:border-zinc-800 px-2 min-[24em]:px-3 sm:px-4 py-3 text-zinc-700 dark:text-zinc-300">
      {children}
    </td>
  ),
}

/**
 * react-markdown's own address filter (it drops javascript:, data:, vbscript: and the like) with tel: added, so
 * "[Call us](tel:+85512345678)" works. lib/safeHref.ts has the final say on every link (see the `a` component).
 */
const urlTransform = (url: string) => (/^tel:/i.test(url) ? url : defaultUrlTransform(url))

export function MarkdownContent({ children, tableName = 'Table' }: { children: string; tableName?: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[[nameTables, tableName]]}
      components={components}
      urlTransform={urlTransform}
    >
      {children}
    </ReactMarkdown>
  )
}
