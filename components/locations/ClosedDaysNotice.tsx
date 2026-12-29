'use client'

import * as React from 'react'
import { CalendarX2 } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { CLOSED_WORDS, closedSoon, dayInWords, todayInPhnomPenh, type ClosedDay } from '@/lib/closedDays'
import { fill } from '@/lib/membership'

/**
 * "Closed on Friday 1 January: New Year's Day", under a dojang's timetable, from a month before. The page was built some
 * days ago (`builtOn`), so the browser looks at today's date again: days that are over go, the next ones come.
 */
export function ClosedDaysNotice({ days, builtOn }: { days: ClosedDay[]; builtOn: string }) {
  const { t, language } = useLanguage()
  const [today, setToday] = React.useState(builtOn)
  React.useEffect(() => setToday(todayInPhnomPenh()), [])
  const soon = closedSoon(days, today)
  if (soon.length === 0) return null

  return (
    <ul className="mt-5 space-y-2 rounded-xl border border-brand-red/30 bg-brand-red/[0.04] px-4 py-3 text-sm font-semibold text-zinc-900 dark:text-white">
      {soon.map((day) => (
        <li key={day.date} className="flex items-start gap-2">
          <CalendarX2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
          {fill(CLOSED_WORDS[language].notice, { date: dayInWords(day.date, language, t.schedule.days), reason: day.reason[language] ?? day.reason.en })}
        </li>
      ))}
    </ul>
  )
}
