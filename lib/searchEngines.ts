/**
 * Telling search engines about new and changed pages (IndexNow, https://www.indexnow.org). Bing, whose index Copilot
 * answers from, takes part, and each engine passes the addresses on to the others. Google does not: it reads the sitemap.
 *
 * Runs with the weekly check (app/api/weekly-check): the pages whose date in the sitemap is from the last eight days.
 * Only addresses that are public in the sitemap anyway are sent, nothing about visitors.
 */

/**
 * Proves the message comes from this website: the same text is in public/<key>.txt. Public by design, not a secret.
 */
export const INDEXNOW_KEY = '7d3e91b64c0f4a28b5d6e2f81a9c4703'

const ENDPOINT = 'https://api.indexnow.org/indexnow'
const TIMEOUT_MS = 8_000

/** The addresses in a sitemap that changed on `since` or later. Pages without a date are left out: we do not know. */
export function changedPages(sitemap: string, since: string): string[] {
  return [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, entry]) => {
    const address = /<loc>([^<]+)<\/loc>/.exec(entry)?.[1]
    const changed = /<lastmod>([^<]+)<\/lastmod>/.exec(entry)?.[1]
    return address && changed && changed.slice(0, 10) >= since ? [address.replaceAll('&amp;', '&')] : []
  })
}

/** How many pages the search engines were told about: 0 when nothing is new, null when it did not work. */
export async function tellSearchEngines(siteUrl: string, now = new Date()): Promise<number | null> {
  try {
    const answer = await fetch(`${siteUrl}/sitemap.xml`, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) })
    if (!answer.ok) return null
    const since = new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
    const urlList = changedPages(await answer.text(), since)
    if (urlList.length === 0) return 0
    const told = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(siteUrl).host, key: INDEXNOW_KEY, urlList }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    return told.ok ? urlList.length : null
  } catch {
    return null
  }
}
