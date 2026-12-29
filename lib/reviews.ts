import links from '../data/reviewLinks.json' with { type: 'json' }

/**
 * Where a parent writes a Google review of a dojang: "/review/olympic", which next.config.mjs sends on to Google. It is
 * undefined until the link is in data/reviewLinks.json. To get it: Google Business Profile, "Read reviews", "Get more
 * reviews". Ask everybody the same way and never offer anything for a review: Google removes such reviews.
 */
export function reviewHrefOf(branchId: string): string | undefined {
  const found = Object.entries(links).find(([, link]) => link.branch === branchId && link.google)
  return found && `/review/${found[0]}`
}
