import type { Lead, LeadContext } from './lead'

/**
 * Sends a form enquiry to the server, which emails it to Gmail.
 * Returns false when there is no server (static hosting) or sending failed, so the caller can fall back
 * to opening email or WhatsApp with the message ready to send.
 */
export async function submitLead(lead: Partial<Lead>, context: LeadContext, honeypot = ''): Promise<boolean> {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ lead, context, company_url: honeypot }),
    })
    if (!res.ok) return false
    return Boolean(((await res.json()) as { delivered?: boolean }).delivered)
  } catch {
    return false
  }
}
