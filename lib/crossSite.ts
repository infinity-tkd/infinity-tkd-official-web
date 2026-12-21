/**
 * True when a page of ANOTHER website sent this form (a forged request), so it must be refused.
 *
 * Only our own address counts as ours: the page and the form always share it, on the live site, on a Vercel preview
 * and on a computer. A list of "trusted" domains would let whoever owns one of them send forms here.
 */
export function isCrossSite(headers: Headers): boolean {
  if (headers.get('sec-fetch-site') === 'cross-site') return true
  const source = headers.get('origin') ?? headers.get('referer')
  if (!source) return false
  try {
    return new URL(source).host !== headers.get('host')
  } catch {
    return true // "null" (a sandboxed page) or not an address at all
  }
}
