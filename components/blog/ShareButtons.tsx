'use client'

import * as React from 'react'
import { Check, Facebook, Link2, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ShareLabels {
  label: string
  facebook: string
  telegram: string
  copy: string
  copied: string
  /** Read out by screen readers once the link is copied. */
  announce: string
  /** Shown with the link when the browser will not copy it. */
  prompt: string
}

const ENGLISH: ShareLabels = {
  label: 'Share',
  facebook: 'Share on Facebook',
  telegram: 'Share on Telegram',
  copy: 'Copy link',
  copied: 'Link copied',
  announce: 'Link copied to clipboard',
  prompt: 'Copy this link:',
}

interface ShareButtonsProps {
  url: string
  title: string
  labels?: ShareLabels
  className?: string
}

const buttonClass =
  'inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-colors hover:border-brand-red hover:text-brand-red cursor-pointer'

export function ShareButtons({ url, title, labels = ENGLISH, className }: ShareButtonsProps) {
  const [copied, setCopied] = React.useState(false)
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (insecure context / permissions); fall back to a prompt.
      window.prompt(labels.prompt, url)
    }
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="mr-1 text-[11px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">{labels.label}</span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
        aria-label={labels.facebook}
      >
        <Facebook className="w-4 h-4" />
      </a>
      <a
        href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
        aria-label={labels.telegram}
      >
        <Send className="w-4 h-4" />
      </a>
      <button type="button" onClick={copyLink} className={buttonClass} aria-label={copied ? labels.copied : labels.copy}>
        {copied ? <Check className="w-4 h-4 text-zinc-500" /> : <Link2 className="w-4 h-4" />}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? labels.announce : ''}
      </span>
    </div>
  )
}
