import { useEffect, useState } from 'react'
import { ArrowDown, MapPin } from 'lucide-react'
import Header from './components/Header'
import Sculpture from './components/Sculpture'
import { Resume, Socials } from './components/Links'
import Work from './Work'
import Profile from './Profile'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit',
})

function Location() {
  const [time, setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 10000)
    return () => clearInterval(timer)
  }, [])
  return <span className="location"><MapPin size={16} /> Kolkata, India <span>·</span> {time} IST</span>
}

function Hero({ dark }: { dark: boolean }) {
  return <section className="hero wrap" aria-labelledby="name">
    <div className="hero-copy">
      <p className="eyebrow mono"><span /> Software Engineer</p>
      <h1 id="name">Subarna<br />Sutradhar<span>.</span></h1>
      <p className="intro">I build <strong>applied AI</strong> tools and <strong>enterprise software</strong> at Tata Consultancy Services.</p>
      <div className="actions">
        <a className="pill primary" href="#work">View work <ArrowDown /></a>
        <Resume />
      </div>
    </div>
    <div className="hero-meta"><Socials /><Location /></div>
    <Sculpture dark={dark} />
  </section>
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0d0f14' : '#fafbfc')
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Storage can be disabled. */ }
  }, [dark])

  useEffect(() => {
    // The browser may look for a URL fragment before React mounts the sections.
    const fragment = location.hash
    const target = document.getElementById(fragment.slice(1))
    if (target && !window.scrollY) {
      document.fonts.ready.then(() => {
        if (location.hash === fragment && !window.scrollY) target.scrollIntoView({ behavior: 'instant' })
      })
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered')
          observer.unobserve(entry.target)
        }
      }
    }, { rootMargin: '0px 0px -4%' })
    document.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return <>
    <a href="#top" className="skip">Skip to content</a>
    <Header dark={dark} toggle={() => setDark(!dark)} />
    <main id="top" tabIndex={-1}>
      <Hero dark={dark} />
      <Work />
      <Profile />
    </main>
  </>
}
