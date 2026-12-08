import Anthropic from '@anthropic-ai/sdk'
import type { Lead } from '../lib/lead'
import { emptyLead } from '../lib/lead'
import { assistantSystemPrompt } from './assistantPrompt'

// Server-only. Holds the API key, talks to Claude, forwards captured leads.
//
// Environment:
//   ANTHROPIC_API_KEY      required for AI replies (without it the widget runs its guided questions)
//   ASSISTANT_MODEL        optional, defaults to claude-opus-5-5
//   LEAD_WEBHOOK_URL       optional, receives each captured lead as JSON (Google Apps Script, Zapier, n8n, ...)
//   ASSISTANT_DAILY_LIMIT  optional, total AI replies per day across all visitors (default 300)

const MODEL = process.env.ASSISTANT_MODEL || 'claude-opus-5-5'
const DAILY_LIMIT = Number(process.env.ASSISTANT_DAILY_LIMIT) || 300
const DAILY_LIMIT_PER_VISITOR = 40
const MAX_MESSAGES = 30
const MAX_CHARS = 1200

export type ChatMessage = { role: 'user' | 'assistant'; content: string }
export type ChatResult = { status: number; body: { reply?: string; lead?: Lead; delivered?: boolean; error?: string } }

export function assistantEnabled(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN)
}

// --- usage limit -------------------------------------------------------------
// Best effort: counters live in memory, so they reset when the server restarts and are
// per instance on serverless hosts. Also set a monthly spend limit in the Anthropic Console.

const usage = { day: '', total: 0, perVisitor: new Map<string, number>() }

function overLimit(visitor: string): boolean {
  const day = new Date().toISOString().slice(0, 10)
  if (usage.day !== day) {
    usage.day = day
    usage.total = 0
    usage.perVisitor.clear()
  }
  const mine = usage.perVisitor.get(visitor) ?? 0
  if (usage.total >= DAILY_LIMIT || mine >= DAILY_LIMIT_PER_VISITOR) return true
  usage.total += 1
  usage.perVisitor.set(visitor, mine + 1)
  return false
}

// --- input -------------------------------------------------------------------

function parseMessages(input: unknown): Array<ChatMessage> | null {
  if (!input || typeof input !== 'object') return null
  const raw = (input as { messages?: unknown }).messages
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) return null
  const messages: Array<ChatMessage> = []
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null
    const { role, content } = item as { role?: unknown; content?: unknown }
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null
    const text = content.trim()
    if (!text || text.length > MAX_CHARS) return null
    messages.push({ role, content: text })
  }
  if (messages[0].role !== 'user' || messages[messages.length - 1].role !== 'user') return null
  return messages
}

// --- lead capture ------------------------------------------------------------

const leadFields: Record<keyof Lead, string> = {
  name: "The visitor's name.",
  agency: 'Name of their real estate agency.',
  city: 'City or country the agency works in.',
  leadsPerMonth: 'Rough number of leads per month, in their words.',
  biggestProblem: 'Their biggest problem with leads, in their words.',
  whatsapp: 'WhatsApp or phone number, as they typed it.',
  email: 'Email address.',
  notes: 'Anything else useful they said, such as questions for Imran. One or two sentences.',
}

const saveLeadTool: Anthropic.Beta.BetaTool = {
  name: 'save_lead',
  description:
    "Save the visitor's details so the website can show them a summary to send to Imran. Call once you have a name and at least a WhatsApp number or an email. Use an empty string for anything not given.",
  strict: true,
  input_schema: {
    type: 'object',
    properties: Object.fromEntries(
      Object.entries(leadFields).map(([key, description]) => [key, { type: 'string', description }]),
    ),
    required: Object.keys(leadFields),
    additionalProperties: false,
  },
}

function toLead(input: unknown): Lead | null {
  if (!input || typeof input !== 'object') return null
  const lead = { ...emptyLead }
  for (const key of Object.keys(lead) as Array<keyof Lead>) {
    const value = (input as Record<string, unknown>)[key]
    if (typeof value === 'string') lead[key] = value.trim().slice(0, 500)
  }
  return lead.name && (lead.whatsapp || lead.email) ? lead : null
}

async function deliverLead(lead: Lead, messages: Array<ChatMessage>): Promise<boolean> {
  const url = process.env.LEAD_WEBHOOK_URL
  if (!url) return false
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ source: 'website-ai-assistant', receivedAt: new Date().toISOString(), lead, transcript: messages }),
      signal: AbortSignal.timeout(6000),
    })
    return res.ok
  } catch {
    return false
  }
}

// --- chat --------------------------------------------------------------------

let client: Anthropic | undefined

export async function chat(input: unknown, visitor: string): Promise<ChatResult> {
  if (!assistantEnabled()) return { status: 503, body: { error: 'The AI assistant is not configured.' } }

  const messages = parseMessages(input)
  if (!messages) return { status: 400, body: { error: 'Invalid messages.' } }

  if (overLimit(visitor)) {
    return {
      status: 429,
      body: { error: 'The assistant has reached its limit for today. Please message Imran on WhatsApp instead.' },
    }
  }

  client ??= new Anthropic()
  // Haiku models have no server-side refusal fallback; every other default-capable model gets it.
  const withFallback = !MODEL.includes('haiku')

  let response: Anthropic.Beta.BetaMessage
  try {
    response = await client.beta.messages.create(
      {
        model: MODEL,
        // Replies are two or three sentences; this ceiling is a cost cap that still leaves room for thinking.
        max_tokens: 2048,
        output_config: { effort: 'low' },
        system: [{ type: 'text', text: assistantSystemPrompt, cache_control: { type: 'ephemeral' } }],
        tools: [saveLeadTool],
        messages,
        ...(withFallback ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
      },
      { timeout: 30_000, maxRetries: 1 },
    )
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      console.error('[assistant] API key rejected')
      return { status: 503, body: { error: 'The AI assistant is not configured.' } }
    }
    if (error instanceof Anthropic.RateLimitError) {
      return { status: 429, body: { error: 'The assistant is busy right now. Please try again in a minute.' } }
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`[assistant] API error ${error.status}: ${error.message}`)
      return { status: 502, body: { error: 'The assistant could not reply.' } }
    }
    throw error
  }

  if (response.stop_reason === 'refusal') {
    return { status: 200, body: { reply: "I can't help with that here, but I can answer questions about Imran's lead system or take your details for a free lead-leak check." } }
  }

  let reply = ''
  let lead: Lead | null = null
  for (const block of response.content) {
    if (block.type === 'text') reply += block.text
    else if (block.type === 'tool_use' && block.name === 'save_lead') lead = toLead(block.input) ?? lead
  }
  reply = reply.trim()

  if (!lead) {
    return { status: 200, body: { reply: reply || 'Sorry, I lost my train of thought. Could you say that again?' } }
  }
  const delivered = await deliverLead(lead, messages)
  return {
    status: 200,
    body: { reply: reply || `Thanks, ${lead.name}. Your details are below.`, lead, delivered },
  }
}
