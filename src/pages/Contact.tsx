import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AREAS, FIRM } from '../data'
import { Button, PageHeader, usePageMeta } from '../components/ui'

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'topic' | 'consent', string>>

export default function Contact() {
  usePageMeta('Contact | G.A. Okumu & Company Advocates, Mombasa', 'Contact G.A. Okumu & Company Advocates at TSS Building, Nkrumah Road, Mombasa. Telephone, email and enquiry form.')
  const [params] = useSearchParams()
  const initial = AREAS.find((a) => a.slug === params.get('topic'))?.name ?? ''
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) ?? '').trim()
    const err: Errors = {}
    if (v('name').length < 2) err.name = 'Please enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(v('email'))) err.email = 'Please enter a valid email address.'
    if (v('phone') && !/^[+\d][\d\s-]{6,}$/.test(v('phone'))) err.phone = 'Please enter a valid telephone number.'
    if (!v('topic')) err.topic = 'Please choose the nature of your enquiry.'
    if (!f.get('consent')) err.consent = 'Please confirm that you have read the privacy policy.'
    setErrors(err)
    if (Object.keys(err).length) return
    if (v('website')) return // honeypot
    const body = `Name: ${v('name')}\nEmail: ${v('email')}\nTelephone: ${v('phone') || 'Not given'}\nPreferred contact: ${v('method')}\nNature of enquiry: ${v('topic')}\n\n${v('message')}`
    window.location.href = `mailto:${FIRM.email}?subject=${encodeURIComponent('Website enquiry: ' + v('topic'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = 'w-full bg-transparent border-0 border-b border-ink/30 focus:border-ink px-0 py-3 min-h-12 rounded-none outline-none transition-colors'
  const Err = ({ id, m }: { id: string; m?: string }) => (m ? <p id={id} role="alert" className="mt-1 text-sm text-[#a3341f]">{m}</p> : null)

  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Let us understand <em className="text-brass font-normal">your matter.</em></>} lead="Call, write or send a short enquiry. We respond during office hours." crumbs={[{ to: '/', label: 'Home' }, { label: 'Contact' }]} />
      <section className="py-20 md:py-28">
        <div className="wrap grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 grid gap-10 content-start">
            <div>
              <h2 className="label text-brass">Telephone</h2>
              {FIRM.phones.map((p) => <a key={p.href} href={p.href} className="block font-serif text-3xl py-1 hover:text-brass transition-colors">{p.label}</a>)}
            </div>
            <div>
              <h2 className="label text-brass">Email</h2>
              <a href={`mailto:${FIRM.email}`} className="block font-serif text-2xl sm:text-3xl py-1 break-all hover:text-brass transition-colors">{FIRM.email}</a>
            </div>
            <address className="not-italic">
              <h2 className="label text-brass">Office</h2>
              <p className="mt-2 text-lg">{FIRM.address.map((l) => <span key={l} className="block">{l}</span>)}</p>
              <p className="mt-3 text-stone">{FIRM.hours}</p>
              <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FIRM.mapQuery)}`} className="ulink inline-block mt-4 text-sm font-semibold">Get directions (opens Google Maps)</a>
            </address>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-white border border-line p-6 sm:p-10">
              <h2 className="font-serif text-4xl">Make an enquiry</h2>
              <p className="mt-3 text-sm text-stone">Please describe your matter in general terms only. Do not send confidential documents or sensitive personal information through this form.</p>
              {sent ? (
                <div role="status" className="mt-8 border-l-2 border-champagne pl-5">
                  <p className="font-serif text-2xl">Your email application should now be open.</p>
                  <p className="mt-2 text-stone">Press send there to deliver your enquiry. If nothing opened, write to <a className="underline" href={`mailto:${FIRM.email}`}>{FIRM.email}</a> or call us.</p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="mt-8 grid gap-7">
                  <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                  <div>
                    <label htmlFor="name" className="label text-stone">Full name</label>
                    <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="e-name" />
                    <Err id="e-name" m={errors.name} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-7">
                    <div>
                      <label htmlFor="email" className="label text-stone">Email address</label>
                      <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="e-email" />
                      <Err id="e-email" m={errors.email} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="label text-stone">Telephone (optional)</label>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby="e-phone" />
                      <Err id="e-phone" m={errors.phone} />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-7">
                    <div>
                      <label htmlFor="topic" className="label text-stone">Nature of enquiry</label>
                      <select id="topic" name="topic" defaultValue={initial} className={field} aria-invalid={!!errors.topic} aria-describedby="e-topic">
                        <option value="">Select</option>
                        {AREAS.map((a) => <option key={a.slug}>{a.name}</option>)}
                        <option>Commissioner for Oaths or notarial services</option>
                        <option>General enquiry</option>
                      </select>
                      <Err id="e-topic" m={errors.topic} />
                    </div>
                    <div>
                      <label htmlFor="method" className="label text-stone">Preferred contact</label>
                      <select id="method" name="method" className={field}><option>Telephone</option><option>Email</option></select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="label text-stone">Brief summary (optional)</label>
                    <textarea id="message" name="message" rows={4} className={field + ' resize-y'} />
                  </div>
                  <div>
                    <label className="flex gap-3 items-start text-sm">
                      <input type="checkbox" name="consent" className="mt-1 w-5 h-5 accent-ink shrink-0" aria-describedby="e-consent" />
                      <span>I have read the <a href="/privacy" className="underline">privacy policy</a> and consent to the firm using my details to respond to this enquiry.</span>
                    </label>
                    <Err id="e-consent" m={errors.consent} />
                  </div>
                  <p className="text-xs text-stone border-l-2 border-champagne pl-4">Sending an enquiry does not create an advocate-client relationship. A relationship arises only when the firm confirms that it has accepted your instructions.</p>
                  <div><Button type="submit">Send enquiry</Button></div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Map" className="border-t border-line">
        <iframe title="Map showing the office of G.A. Okumu & Co. Advocates in Mombasa" loading="lazy" className="w-full h-[380px] border-0 grayscale" src="https://maps.google.com/maps?q=GA%20Okumu%20%26%20Co.%20Advocates&t=m&z=17&output=embed" />
      </section>
    </>
  )
}
