import { clients } from '../content/clients'
import { industries, type IndustrySlug } from '../content/industries'
import { site } from '../content/site'

// One enquiry, however it arrives: the Ask Emu chat, the Contact form or the real estate audit form.

export type ContactMethod = 'phone' | 'whatsapp' | 'email'

export const contactMethods: Array<{ value: ContactMethod; label: string; field: 'phone' | 'whatsapp' | 'email' }> = [
  { value: 'phone', label: 'Phone', field: 'phone' },
  { value: 'whatsapp', label: 'WhatsApp', field: 'whatsapp' },
  { value: 'email', label: 'Email', field: 'email' },
]

export type Lead = {
  name: string
  contactMethod: ContactMethod | ''
  phone: string
  whatsapp: string
  email: string
  businessType: string
  organisation: string
  website: string
  location: string
  need: string
  timeline: string
  budget: string
  notes: string
}

export const emptyLead: Lead = {
  name: '',
  contactMethod: '',
  phone: '',
  whatsapp: '',
  email: '',
  businessType: '',
  organisation: '',
  website: '',
  location: '',
  need: '',
  timeline: '',
  budget: '',
  notes: '',
}

export const leadLabels: Record<keyof Lead, string> = {
  name: 'Name',
  contactMethod: 'Contact by',
  phone: 'Phone',
  whatsapp: 'WhatsApp',
  email: 'Email',
  businessType: 'Business type',
  organisation: 'Organisation',
  website: 'Website',
  location: 'Location',
  need: 'What they need',
  timeline: 'Timeline',
  budget: 'Budget',
  notes: 'Notes',
}

/** Where and how the enquiry started. Sent with every lead so the email says which page and button it came from. */
export type LeadContext = {
  /** Industry of the page the visitor was on, if any (e.g. every CTA on the real estate page → 'real-estate'). */
  industry?: IndustrySlug
  page: string
  /** The button that started it, e.g. "Book A Call". */
  cta?: string
  intent: 'book' | 'chat' | 'contact' | 'audit'
}

export function industryName(slug?: string): string {
  return industries.find((i) => i.slug === slug)?.name ?? ''
}

/** The industry a page belongs to: an industry page, or a case study for a client in that industry. */
export function industryForPath(pathname: string): IndustrySlug | undefined {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = industries.find((i) => i.path === path)
  if (page) return page.slug
  const caseStudy = path.match(/^\/work\/([^/]+)$/)
  return caseStudy ? clients.find((c) => c.slug === caseStudy[1])?.industry : undefined
}

export function hasContact(lead: Lead): boolean {
  return Boolean(lead.phone || lead.whatsapp || lead.email)
}

export function leadRows(lead: Lead): Array<[string, string]> {
  return (Object.keys(leadLabels) as Array<keyof Lead>)
    .map((key): [string, string] => [leadLabels[key], key === 'contactMethod' ? methodLabel(lead.contactMethod) : lead[key].trim()])
    .filter(([, value]) => value)
}

export function methodLabel(method: Lead['contactMethod']): string {
  return contactMethods.find((m) => m.value === method)?.label ?? ''
}

/** Plain-text summary, used for the WhatsApp / email fallback when the server cannot send it. */
export function leadSummary(lead: Lead, context?: LeadContext): string {
  const lines = leadRows(lead).map(([label, value]) => `${label}: ${value}`)
  if (context?.page) lines.push(`Page: ${context.page}`)
  return [`Hi Emu, here are my details${context?.cta ? ` (from "${context.cta}")` : ''}:`, ...lines].join('\n')
}

export function fallbackMailto(lead: Lead, context?: LeadContext): string {
  const subject = `Enquiry from ${lead.name || 'the website'}`
  return `mailto:${site.contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(leadSummary(lead, context))}`
}
