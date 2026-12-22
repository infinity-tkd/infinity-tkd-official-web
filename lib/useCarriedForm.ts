'use client'

import * as React from 'react'

/**
 * Keeps what a visitor has typed when they change language.
 *
 * A page with a Khmer address (lib/khmerAddress.ts) is two pages, so choosing the other language opens a new page with
 * an empty form. The language menu calls carryForms() just before it leaves, and the same form on the other page starts
 * with those words. They are held in memory for that one move only: nothing is written to the visitor's device, and a
 * reload or a visit to any other page starts empty as always.
 */
const onScreen = new Map<string, unknown>()
let carried = new Map<string, unknown>()

export function carryForms() {
  carried = new Map(onScreen)
}

/** React.useState for a form's fields; `name` is the same on the page's English and Khmer address. */
export function useCarriedForm<T>(name: string, empty: T) {
  const [form, setForm] = React.useState<T>(() => (carried.has(name) ? (carried.get(name) as T) : empty))

  React.useEffect(() => {
    onScreen.set(name, form)
    return () => {
      onScreen.delete(name)
    }
  }, [name, form])

  // Used once: the next time the form opens, it is empty.
  React.useEffect(() => {
    carried.delete(name)
  }, [name])

  return [form, setForm] as const
}
