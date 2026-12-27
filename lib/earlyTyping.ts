'use client'

import * as React from 'react'

/**
 * A page shows its fields before its scripts are ready. On a slow phone a visitor can type or choose something in that
 * moment, and browsers fill in saved details then. React does not notice: the words are on the screen, but a search
 * finds nothing and a form sends the choice it started with. These two hooks hand such words over, once, when the page
 * becomes ready (tests/e2e/early-typing.spec.ts).
 */

/** For a search box: `const searchBox = useEarlySearch(setSearchQuery)`, then `<input ref={searchBox}>`. */
export function useEarlySearch(setText: (text: string) => void) {
  const box = React.useRef<HTMLInputElement>(null)
  React.useLayoutEffect(() => {
    if (box.current?.value) setText(box.current.value)
  }, [setText])
  return box
}

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

/** Does the field show something else than the page was sent with? */
function isChanged(field: Field) {
  // A radio button's words never change: the question is whether this one is chosen now and was not when the page was sent.
  if (field instanceof HTMLInputElement && field.type === 'radio') return field.checked && !field.defaultChecked
  if (!(field instanceof HTMLSelectElement)) return field.value !== field.defaultValue
  const sent = [...field.options].find((option) => option.defaultSelected) ?? field.options[0]
  return field.value !== sent?.value
}

/**
 * For a form that keeps its fields in one object. Every field names its key with `data-field`; not with `name`, because
 * a form sent before the scripts are ready would then put the visitor's words in the page address.
 *
 * `ready` is false until the scripts run. The send button waits for it: the browser would otherwise reload the page and
 * throw everything away.
 */
export function useEarlyForm<T extends object>(setForm: React.Dispatch<React.SetStateAction<T>>) {
  const formRef = React.useRef<HTMLFormElement>(null)
  const [ready, setReady] = React.useState(false)
  React.useLayoutEffect(() => {
    const early: Record<string, string> = {}
    for (const field of formRef.current?.querySelectorAll<Field>('[data-field]') ?? []) {
      if (field.dataset.field && isChanged(field)) early[field.dataset.field] = field.value
    }
    if (Object.keys(early).length) setForm((form) => ({ ...form, ...early }))
    setReady(true)
  }, [setForm])
  return { formRef, ready }
}
