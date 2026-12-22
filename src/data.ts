export const FIRM = {
  name: 'G.A. Okumu & Company Advocates',
  short: 'G.A. Okumu & Co.',
  tagline: 'Advocates, Commissioners for Oaths & Notaries Public',
  phones: [
    { label: '+254 722 829 168', href: 'tel:+254722829168' },
    { label: '+254 735 515 291', href: 'tel:+254735515291' },
  ],
  email: 'graceokumu2@gmail.com',
  address: ['5th Floor, TSS Building', 'Nkrumah Road, Mombasa', 'Kenya'],
  hours: 'Monday to Friday, 8:00 am to 5:00 pm. Closed at weekends.',
  mapQuery: 'GA Okumu & Co. Advocates Mombasa',
}

export type Area = {
  slug: string
  name: string
  concern: string
  intro: string
  summary: string
  services: { title: string; text: string }[]
  approach: string[]
}

export const AREAS: Area[] = [
  {
    slug: 'family-law',
    name: 'Family Law',
    concern: 'Separation, children, marriage and guardianship',
    summary: 'Confidential support through divorce, custody, maintenance, adoption and protection.',
    intro:
      'Family matters are personal and often urgent. We aim to give you a steady, practical understanding of your position, to resolve disputes through negotiation and mediation where that serves you, and to represent you firmly in court when it does not.',
    services: [
      { title: 'Divorce and judicial separation', text: 'Dissolving a marriage contracted under civil, customary, Christian or Hindu law, with attention to dignity and process.' },
      { title: 'Child custody, maintenance and support', text: 'Co-parenting arrangements and maintenance orders that put the child’s welfare first.' },
      { title: 'Matrimonial property', text: 'Establishing and dividing the assets, land and businesses acquired during a marriage.' },
      { title: 'Adoption and foster care placement', text: 'Guiding prospective parents through the screening and court process.' },
      { title: 'Guardianship and wardship', text: 'Securing legal authority for minors and vulnerable relatives who cannot care for themselves.' },
      { title: 'Restraining orders and domestic protection', text: 'Urgent applications for protective orders where safety is at risk.' },
    ],
    approach: ['Child-centred strategy that limits conflict', 'Strict discretion in every consultation and filing', 'Mediation and other alternative dispute resolution where appropriate'],
  },
  {
    slug: 'property-law',
    name: 'Property Law',
    concern: 'Buying, selling, leasing and financing land',
    summary: 'Due diligence, conveyancing, leases and property financing documentation.',
    intro:
      'Property transactions in Kenya reward rigour. We examine the title before you commit, manage each step of the transfer, and document the transaction so that the risks are understood in advance.',
    services: [
      { title: 'Property due diligence', text: 'Official searches, historical tracking and verification of the validity of title.' },
      { title: 'Conveyancing and transfers', text: 'Managing the transfer end to end, including stamp duty and registration of title.' },
      { title: 'Commercial and residential leases', text: 'Tenancy agreements for landlords and institutional tenants.' },
      { title: 'Real estate financing', text: 'Reviewing bank charges, discharges and mortgage documentation.' },
    ],
    approach: ['Searches and verification before any money moves', 'Plain-language explanation of each document you sign', 'One point of contact through completion'],
  },
  {
    slug: 'corporate-law',
    name: 'Corporate Law',
    concern: 'Starting, structuring and running a business',
    summary: 'Incorporation, governance, commercial contracts, financing and intellectual property.',
    intro:
      'We act as external legal counsel to start-ups, small and medium enterprises and established companies on the coast and across Kenya, advising under the Companies Act and relevant county regulations at each stage of the business lifecycle.',
    services: [
      { title: 'Company incorporation and restructuring', text: 'Limited companies, sole proprietorships, foreign company branches and partnerships, with considered shareholding structures.' },
      { title: 'Governance and secretarial support', text: 'Statutory filings, annual general meetings, compliance reviews and statutory registers.' },
      { title: 'Commercial contracts and agreements', text: 'Drafting, reviewing and negotiating vendor contracts, NDAs, service level agreements and partnership deeds.' },
      { title: 'Business financing advisory', text: 'Corporate borrowing, capital injections, equity structures and shareholder agreements.' },
      { title: 'Intellectual property protection', text: 'Protecting brand assets, including trademark registration.' },
    ],
    approach: ['Anticipating regulatory change rather than reacting to it', 'Precise drafting that reduces future dispute', 'Advice shaped by the commercial reality of your business'],
  },
  {
    slug: 'banking-finance',
    name: 'Banking & Finance',
    concern: 'Lending, security and financial regulation',
    summary: 'Securities, credit facilities, recovery and banking disputes for lenders and borrowers.',
    intro:
      'Credit facilities and financial transactions demand regulatory compliance and careful structuring. We support commercial banks, microfinance institutions, corporate borrowers and private lenders, combining coastal market insight with knowledge of the national regulatory framework, including requirements set by the Central Bank of Kenya.',
    services: [
      { title: 'Securities, collateral and conveyancing', text: 'Preparing and perfecting charges over property, debentures, corporate guarantees, chattel mortgages and deeds of assignment.' },
      { title: 'Asset finance and credit facilities', text: 'Facility agreements, leasing, hire-purchase and conditional sale documentation.' },
      { title: 'Fintech and microfinance advisory', text: 'Navigating regulation, data protection and consumer protection for credit providers, SACCOs and digital platforms.' },
      { title: 'Debt restructuring and recovery', text: 'Recovery of non-performing loans, workout agreements and restructuring for distressed borrowers.' },
      { title: 'Banking litigation and dispute resolution', text: 'Representation in disputes arising from financial facilities and security.' },
    ],
    approach: ['Compliance considered at the outset of every facility', 'Security documents drafted to be enforceable', 'Recovery steps that are firm and legally sound'],
  },
  {
    slug: 'civil-law',
    name: 'Civil Law',
    concern: 'Disputes, claims and contested rights',
    summary: 'Contract disputes, tort claims, debt recovery, tenancy, defamation and constitutional petitions.',
    intro:
      'When a dispute cannot be settled by agreement, you need advocates who prepare carefully and argue clearly. We represent individuals, landlords, tenants and businesses across the full range of civil matters under Kenyan law.',
    services: [
      { title: 'Breach of contract and commercial disputes', text: 'Enforcing agreements and recovering damages for unfulfilled obligations.' },
      { title: 'Tort claims and negligence', text: 'Personal injury, medical and professional negligence, and product liability.' },
      { title: 'Debt recovery and asset tracing', text: 'Demand notices, execution orders and recovery of personal and commercial debts.' },
      { title: 'Landlord and tenant disputes', text: 'Eviction procedure, rent adjustments, lease enforcement and matters before the Rent Restriction Tribunal.' },
      { title: 'Defamation and reputation protection', text: 'Action on libel and slander, including injunctions and damages.' },
      { title: 'Constitutional and human rights petitions', text: 'Public interest litigation and challenges to administrative unfairness.' },
    ],
    approach: ['An honest early assessment of the strengths and risks of your case', 'Settlement explored where it serves your interests', 'Thorough preparation for the hearing'],
  },
  {
    slug: 'immigration-law',
    name: 'Immigration Law',
    concern: 'Permits, passes, residency and citizenship',
    summary: 'Work permits, special passes, residency, visas, compliance reviews and appeals.',
    intro:
      'Immigration delays disrupt businesses and families. We support corporate entities, investors, expatriates and families with early, well-prepared filings and clear guidance on changing requirements.',
    services: [
      { title: 'Work permits and corporate vetting', text: 'Class D (employment), Class G (investor) and other corporate work permits for expatriate staff and founders.' },
      { title: 'Special pass applications', text: 'Short-term work authorisation for consultants, technical experts and advisers.' },
      { title: 'Permanent residency and citizenship', text: 'Naturalisation, vetting and dual-citizenship registration processes.' },
      { title: 'Investor and business visas', text: 'Advice on regulatory structures, investment thresholds and visa pathways.' },
      { title: 'Dependant and student passes', text: 'Passes for spouses and children, and student passes for educational institutions.' },
      { title: 'Immigration compliance and audits', text: 'Reviewing foreign workforce files for alignment with labour and immigration law.' },
      { title: 'Appeals and administrative reviews', text: 'Representation before immigration authorities and tribunals after rejections or entry bars.' },
    ],
    approach: ['Timelines tracked and applications filed early', 'Current knowledge of local procedure and policy', 'Sensitive personal and corporate records handled in confidence'],
  },
]

export const getArea = (slug?: string) => AREAS.find((a) => a.slug === slug)

export const PRINCIPLES = [
  { n: '01', t: 'Understand', d: 'We begin by listening, so that the advice answers your actual circumstances rather than a generic version of them.' },
  { n: '02', t: 'Assess', d: 'We identify the legal issues, the documents that matter and the risks, and tell you plainly where you stand.' },
  { n: '03', t: 'Advise', d: 'We set out your options and a recommended course, with the likely steps and what each involves.' },
  { n: '04', t: 'Act', d: 'We negotiate, draft, file or appear for you, and keep you informed as the matter moves.' },
]
