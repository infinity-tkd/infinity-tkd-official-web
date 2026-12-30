'use client'

import * as React from 'react'
import Image from 'next/image'
import { SafeImage, type SafeImageProps } from '@/components/SafeImage'
import { HangulPlate } from '@/components/ui/HangulPlate'
import { PHOTO_WORDS, sitePhoto } from '@/data/sitePhotos'
import { describeImage, OPTIMIZER_QUALITY } from '@/lib/imageUrl'
import { useWords } from '@/lib/useWords'
import { cn } from '@/lib/utils'

interface PhotoOrPlateProps extends Omit<SafeImageProps, 'fallbackSrc' | 'onExhausted'> {
  /** Korean name of the subject, for the plate. */
  plateName?: string
  plateLines?: string[]
  plateTone?: 'quiet' | 'solid'
}

/**
 * A real photo when there is one, and otherwise the Korean name of the subject on a plate. A photo that fails to load
 * becomes the plate too. A photo from public/photos is resized to the space it fills, and described in the visitor's
 * language (data/sitePhotos.ts). Every photo there must be listed: tests/unit/photos.test.ts checks it.
 */
export function PhotoOrPlate({ src, plateName, plateLines, plateTone, className, ...props }: PhotoOrPlateProps) {
  const alts = useWords(PHOTO_WORDS)
  const [failed, setFailed] = React.useState<string>()
  const usable = Boolean(src) && failed !== src && Boolean(describeImage(src).url)
  if (!usable) return <HangulPlate name={plateName} lines={plateLines} tone={plateTone} className={cn('h-full w-full', className)} />
  const photo = sitePhoto(src)
  if (src && photo) {
    return (
      <Image
        src={src}
        alt={alts[src] ?? photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={props.sizes ?? '(min-width: 1024px) 50vw, 100vw'}
        quality={OPTIMIZER_QUALITY}
        priority={props.priority}
        onError={() => setFailed(src)}
        className={className}
      />
    )
  }
  return <SafeImage {...props} src={src} fallbackSrc="" onExhausted={() => setFailed(src)} className={className} />
}