'use client'

import { SafeImage } from '@/components/SafeImage'
import { useLanguage } from '@/context/LanguageContext'
import type { CoachProfile } from '@/data/coaches'

/**
 * The people who teach: photo, name, role, rank and a short story. They come from content/coaches.json ("Coaches and
 * team" in the editor). Pages show this only when the list has somebody in it.
 */
export function TeamCards({ team, className }: { team: CoachProfile[]; className?: string }) {
  const { localizeList } = useLanguage()
  return (
    <ul className={`grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 ${className ?? ''}`}>
      {localizeList(team).map((person) => (
        <li key={person.id}>
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
            <SafeImage src={person.image} alt={person.name} className="h-full w-full object-cover object-top" />
          </div>
          <h3 className="mt-4 text-lg font-black uppercase leading-tight tracking-tight text-zinc-900 dark:text-white">{person.name}</h3>
          <p className="mt-1 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
            {person.role} · {person.danRank}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{person.bio}</p>
        </li>
      ))}
    </ul>
  )
}
