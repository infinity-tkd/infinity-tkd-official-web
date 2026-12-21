/** Shown when a name has no Korean in it at all. */
const DEFAULT_LINES = ['태권도']

/**
 * The one or two short lines of Korean set large on a plate (components/ui/HangulPlate.tsx), taken from a full Korean
 * name: "앞차기" stays as it is, "뛰어 뒤후려차기" becomes two lines, "눌러꺾기 (Pressing & Snapping)" loses its
 * translation, and a longer name keeps its first and last word.
 */
export function plateLines(koreanName: string): string[] {
  const [korean = ''] = koreanName.split(/[(/·&•,:]/)
  const words = korean.match(/[가-힣0-9]+/g) ?? []
  if (words.length === 0) return DEFAULT_LINES
  return words.length <= 2 ? words : [...words.slice(0, 1), ...words.slice(-1)]
}