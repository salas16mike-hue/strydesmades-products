import { formEndpoint } from '../config'

export type QuoteAuditPayload = {
  name: string
  company: string
  email: string
  salesReps: string
}

export type QuoteAuditResult =
  | { ok: true; mode: 'demo' | 'live' }
  | { ok: false; message: string }

/**
 * Posts the quote-audit form when `formEndpoint` is set.
 * With an empty endpoint, resolves locally so the page can be reviewed
 * before a backend is connected. Swap the endpoint in src/config.ts.
 */
export async function submitQuoteAudit(
  payload: QuoteAuditPayload,
): Promise<QuoteAuditResult> {
  if (!formEndpoint) {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 350)
    })
    return { ok: true, mode: 'demo' }
  }

  try {
    const response = await fetch(formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name,
        company: payload.company,
        email: payload.email,
        salesReps: payload.salesReps || null,
      }),
    })

    if (!response.ok) {
      return { ok: false, message: 'Request failed.' }
    }

    return { ok: true, mode: 'live' }
  } catch {
    return { ok: false, message: 'Request failed.' }
  }
}

export function isWorkEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}
