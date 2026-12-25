/**
 * Integration points. Safe to change without touching layout or copy.
 *
 * formEndpoint:
 *   Empty string posts to Netlify Forms on the published site.
 *   Local `npm run dev` still validates and shows success without sending.
 *   When you have a backend, set this to the URL that accepts POST JSON
 *   with { name, company, email, salesReps }.
 *
 * bookingUrl is defined in content.ts so the CTA label and URL stay together.
 */

export const formEndpoint = ''
