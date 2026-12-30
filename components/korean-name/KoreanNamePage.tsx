'use client'

import * as React from 'react'
import { Download, Share2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { PageHero } from '@/components/ui/PageHero'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import Link from '@/components/ui/SiteLink'
import { KOREAN_NAME_COPY } from '@/data/koreanNameCopy'
import { drawBelt, PICTURE_SIZES, type PictureSize } from '@/lib/beltPicture'
import { useEarlySearch } from '@/lib/earlyTyping'
import { fill } from '@/lib/membership'
import { NAME_LIMIT, onlyKorean, toKorean } from '@/lib/koreanName'
import { useWords } from '@/lib/useWords'

/** On the belt until someone types: the word Taekwondo. */
const SAMPLE = { name: 'Taekwondo', korean: '태권도' }
/** The file name never holds the visitor's name. */
const FILE_NAME = 'my-name-in-korean.jpg'

const fieldClass =
  'w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 transition-colors placeholder:text-zinc-500 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/50 dark:border-zinc-700 dark:bg-black dark:text-white dark:placeholder:text-zinc-400'
const labelClass = 'mb-2 block text-sm font-bold text-zinc-900 dark:text-white'
const hintClass = 'mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'

/** The font and the logo, fetched once, after the page is on the screen. */
let kit: Promise<{ family: string; logo?: HTMLImageElement }> | undefined
function beltKit() {
  kit ??= (async () => {
    const logo = new Image()
    logo.src = '/logo.svg'
    const [font, drawn] = await Promise.all([
      import('./beltFont').then((file) => file.beltFont.style.fontFamily, () => 'serif'),
      logo.decode().then(() => logo, () => undefined),
    ])
    return { family: font, logo: drawn }
  })()
  return kit
}

const canShareFiles = () => {
  try {
    return Boolean(navigator.canShare?.({ files: [new File([], FILE_NAME, { type: 'image/jpeg' })] }))
  } catch {
    return false
  }
}
const never = () => () => {}

/**
 * Type a name, see it in Korean on a black belt, share or save the picture. The name never leaves the page: the field
 * belongs to no form (so it cannot end up in the address), nothing is stored, and nothing is reported anywhere.
 */
export function KoreanNamePage() {
  const copy = useWords(KOREAN_NAME_COPY)
  const [name, setName] = React.useState('')
  /** The visitor's own Korean spelling; null while ours stands. */
  const [ownSpelling, setOwnSpelling] = React.useState<string | null>(null)
  const [size, setSize] = React.useState<PictureSize>('post')
  /** The finished file, with what it shows: while the drawing is ahead of it, there is nothing to share. */
  const [file, setFile] = React.useState<{ url: string; blob: Blob; shows: string } | null>(null)
  const [message, setMessage] = React.useState<'saved' | 'failed' | null>(null)
  const canShare = React.useSyncExternalStore(never, canShareFiles, () => false)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const nameField = useEarlySearch(setName)
  const id = React.useId()

  const korean = ownSpelling ?? toKorean(name)
  const unreadable = name.trim() !== '' && korean === '' && ownSpelling === null
  const shown = korean.trim() === '' ? SAMPLE : { name, korean }
  const shows = JSON.stringify([shown.korean, shown.name, size, copy.pictureNote])
  const picture = file?.shows === shows ? file : null

  // Drawn at once for the eye; the file for sharing follows when the typing pauses.
  React.useEffect(() => {
    let current = true
    let timer: ReturnType<typeof setTimeout> | undefined
    const run = async () => {
      const { family, logo } = await beltKit()
      await document.fonts.load(`800 100px ${family}`, shown.korean).catch(() => {})
      const element = canvas.current
      if (!current || !element) return
      const text = getComputedStyle(element).fontFamily
      drawBelt(element, { size, korean: shown.korean, name: shown.name, note: copy.pictureNote, fonts: { stitched: family, text }, logo })
      timer = setTimeout(() => {
        element.toBlob((blob) => { if (current && blob) setFile({ url: URL.createObjectURL(blob), blob, shows }) }, 'image/jpeg', 0.92)
      }, 250)
    }
    void run()
    return () => {
      current = false
      clearTimeout(timer)
    }
  }, [shown.korean, shown.name, size, copy.pictureNote, shows])

  React.useEffect(() => {
    if (!file) return
    return () => URL.revokeObjectURL(file.url)
  }, [file])

  const save = () => {
    if (!picture) return
    const link = document.createElement('a')
    link.href = picture.url
    link.download = FILE_NAME
    link.click()
    setMessage('saved')
  }

  const share = async () => {
    if (!picture) return
    setMessage(null)
    try {
      await navigator.share({ files: [new File([picture.blob], FILE_NAME, { type: 'image/jpeg' })] })
    } catch (error) {
      // Closing the share menu is no failure.
      if ((error as DOMException).name !== 'AbortError') setMessage('failed')
    }
  }

  const { width, height } = PICTURE_SIZES[size]
  const alt = fill(copy.pictureAlt, { name: shown.name.trim(), korean: shown.korean })

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero eyebrow={copy.eyebrow} eyebrowIcon={Sparkles} title={copy.title} accent={copy.accent} description={copy.intro} />

      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <noscript>
          <p className="mb-8 rounded-2xl border border-zinc-200 p-4 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">{copy.noScript}</p>
        </noscript>
        <div className="grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <div>
            <label htmlFor={`${id}-name`} className={labelClass}>
              {copy.nameLabel}
            </label>
            <input
              id={`${id}-name`}
              ref={nameField}
              type="text"
              value={name}
              onChange={(event) => { setName(event.target.value); setOwnSpelling(null); setMessage(null) }}
              maxLength={NAME_LIMIT}
              placeholder="Sokha"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="words"
              spellCheck={false}
              enterKeyHint="done"
              onKeyDown={(event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) event.currentTarget.blur() }}
              aria-describedby={`${id}-name-hint`}
              className={fieldClass}
            />
            <p id={`${id}-name-hint`} role={unreadable ? 'alert' : undefined} className={unreadable ? 'mt-2 text-sm font-semibold text-brand-red' : hintClass}>
              {unreadable ? copy.onlyLatin : copy.nameHint}
            </p>
          </div>

          <figure className="mx-auto w-full max-w-sm lg:row-span-2 lg:max-w-md">
            <div
              className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
              style={{ aspectRatio: `${width} / ${height}` }}
            >
              <canvas ref={canvas} width={width} height={height} role="img" aria-label={alt} aria-hidden={picture ? true : undefined} className="absolute inset-0 h-full w-full" />
              {/* The same picture as a real one, so that pressing and holding it offers to save it (browsers inside apps cannot download). */}
              {picture && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={picture.url} alt={alt} width={width} height={height} className="absolute inset-0 h-full w-full" />
              )}
            </div>
          </figure>

          <div className="space-y-6">
            <div>
              <label htmlFor={`${id}-korean`} className={labelClass}>
                {copy.koreanLabel}
              </label>
              <input
                id={`${id}-korean`}
                type="text"
                lang="ko"
                value={korean}
                onChange={(event) => { setOwnSpelling(onlyKorean(event.target.value)); setMessage(null) }}
                maxLength={NAME_LIMIT}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                aria-describedby={`${id}-korean-hint`}
                className={`${fieldClass} text-xl font-bold`}
              />
              <p id={`${id}-korean-hint`} className={hintClass}>
                {copy.koreanHint}
              </p>
            </div>

            <SegmentedControl<PictureSize>
              label={copy.size}
              value={size}
              onChange={(next) => { setSize(next); setMessage(null) }}
              options={[
                { value: 'post', label: copy.post },
                { value: 'story', label: copy.story },
              ]}
            />

            <div className="flex flex-wrap gap-3">
              {canShare && (
                <Button size="lg" className="flex-1 whitespace-nowrap" onClick={() => void share()} disabled={!picture}>
                  <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {copy.share}
                </Button>
              )}
              <Button size="lg" variant={canShare ? 'outline' : 'primary'} className="flex-1 whitespace-nowrap" onClick={save} disabled={!picture}>
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                {copy.save}
              </Button>
            </div>
            <p role="status" className="text-sm font-semibold text-zinc-900 empty:hidden dark:text-white">
              {message && copy[message]}
            </p>

            <p className={hintClass}>
              {copy.private} {copy.notRank}
            </p>
            <Link href="/blog/taekwondo-korean-terms" className="inline-block text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-brand-red coarse:py-3 dark:text-white dark:decoration-zinc-700">
              {copy.wordsLink}
            </Link>
          </div>
        </div>

        <div className="mt-16 sm:mt-24">
          <CtaBanner headingLevel="h2" title={copy.ctaTitle} description={copy.ctaText} href="/free-class" label={copy.ctaLabel} />
        </div>
      </div>
    </div>
  )
}
