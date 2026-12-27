'use client'

import * as React from 'react'

const CHOICE = 'button[aria-pressed]:not([disabled])'

/** The buttons of the group that `button` belongs to: the nearest box around it that holds more than one. */
function groupOf(button: Element): HTMLElement[] {
  let box = button.parentElement
  for (let level = 0; box && level < 4 && box.tagName !== 'MAIN'; level++, box = box.parentElement) {
    const buttons = [...box.querySelectorAll<HTMLElement>(CHOICE)].filter((choice) => choice.getClientRects().length > 0)
    if (buttons.length > 1) return buttons
  }
  return []
}

/** One below the other, such as the list of languages, instead of side by side. */
function isStacked([first, second]: HTMLElement[]): boolean {
  const a = first.getBoundingClientRect()
  const b = second.getBoundingClientRect()
  return b.top >= a.bottom - 1 && Math.abs(a.left - b.left) < 2
}

/**
 * Arrow keys in every group of choices on the site (belts, days, filters, languages): left and right go to the next
 * button, Enter or Space chooses it. In a list from top to bottom, up and down do the same. Tab still reaches each
 * button, and up and down keep scrolling the page everywhere else.
 */
export function useArrowKeys() {
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
      if (!step || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const button = (event.target as Element | null)?.closest?.(CHOICE)
      // Dialogs use the arrow keys for something of their own (the form before, the form after).
      if (!button || button.closest('[role="dialog"]')) return
      const group = groupOf(button)
      if (group.length < 2) return
      if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && !isStacked(group)) return
      event.preventDefault()
      const target = group[(group.indexOf(button as HTMLElement) + step + group.length) % group.length]
      target.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])
}