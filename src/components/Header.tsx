import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const navigation = [
  ['top', 'Home'], ['work', 'Work'], ['experience', 'Experience'],
  ['about', 'About'], ['credentials', 'Credentials'],
]

export function Monogram() {
  return <a href="#top" className="monogram" aria-label="SS. — Subarna Sutradhar home">SS<span>.</span></a>
}

export default function Header({ dark, toggle }: { dark: boolean, toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = [...navigation.map(([id]) => id), 'contact']
      .map(id => document.getElementById(id)!)
    const check = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      const progress = height > 0 ? window.scrollY / height : 0
      header.current?.style.setProperty('--progress', String(progress))
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= innerHeight * .32)
      setActive(progress > .995 ? 'contact' : current.at(-1)?.id || 'top')
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    const close = () => setOpen(false)
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return <header ref={header} className="header" onClick={event => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false)
  }}>
    <div className="wrap bar">
      <Monogram />
      <div className="utilities">
        <button className="icon-button" aria-label={dark ? 'Use light theme' : 'Use dark theme'} onClick={toggle}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <a className="pill talk" href="#contact">Let’s talk <ArrowUpRight /></a>
        <button className="icon-button menu" ref={trigger} aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Primary">
        {navigation.map(([id, label]) =>
          <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined}>{label}</a>
        )}
      </nav>
    </div>
  </header>
}
