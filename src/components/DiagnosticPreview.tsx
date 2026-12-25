import { useMemo, useState } from 'react'
import { diagnostic } from '../content'
import {
  formatUsd,
  liftByTab,
  opportunitiesFor,
  type DiagnosticTab,
  type Opportunity,
} from '../data/sampleDiagnostic'

export function DiagnosticPreview() {
  const [tab, setTab] = useState<DiagnosticTab>('quotes')
  const rows = useMemo(() => opportunitiesFor(tab), [tab])
  const [selectedId, setSelectedId] = useState<string>(rows[0]?.id ?? '')

  const selected: Opportunity | undefined =
    rows.find((row) => row.id === selectedId) ?? rows[0]
  const lift = liftByTab[tab]
  const liftMax = 40

  function selectTab(next: DiagnosticTab) {
    const nextRows = opportunitiesFor(next)
    setTab(next)
    setSelectedId(nextRows[0]?.id ?? '')
  }

  return (
    <section className="section" id={diagnostic.id}>
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">{diagnostic.eyebrow}</p>
          <h2>{diagnostic.heading}</h2>
          <p className="section-intro">{diagnostic.intro}</p>
        </header>

        <div className="console">
          <div className="console-bar">
            <p className="console-title">PipelineIQ sample</p>
            <p className="sample-badge">{diagnostic.sampleLabel}</p>
          </div>

          <div className="tabs" role="tablist" aria-label="Opportunity type">
            {diagnostic.tabs.map((item) => (
              <button
                key={item.id}
                className={item.id === tab ? 'tab is-active' : 'tab'}
                type="button"
                role="tab"
                aria-selected={item.id === tab}
                id={`tab-${item.id}`}
                aria-controls="opportunity-panel"
                onClick={() => selectTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="console-body"
            id="opportunity-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
          >
            <div className="opportunity-list" role="list">
              {rows.map((row) => {
                const active = selected?.id === row.id
                return (
                  <button
                    key={row.id}
                    className={active ? 'opportunity is-active' : 'opportunity'}
                    type="button"
                    role="listitem"
                    aria-pressed={active}
                    onClick={() => setSelectedId(row.id)}
                  >
                    <span className="opportunity-account">{row.account}</span>
                    <span className="opportunity-summary">{row.summary}</span>
                    <span className="opportunity-meta">
                      <span className="signal">{row.signal}</span>
                      <span className="gp">{formatUsd(row.estimatedGrossProfit)} est. GP</span>
                    </span>
                  </button>
                )
              })}
            </div>

            <aside className="audit-panel" aria-live="polite">
              <h3>{diagnostic.auditHeading}</h3>
              {selected ? (
                <dl className="audit-grid">
                  <div>
                    <dt>Reason code</dt>
                    <dd>
                      <code>{selected.audit.reasonCode}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>{selected.audit.timingLabel}</dt>
                    <dd>{selected.audit.timingValue}</dd>
                  </div>
                  <div>
                    <dt>{selected.audit.sourceLabel}</dt>
                    <dd>
                      {selected.audit.sourceId}
                      <span className="audit-lines">{selected.audit.sourceLines}</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Estimated gross profit</dt>
                    <dd>{formatUsd(selected.audit.estimatedGrossProfit)}</dd>
                  </div>
                  <div className="audit-span">
                    <dt>Reason</dt>
                    <dd>{selected.audit.reason}</dd>
                  </div>
                  <div>
                    <dt>Calculation version</dt>
                    <dd>
                      <code>{selected.audit.calculationVersion}</code>
                    </dd>
                  </div>
                </dl>
              ) : (
                <p>{diagnostic.emptyAudit}</p>
              )}
            </aside>
          </div>

          <div className="lift-card">
            <div className="lift-head">
              <h3>{diagnostic.liftHeading}</h3>
              <p>{lift.metric}</p>
            </div>
            <div className="lift-bars">
              <LiftBar
                label={lift.controlLabel}
                rate={lift.controlRate}
                max={liftMax}
                tone="control"
              />
              <LiftBar
                label={lift.treatmentLabel}
                rate={lift.treatmentRate}
                max={liftMax}
                tone="treatment"
              />
            </div>
            <p className="lift-note">{diagnostic.liftNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function LiftBar({
  label,
  rate,
  max,
  tone,
}: {
  label: string
  rate: number
  max: number
  tone: 'control' | 'treatment'
}) {
  const width = `${Math.round((rate / max) * 100)}%`

  return (
    <div className="lift-row">
      <div className="lift-label">
        <span>{label}</span>
        <strong>{rate.toFixed(1)}%</strong>
      </div>
      <div className="lift-track" aria-hidden="true">
        <span className={`lift-fill lift-fill-${tone}`} style={{ width }} />
      </div>
    </div>
  )
}
