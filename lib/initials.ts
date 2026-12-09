/**
 * The letters shown in place of a photo: the first letter of the first and the last word of a name
 * ("Keo Moni" gives "KM", "Sophea" gives "S", "S.K." gives "SK"). An empty name gives nothing.
 */
export function initialsOf(name: string): string {
  const words = name
    .replace(/[.\-_()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (words.length === 0) return ''
  const firstLetter = (word: string) => Array.from(word)[0] ?? ''
  const first = firstLetter(words[0])
  const last = words.length > 1 ? firstLetter(words[words.length - 1]) : ''
  return (first + last).toUpperCase()
}
