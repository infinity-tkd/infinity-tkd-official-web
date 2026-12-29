'use client'

import { useLanguage } from '@/context/LanguageContext'
import { KIDS_CLASS_TIMES } from '@/data/locations'
import { readableTime } from '@/lib/classTime'

/** A class time from data/locations.ts, with "(Kids class)" after it when the class is for children only. */
export function ClassTime({ slot }: { slot: string }) {
  const { t } = useLanguage()
  const time = readableTime(slot)
  return <>{KIDS_CLASS_TIMES.includes(slot) ? `${time} (${t.schedule.kidsClass})` : time}</>
}