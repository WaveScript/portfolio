import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { navLinks } from '../../data/site'
import { useScrollState } from '../../hooks/useActiveSection'
import { goTo } from '../../lib/scroll'
import { Icon } from '../ui/Icon'
import { Wordmark } from '../ui/Wordmark'

const ids = navLinks.map((link) => link.id)

export function Navbar() {
  const { active, scrolled } = useScrollState(ids)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onResize = () => desktop.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const navigate = (id: string) => (e: MouseEvent) => {
    setOpen(false)
    goTo(id)(e)
  }

  return (
    <header ref={header} className="fixed inset-x-0 top-3 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-[56rem] md:top-5">
      <nav aria-label="Main" className="glass flex items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr] rounded-full py-2 pr-2 pl-5 transition-[background-color] duration-300" style={scrolled ? { background: 'rgb(18 18 22 / 0.8)' } : undefined}>
        <a href="#home" onClick={navigate('home')} aria-label="WaveScript, back to home" className="justify-self-start py-2">
          <Wordmark />
        </a>
        <ul className="hidden items-center md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={navigate(link.id)}
                aria-current={active === link.id ? 'location' : undefined}
                className={`block rounded-full px-2 py-2 text-sm transition-colors lg:px-3.5 ${active === link.id ? 'bg-white/10 text-paper' : 'text-muted hover:bg-white/5 hover:text-paper'}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" onClick={navigate('contact')} className="btn btn-primary justify-self-end max-md:hidden">
          Let's Talk <Icon name="arrow" />
        </a>
        <button ref={toggle} type="button" className="grid size-11 place-items-center rounded-full border border-white/12 md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} className="size-5" />
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="glass panel-in mt-2 rounded-3xl p-3 md:hidden" style={{ background: 'rgb(18 18 22 / 0.96)' }}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={navigate(link.id)} aria-current={active === link.id ? 'location' : undefined} className={`block rounded-2xl px-4 py-3.5 text-lg ${active === link.id ? 'bg-white/10' : 'text-muted'}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={navigate('contact')} className="btn btn-primary mt-2 w-full">
            Let's Talk <Icon name="arrow" />
          </a>
        </div>
      )}
    </header>
  )
}
