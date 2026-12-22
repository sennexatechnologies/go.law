import { FIRM } from '../data'
import { PageHeader, usePageMeta } from '../components/ui'
import type { ReactNode } from 'react'

function Doc({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  usePageMeta(`${title} | G.A. Okumu & Company Advocates`, meta)
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} crumbs={[{ to: '/', label: 'Home' }, { label: title }]} />
      <article className="wrap py-16 md:py-24"><div className="max-w-2xl grid gap-5 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:mt-8 [&_a]:underline [&_a]:underline-offset-4">{children}
        <p className="mt-8 text-sm text-stone border-t border-line pt-6">Draft text for review. The firm should have this document approved before publication.</p>
      </div></article>
    </>
  )
}

export function Privacy() {
  return (
    <Doc title="Privacy policy" meta="How G.A. Okumu & Company Advocates collects and uses personal data submitted through this website.">
      <p>{FIRM.name} respects your privacy and processes personal data in line with the Data Protection Act, 2019 of Kenya.</p>
      <h2>What we collect</h2>
      <p>When you make an enquiry we ask for your name, email address, an optional telephone number, the general nature of your enquiry and your preferred contact method.</p>
      <h2>How we use it</h2>
      <p>We use these details only to respond to your enquiry and, if you instruct us, to open a matter. We do not sell personal data or use it for unrelated marketing.</p>
      <h2>Please do not send sensitive information</h2>
      <p>Do not send confidential documents or sensitive personal data through the website form. We will tell you how to share these securely once we have spoken.</p>
      <h2>Your rights</h2>
      <p>You may ask to access, correct or delete your personal data, or object to its processing, by writing to <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>.</p>
      <h2>Cookies and analytics</h2>
      <p>This website does not currently set advertising cookies. If analytics are added, this policy will be updated first.</p>
    </Doc>
  )
}

export function LegalNotice() {
  return (
    <Doc title="Legal notice" meta="Legal notice and disclaimer for the website of G.A. Okumu & Company Advocates.">
      <p>This website is operated by {FIRM.name}, {FIRM.address.join(', ')}.</p>
      <h2>General information only</h2>
      <p>The content of this website is general information and is not legal advice. Laws change, and your circumstances are particular to you. Please consult an advocate before acting.</p>
      <h2>No advocate-client relationship</h2>
      <p>Visiting this website or sending an enquiry does not create an advocate-client relationship. That relationship begins only when the firm confirms in writing that it has accepted your instructions.</p>
      <h2>Professional conduct</h2>
      <p>The firm is committed to the Advocates Act and the professional rules governing advocates in Kenya, including their rules on advertising. This website does not offer testimonials or guarantee outcomes.</p>
      <h2>External links</h2>
      <p>We are not responsible for the content of third-party sites, including the map service used on our contact page.</p>
    </Doc>
  )
}
