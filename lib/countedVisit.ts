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
