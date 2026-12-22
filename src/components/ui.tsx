import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    window.scrollTo(0, 0)
  }, [title, description])
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${on ? 'in' : ''} ${className}`}>{children}</div>
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden className={`w-4 h-4 ${className}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  )
}

type BtnProps = { to?: string; href?: string; children: ReactNode; variant?: 'solid' | 'line' | 'light' | 'ghost'; type?: 'button' | 'submit'; disabled?: boolean; onClick?: () => void }
export function Button({ to, href, children, variant = 'solid', type = 'button', disabled, onClick }: BtnProps) {
  const base = 'group inline-flex items-center gap-3 min-h-12 px-7 text-[0.8rem] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 disabled:opacity-60'
  const v = {
    solid: 'bg-ink text-ivory hover:bg-champagne hover:text-ink',
    light: 'bg-ivory text-ink hover:bg-champagne',
    line: 'border border-current hover:bg-ink hover:text-ivory hover:border-ink',
    ghost: 'border border-ivory/40 text-ivory hover:bg-ivory hover:text-ink',
  }[variant]
  const cls = `${base} ${v}`
  const inner = <>{children}<Arrow className="transition-transform duration-300 group-hover:translate-x-1" /></>
  if (to) return <Link to={to} className={cls}>{inner}</Link>
  if (href) return <a href={href} className={cls}>{inner}</a>
  return <button type={type} disabled={disabled} onClick={onClick} className={cls}>{inner}</button>
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`label flex items-center gap-4 ${light ? 'text-champagne' : 'text-brass'}`}>
      <span aria-hidden className="h-px w-10 bg-current" />{children}
    </p>
  )
}

export function PageHeader({ eyebrow, title, lead, crumbs }: { eyebrow: string; title: ReactNode; lead?: string; crumbs?: { to?: string; label: string }[] }) {
  return (
    <header className="bg-ivory pt-36 md:pt-44 pb-16 md:pb-24 border-b border-line">
      <div className="wrap">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="label text-stone mb-10 flex flex-wrap gap-2">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex gap-2">
                {c.to ? <Link to={c.to} className="ulink">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </span>
            ))}
          </nav>
        )}
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="t-page mt-6 max-w-4xl">{title}</h1>
        {lead && <p className="mt-8 max-w-2xl text-lg text-stone">{lead}</p>}
      </div>
    </header>
  )
}

export function CtaBand({ title = 'Discuss a legal matter', text = 'Tell us briefly what you need help with. An advocate will respond during office hours.' }: { title?: string; text?: string }) {
  return (
    <section className="bg-ink text-ivory py-20 md:py-28">
      <div className="wrap grid md:grid-cols-[1.4fr_1fr] gap-10 items-end">
        <div>
          <Eyebrow light>Begin a conversation</Eyebrow>
          <h2 className="t-section mt-6">{title}</h2>
          <p className="mt-6 max-w-xl text-ivory/70">{text}</p>
        </div>
        <div className="flex flex-wrap gap-4 md:justify-end">
          <Button to="/contact" variant="light">Make an enquiry</Button>
          <Button href="tel:+254722829168" variant="ghost">Call the firm</Button>
        </div>
      </div>
    </section>
  )
}
