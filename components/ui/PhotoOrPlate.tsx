'use client'

import * as React from 'react'
import { SafeImage, type SafeImageProps } from '@/components/SafeImage'
import { HangulPlate } from '@/components/ui/HangulPlate'
import { describeImage } from '@/lib/imageUrl'
import { cn } from '@/lib/utils'

interface PhotoOrPlateProps extends Omit<SafeImageProps, 'fallbackSrc' | 'onExhausted'> {
  /** Korean name of the subject, for the plate. */
  plateName?: string
  plateLines?: string[]
  plateTone?: 'quiet' | 'solid'
}

/**
 * A real photo when there is one, and otherwise the Korean name of the subject on a plate. A photo that fails to load
 * becomes the plate too. Never fill the gap with a stock photo: tests/unit/photos.test.ts stops that.
 */
export function PhotoOrPlate({ src, plateName, plateLines, plateTone, className, ...props }: PhotoOrPlateProps) {
  const [failed, setFailed] = React.useState<string>()
  const usable = Boolean(src) && failed !== src && Boolean(describeImage(src).url)
  if (!usable) return <HangulPlate name={plateName} lines={plateLines} tone={plateTone} className={cn('h-full w-full', className)} />
  return <SafeImage {...props} src={src} fallbackSrc="" onExhausted={() => setFailed(src)} className={className} />
}