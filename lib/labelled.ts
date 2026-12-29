/**
 * "Eye Focus (시선): turn your head to 9:00 first" as its label and its text. Only the first colon separates them, because
 * the text has clock directions of its own; Chinese and Khmer sentences may use the wide colon.
 */
export function labelled(line: string): { label: string; text: string } {
  const at = line.search(/[:：]/)
  return at < 0 ? { label: '', text: line.trim() } : { label: line.slice(0, at).trim(), text: line.slice(at + 1).trim() }
}
