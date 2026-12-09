'use client'

import * as React from 'react'
import { Quote, Star } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { SafeGrid } from '@/components/SafeGrid'
import { Avatar } from '@/components/ui/Avatar'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { testimonials } from '@/data/testimonials'

/** The quotes live in data/testimonials.ts. With none there, this section is left out of the home page. */
export function TestimonialsSection() {
  const { t } = useLanguage()

  if (testimonials.length === 0) return null

  return (
    <section className="border-t border-zinc-200 bg-zinc-50 py-16 sm:py-20 lg:py-24 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.testimonials.badge}
          title={t.testimonials.title1}
          accent={t.testimonials.title2}
          description={t.testimonials.subtitle}
          className="mb-12 sm:mb-16"
        />

        <SafeGrid isolateItems className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 lg:p-8 dark:border-zinc-800 dark:bg-zinc-900/40"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex gap-0.5 text-zinc-900 dark:text-white" role="img" aria-label={`${item.rating} out of 5`}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-zinc-200 dark:text-zinc-800" aria-hidden="true" />
                </div>

                <blockquote className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">&ldquo;{item.quote}&rdquo;</blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <Avatar
                  src={item.avatar}
                  name={item.name}
                  alt=""
                  sizes="44px"
                  className="h-11 w-11 rounded-xl border border-zinc-200 text-sm dark:border-zinc-800"
                />
                <div>
                  <p className="text-sm font-black uppercase leading-none tracking-tight text-zinc-900 dark:text-white">{item.name}</p>
                  <p className="mt-1 text-xs text-zinc-500">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </SafeGrid>
      </div>
    </section>
  )
}
