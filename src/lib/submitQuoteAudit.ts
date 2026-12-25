import { formEndpoint } from '../config'

export type QuoteAuditPayload = {
  name: string
  company: string
  email: string
  salesReps: string
  botField?: string
}

export type QuoteAuditResult =
  | { ok: true; mode: 'demo' | 'live' }
  | { ok: false; message: string }

const netlifyFormName = 'quote-audit'

/**
 * Posts the quote-audit form when `formEndpoint` is set.
 * On the published Netlify site, posts to Netlify Forms.
 * Local `npm run dev` keeps a short demo success so the page can be reviewed
 * before a backend is connected.
 */
export async function submitQuoteAudit(
  payload: QuoteAuditPayload,
): Promise<QuoteAuditResult> {
  if (payload.botField) {
    return { ok: true, mode: 'live' }
  }

  if (formEndpoint) {
    return postJson(formEndpoint, payload)
  }

  if (import.meta.env.DEV) {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 350)
    })
    return { ok: true, mode: 'demo' }
  }

  return postNetlifyForm(payload)
}

async function postJson(
  endpoint: string,
  payload: QuoteAuditPayload,
): Promise<QuoteAuditResult> {
  try {
    const response = await fetch(endpoint, {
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

async function postNetlifyForm(payload: QuoteAuditPayload): Promise<QuoteAuditResult> {
  try {
    const body = new URLSearchParams({
      'form-name': netlifyFormName,
      name: payload.name,
      company: payload.company,
      email: payload.email,
      salesReps: payload.salesReps,
      'bot-field': payload.botField ?? '',
    })

    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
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
