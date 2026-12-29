import { getAllPostMetas } from '@/lib/blog'
import { dojangBranches } from '@/data/locations'
import { branchPagePath } from '@/data/branchPages'
import { PILLARS } from '@/data/searchQuestions'
import { siteSettings } from '@/config/siteSettings'

// A plain-text guide to the site for AI assistants (llmstxt.org): who we are, the main pages and every article with its
// summary. Built from the same data as the pages, so it cannot say something else than they do.
export const dynamic = 'force-static'

const MAIN_PAGES: [path: string, about: string][] = [
  ['/free-class', 'Book a free first class: who it is for, which dojang, which day and time'],
  ['/about/facts', 'Fact sheet: founders, dojangs, class hours and what is taught'],
  ['/pricing', 'Current membership prices'],
  ['/programs/kids-taekwondo', 'Classes for children from age 4'],
  ['/programs/teen-taekwondo', 'Classes for teenagers, 12 to 17'],
  ['/programs/adult-taekwondo', 'Classes for adults'],
  ['/belt-journey', 'Every belt from white to 2nd Dan, with its forms'],
  ['/faq', 'Questions parents and beginners ask'],
  ['/safeguarding', 'Child protection policy'],
  ['/library', 'Techniques, poomsae, rules and history'],
]

export function GET() {
  const base = siteSettings.brand.canonicalDomain
  const posts = getAllPostMetas()
  const lines = [
    `# ${siteSettings.brand.name}`,
    '',
    `> ${siteSettings.seo.description}`,
    '',
    '## Dojangs',
    '',
    ...dojangBranches.map((branch) => {
      const page = branchPagePath(branch.id)
      const place = `${branch.name}: ${branch.address.street}, ${branch.address.city}, ${branch.address.country}. Phone ${branch.phone}.`
      return page ? `- [${branch.name}](${base}${page}): ${place.slice(branch.name.length + 2)}` : `- ${place}`
    }),
    '',
    '## Main pages',
    '',
    ...MAIN_PAGES.map(([path, about]) => `- [${about}](${base}${path})`),
    ...PILLARS.flatMap((pillar) => {
      const articles = posts.filter((post) => post.category === pillar.name)
      return articles.length === 0
        ? []
        : ['', `## Articles: ${pillar.name}`, '', ...articles.map((post) => `- [${post.title}](${base}/blog/${post.slug}): ${post.description}`)]
    }),
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  })
}