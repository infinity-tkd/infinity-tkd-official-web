'use client'

import { FileDown, Image as ImageIcon, Printer } from 'lucide-react'
import { buttonStyles } from '@/components/ui/Button'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { PageHero } from '@/components/ui/PageHero'
import Link from '@/components/ui/SiteLink'
import { CHART_HEIGHT, CHART_WIDTH, type ChartFile } from '@/data/chartFiles'
import { CHARTS_COPY } from '@/data/chartsCopy'
import { fill } from '@/lib/membership'
import { useWords } from '@/lib/useWords'

const size = (bytes: number) => `${Math.max(1, Math.round(bytes / 1024))} KB`
const LANGUAGE_NAMES = { en: 'English', km: 'ខ្មែរ' }

/** The free charts: a preview of each, the PDF to print and the picture to send on. */
export function ChartsPage({ files }: { files: ChartFile[] }) {
  const copy = useWords(CHARTS_COPY)
  const severalLanguages = files.some((file) => file.language === 'km')

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero eyebrow={copy.eyebrow} eyebrowIcon={Printer} title={copy.title} accent={copy.accent} description={copy.intro} />

      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2">
          {files.map((file, index) => {
            const { name, text, alt } = copy.charts[file.id]
            const title = severalLanguages ? `${name} (${LANGUAGE_NAMES[file.language]})` : name
            return (
              <li key={file.pdf} className="flex flex-col">
                <a href={file.picture} target="_blank" rel="noopener" className="block overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800">
                  <OptimizedImage
                    src={file.picture}
                    alt={alt}
                    width={CHART_WIDTH}
                    height={CHART_HEIGHT}
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 92vw"
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className="h-auto w-full"
                  />
                </a>
                <h2 className="mt-6 text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">{title}</h2>
                <p className="mb-5 mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">{text}</p>
                <div className="mt-auto flex flex-wrap gap-3">
                  <a href={file.pdf} download aria-label={`${fill(copy.pdfOf, { name: title })}, ${size(file.pdfSize)}`} className={buttonStyles({ variant: 'primary', size: 'lg', className: 'flex-1 whitespace-nowrap' })}>
                    <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {copy.pdf}
                  </a>
                  <a href={file.picture} download aria-label={`${fill(copy.pictureOf, { name: title })}, ${size(file.pictureSize)}`} className={buttonStyles({ variant: 'outline', size: 'lg', className: 'flex-1 whitespace-nowrap' })}>
                    <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {copy.picture}
                  </a>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-14 text-center">
          <Link href="/korean-name" className="inline-block font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-brand-red coarse:py-3 dark:text-white dark:decoration-zinc-700">
            {copy.nameLink}
          </Link>
        </p>

        <div className="mt-14 sm:mt-20">
          <CtaBanner title={copy.ctaTitle} description={copy.ctaText} href="/free-class" label={copy.ctaLabel} />
        </div>
      </div>
    </div>
  )
}