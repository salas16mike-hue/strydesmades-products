/**
 * All marketing copy and outbound links live here.
 * Edit this file to iterate on wording. Layout components read from it.
 */

export const site = {
  name: 'Strydesmade',
  domain: 'strydesmade.com',
  product: 'PipelineIQ',
  founder: 'Mike Salas',
} as const

/**
 * Swap this for your Calendly (or other) booking URL when it is ready.
 * Leave it empty until then so the page does not offer a booking link that goes nowhere.
 */
export const bookingUrl = ''

export const nav = {
  how: { href: '#how-it-works', label: 'How it works' },
  diagnostic: { href: '#diagnostic', label: 'Sample diagnostic' },
  audit: { href: '#audit', label: 'Quote audit' },
} as const

export const hero = {
  eyebrow: 'For independent industrial and MRO distributors',
  headline: 'AI agents built for the counter, the order desk, and the territory.',
  headlineLead: 'AI agents built for the counter,',
  headlineRest: 'the order desk, and the territory.',
  subheadline:
    'Strydesmade builds and runs AI agents and revenue recovery for independent industrial distributors — taking over open-quote follow-up, lapsed account recovery, and order-desk busywork so your reps spend their time selling instead of typing, chasing, and searching.',
  primaryCta: { href: '#audit-form', label: 'Request a Quote Audit' },
  secondaryCta: { href: '#diagnostic', label: 'See Sample Diagnostic' },
} as const

export const handles = {
  id: 'handles',
  eyebrow: 'What Strydesmade handles',
  heading: 'Finished work on the quotes and accounts you already have.',
  intro: 'No new CRM for the branch to learn.',
  cards: [
    {
      index: '01',
      title: 'Open Quote Follow-Up',
      body: 'Flags stalled, expiring, and high-value open quotes automatically and drives rep follow-up before deals go cold.',
    },
    {
      index: '02',
      title: 'Lapsed Account Recovery',
      body: 'Spots repeat buyers who are overdue against their normal reorder cadence on core SKU categories.',
    },
    {
      index: '03',
      title: 'Order Desk & Prospecting Agents',
      body: 'Done-for-you agents that handle emailed POs, routine quote chasing, and outbound account discovery — finished work, not software to learn.',
    },
  ],
} as const

export const howItWorks = {
  id: 'how-it-works',
  eyebrow: 'How it works',
  heading: 'Zero 6-month IT project.',
  intro: 'Exports in. Traceable signals. Lift measured against a control group.',
  steps: [
    {
      step: 'Step 1',
      title: 'Read-only ERP exports',
      body: 'Historical orders and open quotes. No deep integration required.',
    },
    {
      step: 'Step 2',
      title: 'Deterministic, auditable signals',
      body: 'Every surfaced opportunity links directly to the exact source quote or order lines, calculation version, and reason code. No black-box AI guesses.',
    },
    {
      step: 'Step 3',
      title: 'Proven financial lift',
      body: 'Randomized control-group measurement shows real incremental orders, revenue, and gross profit.',
    },
  ],
} as const

export const diagnostic = {
  id: 'diagnostic',
  eyebrow: 'PipelineIQ sample diagnostic',
  heading: 'See why an opportunity was surfaced.',
  intro: 'Open a row to see the source quote or order behind the signal.',
  sampleLabel: 'Example Pilot Simulation Data',
  tabs: [
    { id: 'quotes' as const, label: 'Open Quote Recovery' },
    { id: 'lapsed' as const, label: 'Lapsed Reorder' },
  ],
  auditHeading: 'Why was this surfaced?',
  emptyAudit: 'Select a row to inspect the source lines, reason code, and calculation.',
  liftHeading: 'Control vs. PipelineIQ treatment',
  liftNote:
    'Conversion on the same opportunity type. Simulation only — not a customer result.',
} as const

export const founder = {
  eyebrow: 'From the founder',
  heading: 'Built for independent branches.',
  quote:
    'I built Strydesmade from firsthand experience working the counter at Fastenal and selling in industrial and MRO distribution. The work is designed for independent branches — the counter, the order desk, and a small outside sales team — not for Fortune 500 enterprise bloat.',
  name: 'Mike Salas',
  role: 'Founder, Strydesmade',
} as const

export const audit = {
  id: 'audit',
  eyebrow: 'Quote audit',
  heading: 'Request a Quote Audit.',
  intro: 'Tell us about the branch and we will follow up to schedule the quote audit.',
  bookingLabel: 'Book a 15-min call',
  fields: {
    name: 'Name',
    company: 'Company',
    email: 'Work email',
    reps: 'Approximate # of sales reps',
    repsOptional: 'Optional',
  },
  submit: 'Request a Quote Audit',
  submitting: 'Sending…',
  successTitle: 'Request received.',
  successBody:
    'Thank you. We will follow up at the work email you provided to schedule the quote audit.',
  errorBody: 'The request could not be sent. Try again.',
  errorSummary: 'Check the highlighted fields.',
  requiredLabel: 'Required',
  privacy:
    'Used only to respond to this request. No mailing list.',
} as const

export const footer = {
  blurb: 'AI agents and revenue recovery for independent industrial distributors.',
  copyright: `© ${new Date().getFullYear()} Strydesmade`,
} as const
