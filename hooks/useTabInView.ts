'use client'

import * as React from 'react'

/**
 * Going through the page with Tab, a control that is partly behind the fixed header comes fully into view.
 * Chrome and Safari do this themselves; Firefox leaves it where it is as long as a part of it shows.
 */
export function useTabInView() {
  React.useEffect(() => {
    let tabbed = false
    const onKeyDown = (event: KeyboardEvent) => {
      tabbed = event.key === 'Tab'
    }
    const onPointerDown = () => {
      tabbed = false
    }
    const onFocusIn = ({ target }: FocusEvent) => {
      if (!tabbed || !(target instanceof Element) || !target.closest('main, footer')) return
      // A bar that stays under the header is always in view, and a window over the page scrolls by itself.
      if (target.closest('.sticky-under-header, [aria-modal="true"]')) return
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true })
    document.addEventListener('focusin', onFocusIn)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [])
}
