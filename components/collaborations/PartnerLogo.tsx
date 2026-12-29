import Image from 'next/image'
import type { CollaborationItem } from '@/data/collaborations'

/** A partner's logo, or its initials until we have the real file. Decorative: the name always stands next to it. */
export function PartnerLogo({ partner, size }: { partner: Pick<CollaborationItem, 'name' | 'logo'>; size: number }) {
  // The partner's own short name when it stands in brackets, "Play-Based Learning Academy (PLA)"; else the first letters.
  const initials =
    /\(([A-Z]{2,4})\)$/.exec(partner.name)?.[1] ??
    partner.name
      .replace(/\s*\(.*\)$/, '')
      .split(/[\s-]+/)
      .map((word) => word[0])
      .join('')
      .slice(0, 3)
      .toUpperCase()

  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800"
      style={{ width: size, height: size }}
    >
      {partner.logo ? (
        // next/image: the source PNGs are up to ~1 MB; this serves a small WebP.
        <Image src={partner.logo} alt="" width={size} height={size} className="h-full w-full rounded-lg object-contain" />
      ) : (
        <span className="text-sm font-black tracking-wide text-zinc-600">{initials}</span>
      )}
    </span>
  )
}
