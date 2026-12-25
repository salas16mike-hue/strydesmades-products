import { diagnostic, hero } from '../content'
import { formatUsd, quoteOpportunities } from '../data/sampleDiagnostic'

export function Hero() {
  const opportunity = quoteOpportunities[0]

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-on-dark">{hero.eyebrow}</p>
            <h1>
              {hero.headlineLead}
              <br className="hero-break" /> {hero.headlineRest}
            </h1>
            <p className="hero-sub">{hero.subheadline}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </a>
              <a className="btn btn-ghost" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <aside className="hero-preview" aria-label="Illustrative PipelineIQ opportunity preview">
            <div className="preview-top">
              <div>
                <p className="preview-kicker">PipelineIQ</p>
                <p className="preview-title">Opportunity brief</p>
              </div>
              <span className="preview-badge">SIMULATION</span>
            </div>

            <div className="preview-opportunity">
              <div className="preview-opportunity-top">
                <p className="preview-label">OPEN QUOTE RECOVERY</p>
                <span className="preview-signal">{opportunity.signal}</span>
              </div>
              <h2>{opportunity.account}</h2>
              <p className="preview-summary">{opportunity.summary}</p>
            </div>

            <div className="preview-metrics">
              <div>
                <span>EST. GROSS PROFIT</span>
                <strong>{formatUsd(opportunity.estimatedGrossProfit)}</strong>
              </div>
              <div>
                <span>SOURCE QUOTE</span>
                <strong>{opportunity.audit.sourceId}</strong>
              </div>
            </div>

            <div className="preview-audit">
              <span className="preview-audit-mark" aria-hidden="true">
                ✓
              </span>
              <div>
                <strong>Traceable signal</strong>
                <p>
                  {opportunity.audit.reasonCode} · {opportunity.audit.timingValue}
                </p>
              </div>
            </div>
            <p className="preview-note">{diagnostic.sampleLabel} · Not customer results</p>
          </aside>
        </div>

        <div className="hero-proof" aria-label="Pilot principles">
          <span>Read-only ERP exports</span>
          <span>Signals tied to source records</span>
          <span>Lift measured against a control</span>
        </div>
      </div>
    </section>
  )
}
