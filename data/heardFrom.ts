import { wordPack } from '@/lib/words'

/**
 * The answers to "How did you hear about us?" on the contact form. The academy always receives the English words in
 * `value`; visitors see `label`, or the words of their own language (data/words/heard.*.ts). The question is optional, and
 * the form's API accepts only the values listed here (app/api/contact/route.ts).
 */
export const HEARD_FROM: readonly { value: string; label: string }[] = [
  { value: 'Friend or family', label: 'A friend or family member' },
  { value: 'Facebook', label: 'Facebook' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'TikTok', label: 'TikTok' },
  { value: 'Google search', label: 'Google search' },
  { value: 'Google Maps', label: 'Google Maps' },
  { value: 'ChatGPT or another AI', label: 'ChatGPT or another AI' },
  { value: 'School or event', label: 'A school or an event' },
  { value: 'Passed by', label: 'I passed the dojang' },
  { value: 'Something else', label: 'Something else' },
]

export interface HeardWords {
  question: string
  none: string
  /** By the answer's `value`. A name that is the same everywhere is left out. */
  answers: Record<string, string>
}

export const HEARD_WORDS = wordPack<HeardWords>(
  { question: 'How did you hear about us? (optional)', none: 'Choose one', answers: {} },
  {
    km: () => import('@/data/words/heard.km'),
    zh: () => import('@/data/words/heard.zh'),
    ko: () => import('@/data/words/heard.ko'),
  }
)

/** The value as sent, or '' for an empty or unknown answer. */
export const heardFrom = (value: string): string => HEARD_FROM.find((answer) => answer.value === value)?.value ?? ''
