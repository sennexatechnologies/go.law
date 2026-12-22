import { Link, useParams } from 'react-router-dom'
import { AREAS, getArea } from '../data'
import { Arrow, Button, CtaBand, Eyebrow, PageHeader, Reveal, usePageMeta } from '../components/ui'
import NotFound from './NotFound'

export function PracticeIndex() {
  usePageMeta('Practice Areas | G.A. Okumu & Company Advocates', 'Family, property, corporate, banking and finance, civil and immigration law, advised from Mombasa.')
  return (
    <>
      <PageHeader
        eyebrow="Practice areas"
        title={<>Find the right counsel for <em className="text-brass font-normal">your concern.</em></>}
        lead="Six areas of practice, each described in terms of the problems it solves and the services we provide."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Practice areas' }]}
      />
      <section className="py-20 md:py-28">
        <div className="wrap">
          {AREAS.map((a, i) => (
            <Reveal key={a.slug}>
              <Link to={`/practice-areas/${a.slug}`} className="group grid md:grid-cols-[5rem_1.1fr_1.4fr_auto] gap-4 md:gap-10 py-10 border-t border-line last:border-b items-baseline">
                <span className="label text-brass">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="font-serif text-4xl md:text-5xl group-hover:text-brass transition-colors">{a.name}</h2>
                <p className="text-stone">{a.summary}</p>
                <Arrow className="hidden md:block w-6 h-6 transition-transform group-hover:translate-x-2" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-white border-y border-line py-16">
        <div className="wrap max-w-3xl">
          <Eyebrow>Formal documents</Eyebrow>
          <h2 className="t-sub mt-4">Commissioner for Oaths and Notary Public</h2>
          <p className="mt-4 text-stone">The firm is also available to commission affidavits and statutory declarations and to provide notarial services. Please call ahead so we can confirm what you need to bring.</p>
        </div>
      </section>
      <CtaBand title="Not sure which area applies?" text="Describe your situation in a few lines and we will direct you to the right advocate." />
    </>
  )
}

export function PracticeDetail() {
  const { slug } = useParams()
  const a = getArea(slug)
  usePageMeta(a ? `${a.name} in Mombasa | G.A. Okumu & Company Advocates` : 'Not found', a?.summary ?? '')
  if (!a) return <NotFound />
  const others = AREAS.filter((x) => x.slug !== a.slug).slice(0, 3)
  return (
    <>
      <PageHeader
        eyebrow={a.concern}
        title={a.name}
        lead={a.intro}
        crumbs={[{ to: '/', label: 'Home' }, { to: '/practice-areas', label: 'Practice areas' }, { label: a.name }]}
      />
      <section className="py-24 md:py-28">
        <div className="wrap grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-8">
            <Eyebrow>Services</Eyebrow>
            <h2 className="t-section mt-6">What we can help with</h2>
            <ul className="mt-12 border-t border-line">
              {a.services.map((s, i) => (
                <li key={s.title} className="grid sm:grid-cols-[4rem_1fr] gap-2 sm:gap-6 py-7 border-b border-line">
                  <span className="label text-brass pt-2">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-serif text-3xl">{s.title}</h3>
                    <p className="mt-2 text-stone">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 bg-ink text-ivory p-9">
              <p className="label text-champagne">Our approach</p>
              <ul className="mt-6 grid gap-4">
                {a.approach.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-4 bg-champagne shrink-0" />{x}</li>)}
              </ul>
              <div className="mt-9 grid gap-3">
                <Button to={`/contact?topic=${a.slug}`} variant="light">Discuss a {a.name.toLowerCase()} matter</Button>
                <a href="tel:+254722829168" className="ulink text-sm justify-self-start">or call +254 722 829 168</a>
              </div>
              <p className="mt-8 pt-6 border-t border-ivory/15 text-xs text-ivory/55">Responsible advocate: to be confirmed by the firm.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="bg-white border-y border-line py-20">
        <div className="wrap">
          <h2 className="label text-brass">Other practice areas</h2>
          <ul className="mt-8 grid md:grid-cols-3 gap-8">
            {others.map((o) => (
              <li key={o.slug}><Link to={`/practice-areas/${o.slug}`} className="group block"><span className="font-serif text-3xl group-hover:text-brass transition-colors">{o.name}</span><span className="block mt-2 text-sm text-stone">{o.summary}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <p className="wrap py-10 text-xs text-stone max-w-4xl">This page is general information, not legal advice. Please speak to an advocate about your own circumstances.</p>
    </>
  )
}
