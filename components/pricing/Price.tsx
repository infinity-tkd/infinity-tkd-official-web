'use client'

import * as React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { dollars, type PriceNow } from '@/lib/membership'
import { cn } from '@/lib/utils'
import './Price.css'

/**
 * A price, with the regular price crossed out beside it while the new student offer is open. A crossed-out number is
 * only visual, so a screen reader is told which one is the regular price and which one to pay.
 *
 * `reveal`: once, as the page opens, the line is drawn through the regular price and then the new one lands
 * (.price-was and .price-now in globals.css; CSS only, and still with reduced motion).
 */
export function Price({
  price,
  className,
  wasClassName,
  reveal = false,
}: {
  price: PriceNow
  className?: string
  wasClassName?: string
  reveal?: boolean
}) {
  const { t } = useLanguage()
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      {price.was !== undefined && (
        <>
          <span className="sr-only">{t.pricing.regularPrice} </span>
          <s className={cn('font-semibold text-zinc-500 decoration-2', reveal && 'price-was', wasClassName)}>{dollars(price.was)}</s>
          <span className="sr-only">, {t.pricing.priceNow} </span>
        </>
      )}
      <span className={cn('font-black tabular-nums tracking-tight', reveal && price.was !== undefined && 'price-now', className)}>{dollars(price.now)}</span>
    </span>
  )
}
