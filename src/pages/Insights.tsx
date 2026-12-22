import { Button, CtaBand, Eyebrow, PageHeader, Reveal, usePageMeta } from '../components/ui'

const TOPICS = [
  ['Legal explainers', 'Plain-language guides to everyday legal processes in Kenya.'],
  ['Legislative updates', 'What changes in Kenyan statute and regulation mean in practice.'],
  ['Judicial decisions', 'Commentary on significant decisions of the Kenyan courts.'],
  ['Commercial commentary', 'Perspectives for business owners, lenders and investors.'],
  ['Firm announcements', 'News from G.A. Okumu & Company Advocates.'],
]

export default function Insights() {
  usePageMeta('Legal Insights | G.A. Okumu & Company Advocates', 'Legal explainers and commentary on Kenyan law from G.A. Okumu & Company Advocates, Mombasa.')
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={<>Legal thinking, <em className="text-brass font-normal">plainly put.</em></>}
        lead="Our publication is in preparation. We will publish only commentary that an advocate of the firm has written and reviewed."
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Insights' }]}
      />
      <section className="py-24 md:py-28">
        <div className="wrap grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Eyebrow>What to expect</Eyebrow>
            <h2 className="t-section mt-6">Five kinds of writing.</h2>
          </div>
          <ul className="md:col-span-8 border-t border-line">
            {TOPICS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 60}>
                <li className="grid sm:grid-cols-[1fr_1.4fr] gap-2 sm:gap-8 py-7 border-b border-line">
                  <h3 className="font-serif text-3xl">{t}</h3>
                  <p className="text-stone">{d}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-white border-y border-line py-16">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-stone">Have a question you would like us to address? Send it through the enquiry form and we will consider it for a future article.</p>
          <Button to="/contact" variant="line">Suggest a topic</Button>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
