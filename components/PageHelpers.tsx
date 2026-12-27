'use client'

import { useArrowKeys } from '@/hooks/useArrowKeys'
import { useReadingPlace } from '@/hooks/useReadingPlace'

/** Two things every public page does for the visitor. It shows nothing itself. */
export function PageHelpers() {
  useReadingPlace()
  useArrowKeys()
  return null
}