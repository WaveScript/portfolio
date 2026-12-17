import { useEffect, useState } from 'react'

/** Returns the last listed section whose top has passed 40% of the viewport. */
export function useScrollState(ids: readonly string[]) {
  const [state, setState] = useState({ active: ids[0], scrolled: false })

  useEffect(() => {
    const update = () => {
      let active = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) active = id
      }
      const scrolled = window.scrollY > 24
      setState((s) => (s.active === active && s.scrolled === scrolled ? s : { active, scrolled }))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return state
}
