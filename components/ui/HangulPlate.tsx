import type { CSSProperties } from 'react'
import { plateLines } from '@/lib/plateText'
import { cn } from '@/lib/utils'

interface HangulPlateProps {
  /** The full Korean name; the plate shows its first words (lib/plateText.ts). */
  name?: string
  /** The exact lines to show instead, e.g. ['3–6']. */
  lines?: string[]
  /** `quiet` sits behind a title; `solid` stands on its own. */
  tone?: 'quiet' | 'solid'
  className?: string
}

/**
 * What a card or page shows where it has no photo that fits: the Korean name of its subject, set large on a dark mat.
 * It fills its box at any size. The letters come from CSS, so they are decoration and not text to read out.
 */
export function HangulPlate({ name = '', lines = plateLines(name), tone = 'quiet', className }: HangulPlateProps) {
  const longest = Math.max(...lines.map((line) => line.length), 1)
  return (
    <span
      aria-hidden="true"
      className={cn('hangul-plate', tone === 'solid' && 'hangul-plate-solid', className)}
      style={{ '--plate-rows': lines.length, '--plate-chars': longest } as CSSProperties}
    >
      {lines.map((line) => (
        <span key={line} data-glyph={line} />
      ))}
    </span>
  )
}