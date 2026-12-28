'use client'

import { useArrowKeys } from '@/hooks/useArrowKeys'
import { useReadingPlace } from '@/hooks/useReadingPlace'
import { useTabInView } from '@/hooks/useTabInView'

/** Three things every public page does for the visitor. It shows nothing itself. */
export function PageHelpers() {
  useReadingPlace()
  useArrowKeys()
  useTabInView()
  return null
}