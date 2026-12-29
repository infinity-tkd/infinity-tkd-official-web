'use client'

import { useLanguage } from '@/context/LanguageContext'
import { sitePhoto, type PhotoCreditInfo } from '@/data/sitePhotos'
import type { Language } from '@/data/translations'
import { cn } from '@/lib/utils'

const LABELS: Record<Language, { photo: string; cropped: string }> = {
  en: { photo: 'Photo', cropped: 'cropped' },
  km: { photo: 'រូបថត', cropped: 'បានកាត់តម្រឹម' },
  zh: { photo: '照片', cropped: '经裁剪' },
  ko: { photo: '사진', cropped: '일부 잘라냄' },
}

/**
 * Names the author and licence of a photo that is not ours, as its licence asks. Shows nothing for our own photos, so
 * it can sit beside any picture. Articles pass the credit themselves: their photos are not in the list that pages read.
 */
export function PhotoCredit({ src, credit: given, className }: { src?: string; credit?: PhotoCreditInfo; className?: string }) {
  const { language } = useLanguage()
  const credit = given ?? sitePhoto(src)?.credit
  if (!credit) return null
  const label = LABELS[language]
  const link = 'underline decoration-1 underline-offset-2 hover:no-underline'
  return (
    <p className={cn('text-xs', className)}>
      {label.photo}:{' '}
      <a href={credit.source} target="_blank" rel="noopener noreferrer" className={link}>
        {credit.author}
      </a>
      ,{' '}
      <a href={credit.licenceUrl} target="_blank" rel="noopener noreferrer" className={link}>
        {credit.licence}
      </a>{' '}
      ({label.cropped})
    </p>
  )
}
