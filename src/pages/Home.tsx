import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AREAS, PRINCIPLES } from '../data'
import { Arrow, Button, CtaBand, Eyebrow, Reveal, usePageMeta } from '../components/ui'

export default function Home() {
  usePageMeta(
    'G.A. Okumu & Company Advocates | Law Firm in Mombasa, Kenya',
    'Advocates, Commissioners for Oaths and Notaries Public in Mombasa. Family, property, corporate, banking, civil and immigration law at TSS Building, Nkrumah Road.',
  )
  const [active, setActive] = useState(0)
  const a = AREAS[active]

  return (
    <>
      {/* Hero */}
      <section className="relative bg-ink text-ivory overflow-hidden">
        <div className="wrap grid lg:grid-cols-12 min-h-[100svh] pt-32 pb-16 lg:pt-0 lg:pb-0 gap-10">
          <div className="lg:col-span-7 flex flex-col justify-center lg:py-40">
            <Eyebrow light>Advocates &middot; Commissioners for Oaths &middot; Notaries Public</Eyebrow>
            <h1 className="t-hero mt-8">
              Clarity in complexity.<br />
              <em className="text-champagne font-normal">Counsel with purpose.</em>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-ivory/75">
              G.A. Okumu &amp; Company Advocates advises individuals, families and businesses from Mombasa, turning Kenya’s legal framework into a clear course of action you can follow.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/practice-areas" variant="light">Explore our expertise</Button>
              <Button to="/contact" variant="ghost">Contact the firm</Button>
            </div>
          </div>
          <div className="lg:col-span-5 relative min-h-[420px] lg:min-h-0">
            <div className="absolute inset-0 lg:left-0 lg:-right-[calc((100vw-1280px)/2+3rem)] lg:top-28 lg:bottom-0 overflow-hidden">
              <img src="/hero-tower.jpg" alt="Sunlit office tower on the Mombasa coast with palms at dusk" className="w-full h-full object-cover" fetchPriority="high" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
            <p className="absolute bottom-6 left-6 label text-ivory/90 hidden sm:block">Mombasa, Kenya</p>
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <section aria-label="The firm at a glance" className="bg-charcoal text-ivory">
        <dl className="wrap grid grid-cols-2 md:grid-cols-4 gap-px">
          {[['6', 'Practice areas'], ['Mombasa', 'TSS Building, Nkrumah Road'], ['Mon – Fri', '8:00 am to 5:00 pm'], ['Notary', 'Commissioner for Oaths']].map(([k, v]) => (
            <div key={k} className="py-7 pr-4">
              <dt className="font-serif text-3xl md:text-4xl">{k}</dt>
              <dd className="label text-ivory/60 mt-1 !text-[0.65rem]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* The firm */}
      <section className="py-24 md:py-36">
        <div className="wrap grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <Eyebrow>The firm</Eyebrow>
            <h2 className="t-section mt-6">Legal expertise should be evident before the first conversation.</h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7 md:pt-14" delay={120}>
            <p className="text-lg">We are a Mombasa practice built on integrity, professionalism and diligence. Our work spans disputes, transactions, property and advisory matters for private clients, local businesses and institutions.</p>
            <p className="mt-6 text-stone">We do not simply explain the law. We apply it to your circumstances and give you a considered, practical strategy, with a candid view of the risks. Everything you tell us is protected by advocate-client confidentiality from the moment you reach out.</p>
            <Link to="/about" className="ulink inline-flex items-center gap-3 mt-8 font-semibold text-sm">Learn more about the firm <Arrow /></Link>
          </Reveal>
        </div>
      </section>

      {/* Practice areas - interactive */}
      <section className="bg-white py-24 md:py-32 border-y border-line">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <Eyebrow>Legal expertise</Eyebrow>
              <h2 className="t-section mt-6 max-w-2xl">Start with the concern that brought you here.</h2>
            </div>
            <Link to="/practice-areas" className="ulink inline-flex items-center gap-3 font-semibold text-sm">All practice areas <Arrow /></Link>
          </Reveal>
          <div className="grid lg:grid-cols-12 gap-12">
            <ul className="lg:col-span-7" onMouseLeave={() => {}}>
              {AREAS.map((x, i) => (
                <li key={x.slug} className="border-t border-line last:border-b">
                  <Link
                    to={`/practice-areas/${x.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 md:py-7"
                  >
                    <span className="label text-brass">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className={`block font-serif text-3xl md:text-[2.4rem] leading-none transition-all duration-300 ${active === i ? 'translate-x-2 text-ink' : 'text-ink/80'}`}>{x.name}</span>
                      <span className="block mt-2 text-sm text-stone">{x.concern}</span>
                    </span>
                    <Arrow className={`transition-all duration-300 ${active === i ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
                  </Link>
                </li>
              ))}
            </ul>
            <aside aria-live="polite" className="lg:col-span-5 hidden lg:block">
              <div className="sticky top-32 bg-ink text-ivory p-10">
                <p className="label text-champagne">{a.name}</p>
                <p className="font-serif text-3xl mt-4 leading-snug">{a.summary}</p>
                <ul className="mt-8 grid gap-3 text-sm text-ivory/75">
                  {a.services.slice(0, 4).map((s) => (
                    <li key={s.title} className="flex gap-3"><span aria-hidden className="mt-2.5 h-px w-4 bg-champagne shrink-0" />{s.title}</li>
                  ))}
                </ul>
                <Link to={`/practice-areas/${a.slug}`} className="ulink inline-flex items-center gap-3 mt-10 text-sm font-semibold">Read about {a.name.toLowerCase()} <Arrow /></Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* People */}
      <section className="py-24 md:py-36">
        <div className="wrap grid md:grid-cols-12 gap-12 items-center">
          <Reveal className="md:col-span-6 order-2 md:order-1">
            <Eyebrow>Meet the people</Eyebrow>
            <h2 className="t-section mt-6">A practice defined by the advocates behind it.</h2>
            <p className="mt-6 max-w-lg text-stone">Choosing an advocate is a personal decision. Our people pages are being prepared to introduce each member of the firm, with their qualifications, areas of practice and professional background.</p>
            <div className="mt-8"><Button to="/people" variant="line">Meet our advocates</Button></div>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8 order-1 md:order-2" delay={100}>
            <div className="aspect-[4/5] bg-gradient-to-b from-line to-[#d8d2c4] relative grid place-items-center">
              <div className="text-center px-8">
                <span aria-hidden className="font-serif text-8xl text-ink/15">GO</span>
                <p className="label text-stone mt-2">Portrait to be supplied by the firm</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-ink text-ivory py-24 md:py-32">
        <div className="wrap">
          <Reveal>
            <Eyebrow light>How we work</Eyebrow>
            <h2 className="t-section mt-6 max-w-3xl">Four steps from your first question to a clear course of action.</h2>
          </Reveal>
          <ol className="mt-16 grid md:grid-cols-4 gap-px bg-ivory/10">
            {PRINCIPLES.map((p, i) => (
              <li key={p.n} className="bg-ink p-0 md:pr-8 py-8">
                <Reveal delay={i * 90}>
                  <span className="font-serif text-5xl text-champagne">{p.n}</span>
                  <h3 className="font-serif text-3xl mt-4">{p.t}</h3>
                  <p className="mt-3 text-sm text-ivory/70">{p.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why */}
      <section className="py-24 md:py-36">
        <div className="wrap grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-4">
            <Eyebrow>Why G.A. Okumu</Eyebrow>
            <h2 className="t-section mt-6">What you can expect of us.</h2>
          </Reveal>
          <div className="md:col-span-7 md:col-start-6 divide-y divide-line border-y border-line">
            {[
              ['Advice that applies to you', 'We work from your facts and give you an actionable view, not a general lecture on the law.'],
              ['Coastal knowledge, national scope', 'Based in Mombasa, we advise with an understanding of the local market and of Kenya’s national regulatory framework.'],
              ['Confidentiality as a standard', 'Advocate-client confidentiality applies to every consultation and every document you entrust to us.'],
              ['Resolution first, litigation when needed', 'We look for negotiated and mediated solutions where they serve you, and prepare fully when a court must decide.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 70}>
                <div className="py-8 grid sm:grid-cols-[1fr_1.4fr] gap-3 sm:gap-8">
                  <h3 className="font-serif text-2xl">{t}</h3>
                  <p className="text-stone">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Insights teaser */}
      <section className="bg-white border-y border-line py-20">
        <div className="wrap grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <Reveal>
            <Eyebrow>Legal insights</Eyebrow>
            <h2 className="t-sub mt-5 max-w-xl">Plain-language guidance on Kenyan law, from the advocates who practise it.</h2>
          </Reveal>
          <div className="md:text-right"><Button to="/insights" variant="line">Visit insights</Button></div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
