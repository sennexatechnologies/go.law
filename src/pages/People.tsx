import { Link } from 'react-router-dom'
import { CtaBand, Eyebrow, PageHeader, Reveal, usePageMeta } from '../components/ui'

export default function People() {
  usePageMeta('Our People | G.A. Okumu & Company Advocates', 'The advocates of G.A. Okumu & Company Advocates, Mombasa. Profiles, qualifications and areas of practice.')
  return (
    <>
      <PageHeader
        eyebrow="Our people"
        title={<>The advocates behind <em className="text-brass font-normal">the work.</em></>}
        lead="Every matter is handled by a person you can name and speak to. Individual profiles will appear here as the firm approves them."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Our people' }]}
      />
      <section className="py-24 md:py-28">
        <div className="wrap grid md:grid-cols-12 gap-12 items-start">
          <Reveal className="md:col-span-5">
            <div className="aspect-[4/5] bg-gradient-to-b from-line to-[#d8d2c4] grid place-items-center">
              <div className="text-center px-6">
                <span aria-hidden className="font-serif text-8xl text-ink/15">GO</span>
                <p className="label text-stone mt-2">Portrait to be supplied</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="md:col-span-7" delay={100}>
            <Eyebrow>Principal profile</Eyebrow>
            <h2 className="t-section mt-6">Name and designation to be confirmed</h2>
            <p className="mt-6 text-stone max-w-xl">This space is reserved for the firm’s principal advocate. We do not publish names, credentials or admission details until the firm has confirmed them.</p>
            <dl className="mt-10 border-t border-line">
              {[
                ['Designation', 'To be confirmed by the firm'],
                ['Qualifications', 'To be confirmed by the firm'],
                ['Admission', 'To be confirmed by the firm'],
                ['Areas of practice', 'To be confirmed by the firm'],
                ['Biography', 'To be written with and approved by the advocate'],
              ].map(([k, v]) => (
                <div key={k} className="grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-6 py-4 border-b border-line">
                  <dt className="label text-brass self-center">{k}</dt>
                  <dd className="text-stone">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-sm">To speak with an advocate in the meantime, <Link to="/contact" className="underline underline-offset-4">make an enquiry</Link> or call <a className="underline underline-offset-4" href="tel:+254722829168">+254 722 829 168</a>.</p>
          </Reveal>
        </div>
      </section>
      <CtaBand title="Speak to an advocate" />
    </>
  )
}
