import { PRINCIPLES } from '../data'
import { CtaBand, Eyebrow, PageHeader, Reveal, usePageMeta } from '../components/ui'

export default function About() {
  usePageMeta('About the Firm | G.A. Okumu & Company Advocates', 'A Mombasa law firm founded on integrity, professionalism and diligence, advising individuals, local businesses and institutions across Kenya.')
  return (
    <>
      <PageHeader
        eyebrow="The firm"
        title={<>Committed to legal excellence <em className="text-brass font-normal">and integrity.</em></>}
        lead="G.A. Okumu & Company Advocates is a Mombasa law firm, located at TSS Building on Nkrumah Road, advising individuals, local businesses and corporate institutions."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'The firm' }]}
      />
      <section className="py-24 md:py-32">
        <div className="wrap grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <img src="/desk.jpg" alt="A desk with bound law reports, a leather folio and a fountain pen in soft window light" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7 self-center" delay={100}>
            <Eyebrow>Our philosophy</Eyebrow>
            <h2 className="t-section mt-6">We apply the law to your situation.</h2>
            <p className="mt-6 text-lg">Our practice rests on integrity, professionalism and strict diligence. We help clients navigate Kenya’s legal landscape with confidence, whether that means resolving a civil or employment dispute or structuring a secure commercial transaction.</p>
            <p className="mt-5 text-stone">Our aim is a clear, actionable strategy and the best achievable outcome, reached through negotiation and mediation where that serves you and through robust representation where it does not.</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-ink text-ivory py-24">
        <div className="wrap grid md:grid-cols-3 gap-12">
          {[
            ['Qualified advocates', 'The firm is made up of licensed advocates, advising and appearing for clients across Kenya.'],
            ['Notarial and oaths services', 'We act as Commissioners for Oaths and Notaries Public, so that many formal requirements can be met in one place.'],
            ['Confidentiality', 'Every consultation is protected by advocate-client confidentiality, from your first message.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 90}>
              <span aria-hidden className="block h-px w-12 bg-champagne mb-6" />
              <h3 className="font-serif text-3xl">{t}</h3>
              <p className="mt-4 text-ivory/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="py-24 md:py-32">
        <div className="wrap">
          <Eyebrow>Professional approach</Eyebrow>
          <h2 className="t-section mt-6 max-w-2xl">How we engage with clients.</h2>
          <ol className="mt-14 border-t border-line">
            {PRINCIPLES.map((p) => (
              <li key={p.n} className="grid md:grid-cols-[6rem_1fr_1.6fr] gap-4 md:gap-8 py-8 border-b border-line">
                <span className="font-serif text-4xl text-brass">{p.n}</span>
                <h3 className="font-serif text-3xl">{p.t}</h3>
                <p className="text-stone">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Learn how we can help" />
    </>
  )
}
