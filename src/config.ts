/**
 * Integration points. Safe to change without touching layout or copy.
 *
 * formEndpoint:
 *   Empty string keeps the form in local demo mode: it validates, shows the
 *   success state, and does not send data anywhere.
 *   When you have a backend, set this to the URL that accepts POST JSON
 *   with { name, company, email, salesReps }.
 *
 * bookingUrl is defined in content.ts so the CTA label and URL stay together.
 */

export const formEndpoint = ''
