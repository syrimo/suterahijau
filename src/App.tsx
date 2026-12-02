import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import { Work, Research, Path, Contact, Footer } from './components/Sections'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
]

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const light = scrolled || menuOpen
  const ink = light ? 'text-ink' : 'text-white'
  const bar = light ? 'bg-ink' : 'bg-white'

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-300 ${
        light ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="px-6 md:px-12">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between">
        <a href="#" className={`text-sm font-semibold tracking-[0.14em] uppercase transition-colors ${ink}`}>
          Sutera Hijau
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm transition-opacity hover:opacity-100 ${ink} ${light ? 'opacity-70' : 'opacity-80'}`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`block h-[1.5px] w-5 transition-transform duration-300 ${bar} ${menuOpen ? 'translate-y-[3.75px] rotate-45' : ''}`} />
          <span className={`block h-[1.5px] w-5 transition-transform duration-300 ${bar} ${menuOpen ? '-translate-y-[3.75px] -rotate-45' : ''}`} />
        </button>
      </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-paper px-6 pb-6 pt-2 md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-line py-4 font-serif text-2xl text-ink last:border-b-0"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Research />
        <Path />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
