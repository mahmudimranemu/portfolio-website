import { industries } from '../content/industries'
import { contactMethods, emptyLead, hasContact, industryName, leadRows, methodLabel, type Lead, type LeadContext } from '../lib/lead'

// Server-only. Validates enquiries and emails them to Gmail.
//
// Environment:
//   GMAIL_USER          the Gmail address that sends the email (e.g. you@gmail.com)
//   GMAIL_APP_PASSWORD  a Google "App password" for that account (Google Account → Security → App passwords;
//                       needs 2-Step Verification). Not your normal password.
//   LEAD_TO_EMAIL       optional, where enquiries go. Defaults to GMAIL_USER.
//   LEAD_EMAIL_DRY_RUN  optional, "1" = print the email to the server log instead of sending (for testing)

export type Transcript = Array<{ role: 'user' | 'assistant'; content: string }>

export function emailEnabled(): boolean {
  return process.env.LEAD_EMAIL_DRY_RUN === '1' || Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD)
}

// --- limits ------------------------------------------------------------------
// Best effort: counters live in memory, so they reset on restart and are per instance on serverless hosts.

const counters = new Map<string, { day: string; count: number }>()

export function overLimit(key: string, max: number): boolean {
  const day = new Date().toISOString().slice(0, 10)
  const entry = counters.get(key)
  if (!entry || entry.day !== day) {
    counters.set(key, { day, count: 1 })
    return false
  }
  if (entry.count >= max) return true
  entry.count += 1
  return false
}

export function visitorId(request: Request): string {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  )
}

// --- input -------------------------------------------------------------------

const clean = (value: unknown, max = 500) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '')

export function toLead(input: unknown): Lead | null {
  if (!input || typeof input !== 'object') return null
  const raw = input as Record<string, unknown>
  const lead: Lead = { ...emptyLead }
  for (const key of Object.keys(lead) as Array<keyof Lead>) {
    if (key === 'contactMethod') continue
    lead[key] = clean(raw[key], key === 'need' || key === 'notes' ? 1500 : 300)
  }
  const method = contactMethods.find((m) => m.value === raw.contactMethod)
  lead.contactMethod = method?.value ?? ''
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) lead.email = ''
  return lead.name && hasContact(lead) ? lead : null
}

export function toContext(input: unknown): LeadContext {
  const raw = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const industry = industries.find((i) => i.slug === raw.industry)?.slug
  const intents = ['book', 'chat', 'contact', 'audit'] as const
  const intent = intents.find((i) => i === raw.intent) ?? 'chat'
  return { industry, page: clean(raw.page, 200) || '/', cta: clean(raw.cta, 80) || undefined, intent }
}

// --- email -------------------------------------------------------------------

function compose(lead: Lead, context: LeadContext, transcript?: Transcript) {
  const business = lead.businessType || industryName(context.industry) || 'business not given'
  const subject = `New enquiry: ${lead.name} · ${business}${lead.contactMethod ? ` · prefers ${methodLabel(lead.contactMethod)}` : ''}`
  const source = [
    `Page: ${context.page}`,
    context.cta ? `Button: ${context.cta}` : '',
    context.industry ? `Page industry: ${industryName(context.industry)}` : '',
    `Started from: ${{ book: 'Book A Call → Ask Emu', chat: 'Ask Emu chat', contact: 'Contact page form', audit: 'Real estate audit form' }[context.intent]}`,
  ].filter(Boolean)
  const body = [
    ...leadRows(lead).map(([label, value]) => `${label}: ${value}`),
    '',
    ...source,
    `Received: ${new Date().toISOString()}`,
    ...(transcript?.length
      ? ['', '--- Conversation ---', ...transcript.map((m) => `${m.role === 'user' ? 'Visitor' : 'Ask Emu'}: ${m.content}`)]
      : []),
  ].join('\n')
  return { subject, body }
}

/** Sends the enquiry to Gmail. Returns true only when the email was accepted for delivery. */
export async function sendLead(lead: Lead, context: LeadContext, transcript?: Transcript): Promise<boolean> {
  const { subject, body } = compose(lead, context, transcript)

  if (process.env.LEAD_EMAIL_DRY_RUN === '1') {
    console.info(`[lead] DRY RUN — would email:\nSubject: ${subject}\n\n${body}`)
    return true
  }
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return false

  try {
    const { createTransport } = await import('nodemailer')
    const transport = createTransport({ service: 'gmail', auth: { user, pass } })
    await transport.sendMail({
      from: `Website enquiries <${user}>`,
      to: process.env.LEAD_TO_EMAIL || user,
      ...(lead.email ? { replyTo: `${lead.name} <${lead.email}>` } : {}),
      subject,
      text: body,
    })
    return true
  } catch (error) {
    console.error('[lead] email failed:', error instanceof Error ? error.message : error)
    return false
  }
}
