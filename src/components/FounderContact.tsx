import { useEffect, useRef, useState, type FormEvent } from 'react'
import { audit, bookingUrl, founder } from '../content'
import { isWorkEmail, submitQuoteAudit } from '../lib/submitQuoteAudit'

type FieldErrors = {
  name?: string
  company?: string
  email?: string
  salesReps?: string
}

const fieldOrder = ['name', 'company', 'email', 'salesReps'] as const

export function FounderContact() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [salesReps, setSalesReps] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (honeypot) {
      setStatus('success')
      return
    }

    const nextErrors: FieldErrors = {}
    if (!name.trim()) nextErrors.name = 'Enter your name.'
    if (!company.trim()) nextErrors.company = 'Enter your company.'
    if (!email.trim()) nextErrors.email = 'Enter a work email.'
    else if (!isWorkEmail(email.trim())) nextErrors.email = 'Enter a valid work email.'
    if (salesReps.trim() && !/^\d{1,3}$/.test(salesReps.trim())) {
      nextErrors.salesReps = 'Use a whole number, or leave this blank.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      window.requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    setStatus('submitting')
    const result = await submitQuoteAudit({
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      salesReps: salesReps.trim(),
      botField: honeypot,
    })

    setStatus(result.ok ? 'success' : 'error')
  }

  const errorEntries = fieldOrder.flatMap((field) => {
    const message = errors[field]
    return message ? [{ field, message }] : []
  })

  return (
    <section className="section section-dark" id={audit.id}>
      <div className="wrap founder-layout">
        <div className="founder-copy">
          <p className="eyebrow eyebrow-on-dark">{founder.eyebrow}</p>
          <h2>{founder.heading}</h2>
          <blockquote>
            <p>{founder.quote}</p>
            <footer>
              <strong>{founder.name}</strong>
              <span>{founder.role}</span>
            </footer>
          </blockquote>
        </div>

        <div className="audit-card" id="audit-form">
          <p className="eyebrow">{audit.eyebrow}</p>
          <h2>{audit.heading}</h2>
          <p className="section-intro">{audit.intro}</p>

          {status === 'success' ? (
            <div className="form-success" role="status" tabIndex={-1} ref={successRef}>
              <h3>{audit.successTitle}</h3>
              <p>{audit.successBody}</p>
            </div>
          ) : (
            <form className="audit-form" onSubmit={onSubmit} noValidate>
              {errorEntries.length > 0 ? (
                <div
                  className="error-summary"
                  ref={summaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="audit-error-title"
                >
                  <p id="audit-error-title">{audit.errorSummary}</p>
                  <ul>
                    {errorEntries.map((entry) => (
                      <li key={entry.field}>
                        <a href={`#field-${entry.field}`}>{entry.message}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <label htmlFor="field-name">
                <span>
                  {audit.fields.name}{' '}
                  <span className="required-mark" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only">{audit.requiredLabel}</span>
                </span>
                <input
                  id="field-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  aria-required="true"
                />
                {errors.name ? (
                  <span className="field-error" id="error-name">
                    {errors.name}
                  </span>
                ) : null}
              </label>

              <label htmlFor="field-company">
                <span>
                  {audit.fields.company}{' '}
                  <span className="required-mark" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only">{audit.requiredLabel}</span>
                </span>
                <input
                  id="field-company"
                  name="company"
                  autoComplete="organization"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  aria-invalid={Boolean(errors.company)}
                  aria-describedby={errors.company ? 'error-company' : undefined}
                  aria-required="true"
                />
                {errors.company ? (
                  <span className="field-error" id="error-company">
                    {errors.company}
                  </span>
                ) : null}
              </label>

              <label htmlFor="field-email">
                <span>
                  {audit.fields.email}{' '}
                  <span className="required-mark" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only">{audit.requiredLabel}</span>
                </span>
                <input
                  id="field-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  aria-required="true"
                />
                {errors.email ? (
                  <span className="field-error" id="error-email">
                    {errors.email}
                  </span>
                ) : null}
              </label>

              <label htmlFor="field-salesReps">
                <span className="label-row">
                  {audit.fields.reps}
                  <span className="optional">{audit.fields.repsOptional}</span>
                </span>
                <input
                  id="field-salesReps"
                  name="salesReps"
                  inputMode="numeric"
                  value={salesReps}
                  onChange={(event) => setSalesReps(event.target.value)}
                  aria-invalid={Boolean(errors.salesReps)}
                  aria-describedby={errors.salesReps ? 'error-salesReps' : undefined}
                />
                {errors.salesReps ? (
                  <span className="field-error" id="error-salesReps">
                    {errors.salesReps}
                  </span>
                ) : null}
              </label>

              <label className="hp" aria-hidden="true">
                Company website
                <input
                  name="bot-field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </label>

              {status === 'error' ? (
                <p className="form-error" role="alert">
                  {audit.errorBody}
                </p>
              ) : null}

              <button className="btn btn-primary btn-block" type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? audit.submitting : audit.submit}
              </button>
            </form>
          )}

          {bookingUrl.startsWith('http') ? (
            <p className="booking-line">
              <a href={bookingUrl} target="_blank" rel="noreferrer">
                {audit.bookingLabel}
              </a>
            </p>
          ) : null}
          <p className="privacy-line">{audit.privacy}</p>
        </div>
      </div>
    </section>
  )
}
