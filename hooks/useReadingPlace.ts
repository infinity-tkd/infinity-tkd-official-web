'use client'

import * as React from 'react'

/** What the visitor is reading, and how far down the window it stands (0 = top edge, 1 = bottom edge). */
interface Place {
  element: Element
  at: number
}

const FIELD = 'input, textarea, select'
/** Where to look for it: a third of the way down first, in the middle before the sides. */
const PROBES_Y = [0.35, 0.42, 0.5, 0.28, 0.2, 0.58, 0.65, 0.72]
const PROBES_X = [0.5, 0.25, 0.75]

const windowWidth = () => document.documentElement.clientWidth

const hasOwnText = (element: Element) => [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())

function findPlace(): Place | null {
  const height = window.innerHeight
  const field = document.activeElement
  if (field?.matches(FIELD)) {
    const { top, bottom } = field.getBoundingClientRect()
    if (bottom > 0 && top < height) return { element: field, at: 0.35 }
  }
  // At the top of a page there is nothing to keep: it stays at the top.
  if (window.scrollY < height * 0.3) return null
  let second: Place | null = null
  for (const y of PROBES_Y) {
    for (const x of PROBES_X) {
      const element = document.elementFromPoint(windowWidth() * x, height * y)
      if (!element?.closest('main')) continue
      const box = element.getBoundingClientRect()
      // A whole section says nothing about the place in it: look for something small, such as a line of text.
      if (box.height > height * 0.6) continue
      const found = { element, at: Math.min(0.5, Math.max(0.2, box.top / height)) }
      if (hasOwnText(element)) return found
      // A photo can fill the whole screen once the phone is turned, so it only counts when there are no words around it.
      second ??= found
    }
  }
  return second
}

/**
 * Turning a phone or tablet makes every line longer or shorter, so the page above grows or shrinks and the visitor ends
 * up a screen or two away from what they were reading. This brings it back into view, unless the browser already did.
 * Typing is not mistaken for turning: the on-screen keyboard changes only the height of the window.
 */
export function useReadingPlace() {
  React.useEffect(() => {
    const upright = window.matchMedia('(orientation: portrait)')
    let place: Place | null = null
    let width = windowWidth()
    let atRest: ReturnType<typeof setTimeout> | undefined
    let next: ReturnType<typeof setTimeout> | undefined
    let turning = false

    const remember = () => {
      // The page also scrolls by itself while the screen turns. That is not a new place.
      if (!turning && windowWidth() === width) place = findPlace()
    }
    const rememberSoon = () => {
      clearTimeout(atRest)
      atRest = setTimeout(remember, 150)
    }

    // Safari reports the turn before the page has its new width, and pictures or texts further up may still change
    // their height, so it looks a few times. The visitor's own hand always wins.
    const waits = [50, 200, 350, 500]
    const bringBack = (step: number) => {
      const height = window.innerHeight
      if (windowWidth() !== width && place?.element.isConnected) {
        const { top, bottom } = place.element.getBoundingClientRect()
        if (bottom < height * 0.2 || top > height * 0.75) window.scrollBy({ top: top - height * place.at, behavior: 'instant' })
      }
      if (step < waits.length) next = setTimeout(() => bringBack(step + 1), waits[step])
      else stop()
    }
    const stop = () => {
      if (!turning) return
      clearTimeout(next)
      turning = false
      width = windowWidth()
      rememberSoon()
    }
    const onTurn = () => {
      clearTimeout(next)
      turning = true
      next = setTimeout(() => bringBack(1), waits[0])
    }

    // On a slow phone the visitor may have scrolled before this script started, and may turn it any moment.
    remember()
    window.addEventListener('scroll', rememberSoon, { passive: true })
    document.addEventListener('focusin', rememberSoon)
    upright.addEventListener('change', onTurn)
    window.addEventListener('pointerdown', stop, { passive: true })
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('keydown', stop)
    return () => {
      clearTimeout(atRest)
      clearTimeout(next)
      window.removeEventListener('scroll', rememberSoon)
      document.removeEventListener('focusin', rememberSoon)
      upright.removeEventListener('change', onTurn)
      window.removeEventListener('pointerdown', stop)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('keydown', stop)
    }
  }, [])
}