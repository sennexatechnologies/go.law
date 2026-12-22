import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AREAS, FIRM } from '../data'
import { Arrow } from './ui'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="G.A. Okumu & Company Advocates, home" className="inline-flex shrink-0 items-center">
      <img
        src={light ? '/gao-logo-light.png' : '/gao-logo.png'}
        alt="G.A. Okumu & Co. Advocates"
        width="404"
        height="205"
        className="block h-auto w-[124px] sm:w-[150px] max-h-[68px] object-contain"
      />
    </Link>
  )
}

const links = [
  { to: '/about', label: 'The Firm' },
  { to: '/people', label: 'Our People' },
  { to: '/insights', label: 'Insights' },
]

function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const timer = useRef<number>(0)
  const home = pathname === '/'
  const dark = home && !scrolled && !mobile

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setMega(false); setMobile(false) }, [pathname])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(false); setMobile(false) } }
    window.addEventListener('keydown', k)
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => window.removeEventListener('keydown', k)
  }, [mobile])

  const open = () => { clearTimeout(timer.current); setMega(true) }
  const close = () => { timer.current = window.setTimeout(() => setMega(false), 140) }
  const solid = !dark || mega
  const areaActive = pathname.startsWith('/practice-areas')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-ivory/95 backdrop-blur text-ink border-b border-line' : 'bg-transparent text-ivory border-b border-transparent'
      } ${scrolled ? 'py-3' : 'py-5'}`}
    >
      <div className="wrap flex items-center justify-between gap-8">
        <Logo light={!solid} />
        <nav aria-label="Main" className="hidden lg:flex items-center gap-10 text-[0.82rem] font-medium tracking-wide">
          <NavLink to="/about" className="navlink">The Firm</NavLink>
          <NavLink to="/people" className="navlink">Our People</NavLink>
          <div onMouseEnter={open} onMouseLeave={close} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMega(false) }}>
            <button
              aria-expanded={mega}
              aria-controls="mega"
              aria-current={areaActive ? 'page' : undefined}
              onClick={() => setMega((m) => !m)}
              className="navlink inline-flex items-center gap-2"
            >
              Practice Areas
              <svg aria-hidden viewBox="0 0 10 6" className={`w-2.5 transition-transform ${mega ? 'rotate-180' : ''}`} fill="none" stroke="currentColor"><path d="M1 1l4 4 4-4" /></svg>
            </button>
            <div
              id="mega"
              hidden={!mega}
              className="absolute left-0 right-0 top-full bg-ivory text-ink border-b border-line shadow-[0_30px_60px_-30px_rgba(17,27,39,.35)]"
            >
              <div className="wrap grid grid-cols-[1fr_2fr] gap-16 py-12">
                <div>
                  <p className="label text-brass">Practice areas</p>
                  <p className="font-serif text-3xl mt-4 leading-tight">Find help by the concern that brings you here.</p>
                  <Link to="/practice-areas" className="ulink inline-flex items-center gap-2 mt-6 text-sm font-semibold">All practice areas <Arrow /></Link>
                </div>
                <ul className="grid grid-cols-2 gap-x-10">
                  {AREAS.map((a) => (
                    <li key={a.slug} className="border-t border-line">
                      <Link to={`/practice-areas/${a.slug}`} className="group block py-4">
                        <span className="font-serif text-2xl group-hover:text-brass transition-colors">{a.name}</span>
                        <span className="block text-sm text-stone">{a.concern}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <NavLink to="/insights" className="navlink">Insights</NavLink>
          <NavLink to="/contact" className={`inline-flex items-center min-h-11 px-6 border text-[0.74rem] font-semibold tracking-[0.14em] uppercase transition-colors ${solid ? 'border-ink hover:bg-ink hover:text-ivory' : 'border-ivory/60 hover:bg-ivory hover:text-ink'}`}>Contact</NavLink>
        </nav>
        <button
          className="lg:hidden min-h-11 min-w-11 grid place-items-center"
          aria-label={mobile ? 'Close menu' : 'Open menu'}
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          onClick={() => setMobile((m) => !m)}
        >
          <span aria-hidden className="relative block w-7 h-4">
            <span className={`absolute left-0 right-0 h-px bg-current transition-all ${mobile ? 'top-2 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 right-0 top-2 h-px bg-current transition-opacity ${mobile ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 right-0 h-px bg-current transition-all ${mobile ? 'top-2 -rotate-45' : 'top-4'}`} />
          </span>
        </button>
      </div>
      {mobile && (
        <div id="mobile-menu" className="lg:hidden fixed inset-0 top-[69px] bg-ink text-ivory overflow-y-auto px-6 pb-12 pt-8">
          <ul className="font-serif text-4xl divide-y divide-ivory/10">
            {[{ to: '/about', label: 'The Firm' }, { to: '/people', label: 'Our People' }, { to: '/practice-areas', label: 'Practice Areas' }, ...links.slice(2), { to: '/contact', label: 'Contact' }].map((l) => (
              <li key={l.to}><NavLink to={l.to} className="block py-4">{l.label}</NavLink></li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-1 text-ivory/70">
            {AREAS.map((a) => <li key={a.slug}><Link className="block py-2" to={`/practice-areas/${a.slug}`}>{a.name}</Link></li>)}
          </ul>
          <a href="tel:+254722829168" className="mt-8 inline-flex items-center min-h-12 px-6 bg-champagne text-ink label">Call +254 722 829 168</a>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-ivory/75">
      <div className="wrap py-20 grid gap-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div className="text-ivory">
          <Logo light />
          <p className="mt-6 max-w-xs text-sm text-ivory/65">{FIRM.tagline}. A Mombasa practice advising individuals, families and businesses across Kenya.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="label text-champagne font-sans">The firm</h2>
          <ul className="mt-5 grid gap-2 text-sm">
            {[['/about', 'About the firm'], ['/people', 'Our people'], ['/insights', 'Insights'], ['/contact', 'Contact']].map(([t, l]) => <li key={t}><Link className="ulink" to={t}>{l}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Practice areas">
          <h2 className="label text-champagne font-sans">Practice areas</h2>
          <ul className="mt-5 grid gap-2 text-sm">
            {AREAS.map((a) => <li key={a.slug}><Link className="ulink" to={`/practice-areas/${a.slug}`}>{a.name}</Link></li>)}
          </ul>
        </nav>
        <address className="not-italic text-sm">
          <h2 className="label text-champagne font-sans">Office</h2>
          <p className="mt-5">{FIRM.address.map((l) => <span key={l} className="block">{l}</span>)}</p>
          <p className="mt-4">{FIRM.phones.map((p) => <a key={p.href} href={p.href} className="ulink block py-1">{p.label}</a>)}</p>
          <a href={`mailto:${FIRM.email}`} className="ulink block break-all">{FIRM.email}</a>
          <p className="mt-4 text-ivory/55">{FIRM.hours}</p>
        </address>
      </div>
      <div className="border-t border-ivory/10">
        <div className="wrap py-6 flex flex-wrap gap-x-8 gap-y-2 justify-between text-xs text-ivory/55">
          <p>&copy; {new Date().getFullYear()} {FIRM.name}. All rights reserved.</p>
          <p className="flex gap-6"><Link className="ulink" to="/privacy">Privacy policy</Link><Link className="ulink" to="/legal-notice">Legal notice</Link></p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-champagne focus:text-ink focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
