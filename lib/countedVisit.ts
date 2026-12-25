/** What Vercel's counter is about to send for one page. */
export interface CountedVisit {
  url: string
  [key: string]: unknown
}

/**
 * What the visit counter may send. Only the page's own address goes out: everything after "?" is left off, because a
 * link from an advertisement carries a number that belongs to one person's click (fbclid). The academy's content editor
 * is not a visit, so it is not counted.
 */
export function countedVisit(visit: CountedVisit): CountedVisit | null {
  let url: URL
  try {
    url = new URL(visit.url)
  } catch {
    return null
  }
  if (/^\/(keystatic|api)(\/|$)/.test(url.pathname)) return null
  return { ...visit, url: `${url.origin}${url.pathname}` }
}

/**
 * Where Vercel serves the counter for this website. While it builds the site, Vercel can hand over addresses of the
 * project's own, as JSON; without them the counter is at its usual place. Its own package (@vercel/analytics) does the
 * same. Only addresses on this website are used.
 */
export function counterAddress(config: string | undefined): { src: string; endpoints: Record<string, string> } {
  const endpoints: Record<string, string> = {}
  let src = '/_vercel/insights/script.js'
  try {
    const given: Record<string, unknown> = JSON.parse(config || '{}')?.analytics ?? {}
    const own = (name: string) => {
      const value = given[name]
      if (typeof value !== 'string' || !/^\/?[\w-][\w./-]*$/.test(value)) return undefined
      return value.startsWith('/') ? value : `/${value}`
    }
    src = own('scriptSrc') ?? src
    for (const name of ['viewEndpoint', 'eventEndpoint', 'sessionEndpoint', 'endpoint']) {
      const address = own(name)
      if (address) endpoints[name] = address
    }
  } catch {
    // Not JSON: the usual place.
  }
  return { src, endpoints }
}
