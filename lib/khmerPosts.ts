/**
 * The Khmer versions of blog posts: content/blog-km/<slug>.md, each beside its English post content/blog/<slug>.md.
 * What such a file may say, and when it is published, is lib/khmerPostParse.ts.
 *
 * Reads files, so it is for the server and the build only. (No `server-only` marker: lib/answers.ts uses this, and the
 * unit tests run that.)
 */
import fs from 'node:fs'
import path from 'node:path'
import { readPost, slugify } from '@/lib/blogParse'
import { khmerStatus, readKhmerText, type KhmerPost } from '@/lib/khmerPostParse'

export type { KhmerPost } from '@/lib/khmerPostParse'

const KHMER_DIR = path.join(process.cwd(), 'content', 'blog-km')
const ENGLISH_DIR = path.join(process.cwd(), 'content', 'blog')

function load(): KhmerPost[] {
  if (!fs.existsSync(KHMER_DIR)) return []
  const posts: KhmerPost[] = []

  for (const file of fs.readdirSync(KHMER_DIR).sort()) {
    if (!file.endsWith('.md')) continue
    const slug = file.replace(/\.md$/, '')
    const englishFile = path.join(ENGLISH_DIR, file)
    if (slug !== slugify(slug) || !fs.existsSync(englishFile)) {
      console.error(`[blog-km] Skipping "${file}": there is no English post content/blog/${file}.`)
      continue
    }

    try {
      const khmer = readKhmerText(slug, fs.readFileSync(path.join(KHMER_DIR, file), 'utf8'))
      const english = readPost(slug, fs.readFileSync(englishFile, 'utf8'))
      if (!khmer.ok || !english.ok) {
        console.error(`[blog-km] Skipping "${file}": ${!khmer.ok ? khmer.reason : 'its English post cannot be read'}`)
        continue
      }
      const status = khmerStatus(khmer.text.published, english.draft, process.env)
      if (status !== 'hidden') posts.push({ ...khmer.text, status, english: english.post })
    } catch (err) {
      console.error(`[blog-km] Failed to read "${file}":`, err)
    }
  }
  return posts
}

let productionCache: KhmerPost[] | null = null

/** Every Khmer version the website builds a page for: the published ones, and drafts while previewing. */
export function getKhmerPosts(): KhmerPost[] {
  if (process.env.NODE_ENV !== 'production') return load()
  return (productionCache ??= load())
}

export function getKhmerPost(slug: string): KhmerPost | null {
  return getKhmerPosts().find((post) => post.slug === slug) ?? null
}

/** The published ones: the only Khmer versions anything on the website links to. */
export function getPublishedKhmerPosts(): KhmerPost[] {
  return getKhmerPosts().filter((post) => post.status === 'live')
}

/**
 * The Khmer versions search engines are told about (sitemap, hreflang): published, and their article is not one that
 * is hidden from the blog list.
 */
export function getListedKhmerPosts(): KhmerPost[] {
  return getPublishedKhmerPosts().filter((post) => !post.english.unlisted)
}
