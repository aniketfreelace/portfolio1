import { site } from '../data/site'

export interface InquiryPayload {
  name: string
  email: string
  phone: string
  company: string
  projectType: string
  description: string
  budget: string
  timeline: string
}

export type DeliveryMode = 'endpoint' | 'web3forms' | 'mailto' | 'unconfigured'

const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim()
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim()

/**
 * Delivery priority:
 *  1. VITE_CONTACT_ENDPOINT — your own backend (POST JSON)
 *  2. VITE_WEB3FORMS_KEY   — Web3Forms, no backend needed
 *  3. site.email           — opens the visitor's email app with the inquiry pre-filled
 */
export const deliveryMode: DeliveryMode = ENDPOINT
  ? 'endpoint'
  : WEB3FORMS_KEY
    ? 'web3forms'
    : site.email
      ? 'mailto'
      : 'unconfigured'

export class SubmitError extends Error {}

function formatBody(p: InquiryPayload) {
  return [
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    `Phone / WhatsApp: ${p.phone}`,
    `Company: ${p.company || '—'}`,
    `Project type: ${p.projectType}`,
    `Budget: ${p.budget}`,
    `Timeline: ${p.timeline}`,
    '',
    'Project description:',
    p.description,
  ].join('\n')
}

async function postJson(url: string, body: unknown) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    const data = (await res.json().catch(() => ({}))) as { message?: string; success?: boolean }
    if (!res.ok || data.success === false) {
      throw new SubmitError(data.message || `The server responded with an error (${res.status}). Please try again.`)
    }
  } catch (err) {
    if (err instanceof SubmitError) throw err
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new SubmitError('The request timed out. Please check your connection and try again.')
    }
    throw new SubmitError('Could not reach the server. Please check your connection and try again.')
  } finally {
    clearTimeout(timer)
  }
}

/** Returns 'sent' when delivered, or 'mailto' when the visitor's mail app was opened. */
export async function submitInquiry(payload: InquiryPayload): Promise<'sent' | 'mailto'> {
  const subject = `New project inquiry — ${payload.projectType} (${payload.name})`

  switch (deliveryMode) {
    case 'endpoint':
      await postJson(ENDPOINT!, { ...payload, source: 'portfolio', submittedAt: new Date().toISOString() })
      return 'sent'
    case 'web3forms':
      await postJson('https://api.web3forms.com/submit', {
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: payload.name,
        replyto: payload.email,
        ...payload,
      })
      return 'sent'
    case 'mailto': {
      const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatBody(payload))}`
      window.location.href = href
      return 'mailto'
    }
    default:
      throw new SubmitError(
        'The inquiry form is not connected yet. Set VITE_CONTACT_ENDPOINT, VITE_WEB3FORMS_KEY or an email in src/data/site.ts.',
      )
  }
}
