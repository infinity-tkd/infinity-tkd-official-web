'use client'

import { ExternalLink } from 'lucide-react'
import { PartnerLogo } from '@/components/collaborations/PartnerLogo'
import { useLanguage } from '@/context/LanguageContext'
import { PARTNER_WORDS, collaborationsData, type CollaborationItem } from '@/data/collaborations'
import { PLACES_BOOK } from '@/data/khmer/books'
import { useKhmerWords } from '@/lib/useKhmer'
import { useLocalized } from '@/lib/useWords'

const TEXT = {
  en: { follow: 'Who we follow', partner: 'Who we work with', since: 'Since', website: 'Website' },
  km: { follow: 'អ្នកដែលយើងអនុវត្តតាម', partner: 'អ្នកដែលយើងធ្វើការជាមួយ', since: 'តាំងពីឆ្នាំ', website: 'គេហទំព័រ' },
  zh: { follow: '我们遵循的组织', partner: '我们的合作伙伴', since: '成立于', website: '官方网站' },
  ko: { follow: '우리가 따르는 단체', partner: '함께하는 파트너', since: '설립', website: '웹사이트' },
} as const

/** The organisations we follow, then the ones that work with us. Everything we can say about each fits on its card. */
export function CollaborationShowcase() {
  const { language } = useLanguage()
  const text = TEXT[language]
  const partners = useLocalized(collaborationsData, PARTNER_WORDS)

  return (
    <div className="space-y-14 sm:space-y-16">
      {(['follow', 'partner'] as const).map((group) => (
        <section key={group} aria-labelledby={`partners-${group}`}>
          <h2 id={`partners-${group}`} className="text-2xl font-black uppercase tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            {text[group]}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {partners
              .filter((partner) => partner.group === group)
              .map((partner) => (
                <PartnerCard key={partner.id} partner={partner} />
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function PartnerCard({ partner }: { partner: CollaborationItem }) {
  const { language } = useLanguage()
  const text = TEXT[language]
  const place = useKhmerWords(PLACES_BOOK)

  return (
    <li className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="flex items-center gap-4">
        <PartnerLogo partner={partner} size={56} />
        <div className="min-w-0">
          <h3 className="text-lg font-black leading-tight tracking-tight text-zinc-900 dark:text-white">{partner.name}</h3>
          {language !== 'ko' && (
            <p lang="ko" className="mt-0.5 text-sm text-zinc-500">
              {partner.koreanName}
            </p>
          )}
        </div>
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-red">{partner.kind}</p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{partner.summary}</p>
      <p className="mt-2 text-sm font-semibold leading-relaxed text-zinc-900 dark:text-white">{partner.relation}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-5 text-xs text-zinc-500">
        <span className="py-2">
          {place(partner.place)}
          {partner.establishedYear && ` · ${text.since} ${partner.establishedYear}`}
        </span>
        {partner.websiteUrl && (
          <a
            href={partner.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white"
            aria-label={`${text.website}: ${partner.name}`}
          >
            {text.website} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  )
}
