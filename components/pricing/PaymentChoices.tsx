'use client'

import * as React from 'react'
import { BorderTrace } from '@/components/ui/BorderTrace'
import { useLanguage } from '@/context/LanguageContext'
import { dollars, fill, pricePerClass, type MembershipPrices } from '@/lib/membership'
import { cn } from '@/lib/utils'
import './PaymentChoices.css'

/** Tiles in a row: matches grid-cols-5 below. */
const PER_ROW = 5

/**
 * The months a payment buys, one tile each: paid months solid, free months red, and the rest of the longest deal as empty
 * outlines, so the three cards can be compared at a glance. The tiles fill one after another the first time the card
 * comes into view; before that, without JavaScript and with reduced motion, they are simply there. The numbers are
 * written out in the card, so the tiles are hidden from screen readers.
 */
function MonthTiles({ paid, free, of, freeLabel }: { paid: number; free: number; of: number; freeLabel: string }) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const tiles = ref.current
    if (!tiles || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        tiles.classList.add('is-filling')
      },
      // As soon as the tiles are clear of the bottom edge, so they are not seen full, then empty, then full again.
      { rootMargin: '0px 0px -6% 0px' }
    )
    observer.observe(tiles)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="month-tiles grid grid-cols-5 gap-1.5">
      {Array.from({ length: of }, (_, index) => {
        const isPaid = index < paid
        const isFree = !isPaid && index < paid + free
        return (
          <span
            key={index}
            style={{ '--tile': index } as React.CSSProperties}
            className={cn(
              'flex h-7 items-center justify-center rounded-lg text-xs font-bold tabular-nums lg:h-9',
              isPaid && 'month-tile bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
              // Deep red: white text this small needs it (5.4:1).
              isFree && 'month-tile month-tile-free bg-brand-600 text-white',
              !isPaid && !isFree && 'border border-dashed border-zinc-200 dark:border-zinc-800',
              // Side by side, empty rows keep the cards in line; stacked, they would only add length.
              index >= Math.ceil((paid + free) / PER_ROW) * PER_ROW && 'max-lg:hidden'
            )}
          >
            {isPaid ? index + 1 : isFree ? freeLabel : null}
          </span>
        )
      })}
    </div>
  )
}

/** Month by month, or paid ahead with free months. Every number comes from content/pricing.json. */
export function PaymentChoices({ prices }: { prices: MembershipPrices }) {
  const { t } = useLanguage()
  const { monthly, prepay } = prices
  const longest = Math.max(1, ...prepay.map((deal) => deal.totalMonths))
  const best = prepay.reduce<number | null>(
    (index, deal, i) => (index === null || deal.perMonth < prepay[index].perMonth ? i : index),
    null
  )

  const cards = [
    {
      key: 'monthly',
      name: t.pricing.monthlyName,
      paid: 1,
      free: 0,
      price: dollars(monthly.now),
      unit: t.pricing.perMonth,
      note: fill(t.pricing.perClass, { each: dollars(pricePerClass(prices)) }),
      strong: t.pricing.monthlyNote,
      featured: false,
    },
    ...prepay.map((deal, index) => ({
      key: `${deal.paidMonths}`,
      name: fill(t.pricing.prepayName, { paid: deal.paidMonths, free: deal.freeMonths }),
      paid: deal.paidMonths,
      free: deal.freeMonths,
      price: dollars(deal.total),
      unit: fill(t.pricing.prepayFor, { months: deal.totalMonths }),
      note: fill(t.pricing.prepayEach, { each: dollars(deal.perMonth) }),
      strong: fill(t.pricing.prepaySaved, { saved: dollars(deal.saved) }),
      featured: index === best,
    })),
  ]

  return (
    <ul className="grid grid-cols-1 gap-3.5 lg:grid-cols-3 lg:gap-6">
      {cards.map((card) => (
        <li
          key={card.key}
          data-payment={card.key}
          className={cn(
            // One above the other, the price stands beside the name, so a card stays low; side by side, below the months.
            'relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 rounded-2xl border bg-white p-4 sm:p-6 lg:flex lg:flex-col lg:p-8 dark:bg-zinc-900/40',
            card.featured ? 'border-brand-red/50' : 'border-zinc-200 dark:border-zinc-800'
          )}
        >
          {card.featured && <BorderTrace />}
          <h3 className="text-base font-bold leading-snug text-zinc-900 sm:text-lg dark:text-white">{card.name}</h3>
          {/* On the card's edge, so the three cards keep their rows in line. */}
          {card.featured && (
            <span className="absolute -top-3 right-6 rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-bold text-white">{t.pricing.bestValue}</span>
          )}

          {/* One paid month needs no picture of its own unless the cards are compared side by side. */}
          <div className={cn('col-span-2 row-start-2 mt-3 lg:mt-6', card.free === 0 && 'max-lg:hidden')}>
            <MonthTiles paid={card.paid} free={card.free} of={longest} freeLabel={t.pricing.freeTile} />
          </div>

          <p className="col-start-2 row-start-1 flex flex-col items-end lg:mt-6 lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-2">
            <span className="text-3xl font-black leading-none tabular-nums tracking-tight text-zinc-900 lg:text-5xl dark:text-white">{card.price}</span>
            <span className="mt-1 text-sm text-zinc-600 lg:mt-0 lg:text-base dark:text-zinc-400">{card.unit}</span>
          </p>
          <div className="col-span-2 row-start-3 mt-2.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[13px] leading-relaxed sm:text-sm lg:mt-2 lg:block">
            <p className="text-zinc-600 dark:text-zinc-400">{card.note}</p>
            <p className={cn('lg:mt-1', card.free > 0 ? 'font-bold text-brand-red' : 'text-zinc-600 dark:text-zinc-400')}>{card.strong}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
