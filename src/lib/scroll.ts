import type { MouseEvent } from 'react'

/** Smooth-scroll to a section and move keyboard focus there. */
export function goTo(id: string) {
  return (event: MouseEvent) => {
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    target.focus({ preventScroll: true })
    try {
      history.replaceState(null, '', `#${id}`)
    } catch {
      /* sandboxed previews may block history changes */
    }
  }
}
