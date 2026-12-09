/**
 * The quotes shown at the bottom of the home page.
 *
 * Empty on purpose, so the whole section is left out. The earlier quotes were samples (made-up names, stock photos) and
 * were taken off the site on 2026-12-09; they are in the git history (before the "hide placeholders" change).
 *
 * Add a quote only when the person wrote it and agreed in writing to have it published (a parent or guardian for a
 * child), and give a real photo of them, or none at all. A stock photo is never used beside a name.
 */
export interface Testimonial {
  name: string
  role: string
  rank: string
  quote: string
  avatar: string
  rating: number
}

export const testimonials: Testimonial[] = []
