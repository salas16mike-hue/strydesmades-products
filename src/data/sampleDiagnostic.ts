/**
 * Sample rows for the on-page PipelineIQ preview.
 * Labeled in the UI as Example Pilot Simulation Data. Not customer results.
 */

export type DiagnosticTab = 'quotes' | 'lapsed'

export type AuditField = {
  label: string
  value: string
}

export type Opportunity = {
  id: string
  account: string
  summary: string
  signal: string
  estimatedGrossProfit: number
  audit: {
    reasonCode: string
    reason: string
    timingLabel: string
    timingValue: string
    sourceLabel: string
    sourceId: string
    sourceLines: string
    calculationVersion: string
    estimatedGrossProfit: number
    extra: AuditField[]
  }
}

export type LiftComparison = {
  metric: string
  controlLabel: string
  treatmentLabel: string
  controlRate: number
  treatmentRate: number
}

export const quoteOpportunities: Opportunity[] = [
  {
    id: 'q-18441',
    account: 'Ridgeline Welding Supply',
    summary: 'ER70S-6 wire, 0.045 in. — shop restock',
    signal: 'Stalled',
    estimatedGrossProfit: 4210,
    audit: {
      reasonCode: 'QUOTE_STALLED',
      reason:
        'Quote is still open, last customer touch is older than the branch follow-up window, and estimated gross profit is above the high-value threshold.',
      timingLabel: 'Days open',
      timingValue: '19 days',
      sourceLabel: 'Source quote',
      sourceId: 'Q-18441',
      sourceLines: 'Lines 1–3 · ER70S-6 0.045 in., contact tips, drive rolls',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 4210,
      extra: [
        { label: 'Quote value', value: '$14,860' },
        { label: 'Last activity', value: 'No rep follow-up logged' },
      ],
    },
  },
  {
    id: 'q-18388',
    account: 'Keystone Fluid Power',
    summary: 'Parker hose assemblies — press line spare kit',
    signal: 'Expiring',
    estimatedGrossProfit: 2640,
    audit: {
      reasonCode: 'QUOTE_EXPIRING',
      reason:
        'Quoted pricing expires inside the warning window and the quote has not converted. Follow-up is still open.',
      timingLabel: 'Days open',
      timingValue: '12 days · expires in 4 days',
      sourceLabel: 'Source quote',
      sourceId: 'Q-18388',
      sourceLines: 'Lines 1–6 · hose assemblies, fittings, adapters',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 2640,
      extra: [
        { label: 'Quote value', value: '$9,420' },
        { label: 'Price hold', value: 'Expires 4 days from sample date' },
      ],
    },
  },
  {
    id: 'q-18402',
    account: 'Harbor & Pine Mill Supply',
    summary: 'Abrasives and cut-resistant gloves — quarterly bid',
    signal: 'High value',
    estimatedGrossProfit: 3180,
    audit: {
      reasonCode: 'QUOTE_HIGH_VALUE',
      reason:
        'Open quote value and estimated gross profit sit in the top band for this branch, with no scheduled follow-up on the calendar.',
      timingLabel: 'Days open',
      timingValue: '8 days',
      sourceLabel: 'Source quote',
      sourceId: 'Q-18402',
      sourceLines: 'Lines 1–11 · flap discs, cutoff wheels, glove SKUs',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 3180,
      extra: [
        { label: 'Quote value', value: '$11,250' },
        { label: 'Buyer', value: 'Plant maintenance — repeat account' },
      ],
    },
  },
  {
    id: 'q-18351',
    account: 'Northline Bearings',
    summary: '6205-2RS — case quantity for OEM rebuild',
    signal: 'Aging',
    estimatedGrossProfit: 980,
    audit: {
      reasonCode: 'QUOTE_AGING',
      reason:
        'Quote age exceeds the category median days-to-close, and the account has ordered this SKU family before.',
      timingLabel: 'Days open',
      timingValue: '26 days',
      sourceLabel: 'Source quote',
      sourceId: 'Q-18351',
      sourceLines: 'Line 1 · 6205-2RS, 40 pcs',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 980,
      extra: [
        { label: 'Quote value', value: '$3,160' },
        { label: 'Category median days-to-close', value: '11 days' },
      ],
    },
  },
]

export const lapsedOpportunities: Opportunity[] = [
  {
    id: 'a-22018',
    account: 'Apex Fastener Co.',
    summary: 'Grade 8 hex cap screws — core bin replenishment',
    signal: 'Overdue',
    estimatedGrossProfit: 1420,
    audit: {
      reasonCode: 'REORDER_OVERDUE',
      reason:
        'Days since the last order are well past this account’s median reorder cadence on the same SKU category.',
      timingLabel: 'Median reorder cadence',
      timingValue: '18 days · last order 41 days ago',
      sourceLabel: 'Source order',
      sourceId: 'SO-22018',
      sourceLines: 'Lines 2–5 · 1/2-13 Grade 8 hex, matching nuts and washers',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 1420,
      extra: [
        { label: 'Orders in lookback', value: '9 orders / 12 months' },
        { label: 'Category', value: 'Fasteners — Grade 8' },
      ],
    },
  },
  {
    id: 'a-21904',
    account: 'Tri-County Power Transmission',
    summary: '5VX V-belts — packaging line drives',
    signal: 'Cadence break',
    estimatedGrossProfit: 890,
    audit: {
      reasonCode: 'REORDER_CADENCE_BREAK',
      reason:
        'The account’s reorder interval on this belt family has stretched past 2× its own median, after a steady run of repeat buys.',
      timingLabel: 'Median reorder cadence',
      timingValue: '28 days · last order 67 days ago',
      sourceLabel: 'Source order',
      sourceId: 'SO-21904',
      sourceLines: 'Lines 1–2 · 5VX710 and 5VX750 matched sets',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 890,
      extra: [
        { label: 'Orders in lookback', value: '6 orders / 12 months' },
        { label: 'Category', value: 'Power transmission — V-belts' },
      ],
    },
  },
  {
    id: 'a-22140',
    account: 'Lakeshore Hydraulic',
    summary: 'AW-46 hydraulic oil — drum program',
    signal: 'Overdue',
    estimatedGrossProfit: 1160,
    audit: {
      reasonCode: 'REORDER_OVERDUE',
      reason:
        'Core fluid category is past the account’s normal drum reorder window. Prior orders clustered tightly around the same interval.',
      timingLabel: 'Median reorder cadence',
      timingValue: '35 days · last order 58 days ago',
      sourceLabel: 'Source order',
      sourceId: 'SO-22140',
      sourceLines: 'Line 1 · AW-46, 4 drums',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 1160,
      extra: [
        { label: 'Orders in lookback', value: '8 orders / 12 months' },
        { label: 'Category', value: 'Fluid power — hydraulic oil' },
      ],
    },
  },
  {
    id: 'a-21877',
    account: 'Millwright Gas & Supply',
    summary: 'MIG wire and shielding gas — fab shop',
    signal: 'Overdue',
    estimatedGrossProfit: 740,
    audit: {
      reasonCode: 'REORDER_OVERDUE',
      reason:
        'Repeat buyer on welding consumables is overdue against cadence. Both wire and gas lines last shipped on the same order.',
      timingLabel: 'Median reorder cadence',
      timingValue: '21 days · last order 39 days ago',
      sourceLabel: 'Source order',
      sourceId: 'SO-21877',
      sourceLines: 'Lines 1–4 · ER70S-6 0.035 in., C-25 cylinders',
      calculationVersion: 'piq-signals-2026.12',
      estimatedGrossProfit: 740,
      extra: [
        { label: 'Orders in lookback', value: '11 orders / 12 months' },
        { label: 'Category', value: 'Welding consumables' },
      ],
    },
  },
]

export const liftByTab: Record<DiagnosticTab, LiftComparison> = {
  quotes: {
    metric: 'Open quote conversion',
    controlLabel: 'Control',
    treatmentLabel: 'PipelineIQ treatment',
    controlRate: 14.2,
    treatmentRate: 21.8,
  },
  lapsed: {
    metric: 'Lapsed account reorder',
    controlLabel: 'Control',
    treatmentLabel: 'PipelineIQ treatment',
    controlRate: 22.0,
    treatmentRate: 33.5,
  },
}

export function opportunitiesFor(tab: DiagnosticTab): Opportunity[] {
  return tab === 'quotes' ? quoteOpportunities : lapsedOpportunities
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}
