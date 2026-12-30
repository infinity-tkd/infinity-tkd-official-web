'use client'

import { SafeImage } from '@/components/SafeImage'
import type { CoachProfile } from '@/data/coaches'
import { COACH_WORDS } from '@/data/contentWords'
import { useLocalized } from '@/lib/useWords'

/**
 * The people who teach: photo, name, role, and rank and a short story where they are known. They come from
 * content/coaches.json ("Coaches and team" in the editor). Pages show this only when the list has somebody in it.
 *
 * On a phone the photo stands beside the words, so two coaches fit on one screen and a portrait stays sharp.
 */
export function TeamCards({ team, className }: { team: CoachProfile[]; className?: string }) {
  const people = useLocalized(team, COACH_WORDS)
  return (
    <ul className={`grid max-w-3xl grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-10 ${team.length > 2 ? 'lg:max-w-none lg:grid-cols-3' : ''} ${className ?? ''}`}>
      {people.map((person) => (
        <li key={person.id} className="flex items-center gap-5 sm:block">
          <div className="aspect-[4/5] w-32 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 sm:w-60 dark:border-zinc-800 dark:bg-zinc-900">
            <SafeImage src={person.image} alt={person.name} width={720} height={900} className="h-full w-full object-cover object-top" />
          </div>
          <div className="min-w-0 sm:mt-4">
            <h3 className="text-lg font-black uppercase leading-tight tracking-tight text-zinc-900 dark:text-white">{person.name}</h3>
            <p className="mt-1 text-sm font-semibold text-zinc-600 dark:text-zinc-400">{[person.role, person.danRank].filter(Boolean).join(' · ')}</p>
            {person.bio && <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{person.bio}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
