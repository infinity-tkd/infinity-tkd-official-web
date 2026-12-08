/**
 * The page of each dojang (app/locations/[branch]), keyed by the branch's id in data/locations.ts. The addresses are
 * the search terms parents use ("sen sok", "olympic stadium"), so keep them once published: changing one needs a
 * redirect. The structured data, the sitemap and the links between pages all read this list.
 */
export const BRANCH_PAGES = {
  'kouk-khleang-branch': '/locations/kouk-khleang-sen-sok',
  'olympic-branch': '/locations/olympic-stadium',
} as const

export type BranchPageId = keyof typeof BRANCH_PAGES

/** The branch's own page, or the list of branches when a new branch has none yet. */
export function branchPagePath(branchId: string): string {
  return (BRANCH_PAGES as Record<string, string>)[branchId] ?? '/locations'
}
