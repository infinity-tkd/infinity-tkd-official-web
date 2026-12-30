/** The shapes of words whose English is written in a component. */
export interface BrainText {
  name: string
  region: string
  desc: string
  practice: string
}

export interface MilestoneText {
  title: string
  subtitle: string
  desc: string
  highlights: string[]
}

export interface ErrorText {
  badge: string
  title: string
  message: string
}

export interface FinderText {
  /** With {step}. */
  step: string
  choices: Record<string, string>
}

export interface TrackText {
  title: string
  description: string
  ideas: string[]
}
