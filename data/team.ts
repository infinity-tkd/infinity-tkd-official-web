export interface TeamMember {
  id: string
  name: string
  role: string
  division: 'Executive' | 'Taekwondo' | 'Sport Science' | 'Studio'
  bio: string
  image: string
  credentials: string[]
  tags: string[]
  socials: {
    instagram?: string
    linkedin?: string
    facebook?: string
    youtube?: string
  }
  translations?: {
    km?: Partial<Omit<TeamMember, 'id' | 'division' | 'translations'>>
    zh?: Partial<Omit<TeamMember, 'id' | 'division' | 'translations'>>
    ko?: Partial<Omit<TeamMember, 'id' | 'division' | 'translations'>>
  }
}

/**
 * The leadership profiles on /about. Empty on purpose: the earlier profiles were placeholders (stock photos, rank and
 * licence claims nobody had confirmed), so they were taken off the site on 2026-12-09 and the tab is hidden while this
 * list is empty. Add a person only with their own words, a real photo and credentials that can be shown (a certificate,
 * a results sheet). The old entries are in the git history (before the "hide placeholders" change).
 */
export const teamMembers: TeamMember[] = []
