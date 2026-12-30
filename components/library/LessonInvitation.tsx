'use client'

import Link from '@/components/ui/SiteLink'
import { FREE_TRIAL_HREF } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { SPARRING_INVITATION } from '@/data/sparringInvitation'
import { useWords } from '@/lib/useWords'

/** The way to a free class, right after a lesson and before the list of other lessons. */
export function LessonInvitation({ lesson, aboutSparring }: { lesson: string; aboutSparring?: boolean }) {
  const { t } = useLanguage()
  if (aboutSparring) return <SparringInvitation />
  return <Banner eyebrow={t.library.inPersonMastery} title={`${t.library.readyToExplore} ${lesson.replace(/\?$/, '')}?`} text={t.library.leadGenDesc} />
}

function SparringInvitation() {
  return <Banner {...useWords(SPARRING_INVITATION)} />
}

function Banner({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  const { t } = useLanguage()
  return (
    <div className="dark mb-12 p-6 sm:p-12 rounded-2xl bg-zinc-900 text-white border border-brand-red/40 relative overflow-hidden flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
      <div className="space-y-2 max-w-lg">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-red block">{eyebrow}</span>
        <h3 className="text-[clamp(1.125rem,6vw,1.5rem)] leading-tight font-black uppercase break-words">{title}</h3>
        <p className="text-[13px] sm:text-sm text-zinc-400 leading-relaxed">{text}</p>
      </div>

      <Link
        href={FREE_TRIAL_HREF}
        className="px-4 sm:px-8 py-4 rounded-xl bg-brand-red text-white text-center text-xs font-bold uppercase tracking-wider sm:tracking-widest hover:bg-white hover:text-black transition-all sm:whitespace-nowrap"
      >
        {t.library.claimFreeTrial}
      </Link>
    </div>
  )
}
