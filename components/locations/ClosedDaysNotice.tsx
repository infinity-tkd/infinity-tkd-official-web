'use client'

import * as React from 'react'
import { CalendarX2 } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { CLOSED_WORDS, closedAhead, dayInWords, todayInPhnomPenh, type ClosedDay } from '@/lib/closedDays'
import { fill } from '@/lib/membership'

/**
 * "Closed on Friday 1 January: New Year's Day", under a dojang's timetable. The page was built some days ago, so the
 * browser takes out the days that are over since then.
 */
export function ClosedDaysNotice({ days }: { days: ClosedDay[] }) {
  const { t, language } = useLanguage()
  const [ahead, setAhead] = React.useState(days)
  React.useEffect(() => setAhead(closedAhead(days, todayInPhnomPenh())), [days])
  if (ahead.length === 0) return null

  return (
    <ul className="mt-5 space-y-2 rounded-xl border border-brand-red/30 bg-brand-red/[0.04] px-4 py-3 text-sm font-semibold text-zinc-900 dark:text-white">
      {ahead.map((day) => (
        <li key={day.date} className="flex items-start gap-2">
          <CalendarX2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
          {fill(CLOSED_WORDS[language].notice, { date: dayInWords(day.date, language, t.schedule.days), reason: day.reason[language] ?? day.reason.en })}
        </li>
      ))}
    </ul>
  )
}
