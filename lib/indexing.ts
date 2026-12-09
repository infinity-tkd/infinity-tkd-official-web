/**
 * Pages with too little on them to be worth a search result yet. They stay reachable on the site but ask search
 * engines not to list them, and the sitemap leaves them out. Both undo themselves once there is enough content.
 */

/** A blog category is listed once it holds this many articles. */
export const MIN_POSTS_PER_CATEGORY = 4

export const isThinCategory = (postCount: number) => postCount < MIN_POSTS_PER_CATEGORY

/** The news page is listed once it has an announcement. */
export const isThinNews = (announcementCount: number) => announcementCount === 0

/**
 * The coaches and students page is listed once it shows at least one coach or student (data/coaches.ts, data/students.ts).
 * The same rule decides whether the menu and footer link to it (app/layout.tsx, config/navigation.ts).
 */
export const isThinCommunity = (profileCount: number) => profileCount === 0
