import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { site, whatsappUrl } from '../content/site'
import { askEmu, useAskEmu } from '../lib/askEmu'
import {
  contactMethods,
  emptyLead,
  fallbackMailto,
  industryForPath,
  industryName,
  leadRows,
  leadSummary,
  type ContactMethod,
  type Lead,
  type LeadContext,
} from '../lib/lead'
import { buttonClass } from './ui/Button'
import { cx } from './ui/cx'

type Option = { label: string; action: string }
type Message = { role: 'assistant' | 'user'; content: string; options?: Option[] }
type Status = { ai: boolean; email: boolean }
type GuidedStep = 'contact' | 'name' | 'business' | 'organisation' | 'need' | 'done'

const { assistant } = site
const methodOptions: Option[] = contactMethods.map((m) => ({ label: m.label, action: `method:${m.value}` }))

const bookLabel = assistant.chips[0]

/**
 * The AI's suggested next replies as buttons. "Book a call" opens the booking flow, and is added
 * when the AI did not suggest it and no call is being booked yet, so every reply leads towards one.
 */
function suggestionOptions(suggestions: string[], offerBooking: boolean): Option[] {
  const options = suggestions.map((label) =>
    label.toLowerCase() === bookLabel.toLowerCase() ? { label: bookLabel, action: 'book' } : { label, action: `ask:${label}` },
  )
  const hasBook = options.some((o) => o.action === 'book')
  if (!offerBooking) return options.filter((o) => o.action !== 'book')
  return hasBook ? options : [...options, { label: bookLabel, action: 'book' }]
}

async function detectStatus(): Promise<Status> {
  try {
    const res = await fetch('/api/chat', { headers: { accept: 'application/json' } })
    if (!res.ok) return { ai: false, email: false }
    const data = (await res.json()) as Partial<Status>
    return { ai: Boolean(data.ai), email: Boolean(data.email) }
  } catch {
    return { ai: false, email: false }
  }
}

/**
 * Ask Emu: AI lead capture. Opens from its own button (questions or booking) and from every
 * "Book A Call" button (straight to "what's the best way to reach you?"). The page it opens on
 * sets the business type, so anything started on the real estate page is recorded as real estate.
 */
export function AskEmu() {
  const { open, request } = useAskEmu()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const [status, setStatus] = useState<Status | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [method, setMethod] = useState<ContactMethod | ''>('')
  const [guided, setGuided] = useState<GuidedStep | null>(null)
  const [lead, setLead] = useState<Lead | null>(null)
  const [delivered, setDelivered] = useState<boolean | null>(null)
  const context = useRef<LeadContext>({ page: '/', intent: 'chat' })
  const answers = useRef<Lead>({ ...emptyLead })
  const handled = useRef(0)
  const log = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)

  // Each open request: record where it came from, then greet or ask for the contact method.
  useEffect(() => {
    if (!open || !request || handled.current === request.id) return
    handled.current = request.id
    const industry = industryForPath(pathname) ?? context.current.industry
    context.current = { industry, page: pathname, cta: request.cta, intent: request.intent === 'book' ? 'book' : context.current.intent }

    let cancelled = false
    const start = async () => {
      const found = status ?? (await detectStatus())
      if (cancelled) return
      setStatus(found)
      setMessages((current) => {
        if (request.intent === 'book') {
          if (method) return current // already chose; just reopen
          return [...current, { role: 'assistant', content: assistant.bookPrompt, options: methodOptions }]
        }
        if (current.length) return current
        return [
          {
            role: 'assistant',
            content: found.ai ? assistant.greeting : assistant.guidedGreeting,
            options: (found.ai ? assistant.chips : assistant.chips.slice(0, 1)).map((label, i) => ({
              label,
              action: i === 0 ? 'book' : `ask:${label}`,
            })),
          },
        ]
      })
    }
    void start()
    return () => {
      cancelled = true
    }
  }, [open, request, pathname, status, method])

  useEffect(() => {
    if (!open) return
    field.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && askEmu.close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' })
  }, [messages, lead, busy, open, delivered])

  // --- AI mode ---------------------------------------------------------------
  const aiReply = async (history: Message[], chosen: ContactMethod | '' = method) => {
    setBusy(true)
    let reply = assistant.error
    let options: Option[] | undefined
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          messages: history.map(({ role, content }) => ({ role, content })),
          context: context.current,
          method: chosen,
        }),
      })
      const data = (await res.json()) as { reply?: string; suggestions?: string[]; lead?: Lead; delivered?: boolean; error?: string }
      if (res.ok && data.reply) {
        reply = data.reply
        if (data.lead) {
          setLead(data.lead)
          setDelivered(Boolean(data.delivered))
        } else if (data.suggestions?.length) {
          options = suggestionOptions(data.suggestions, !chosen && context.current.intent !== 'book')
        }
      } else if (data.error && res.status === 429) {
        reply = data.error
      }
    } catch {
      // keep the generic error reply
    }
    setMessages([...history, { role: 'assistant', content: reply, options }])
    setBusy(false)
  }

  // --- guided mode (no AI) ----------------------------------------------------
  const ask = (history: Message[], content: string) => setMessages([...history, { role: 'assistant', content }])

  const finishGuided = async (history: Message[]) => {
    const done = { ...answers.current, contactMethod: method }
    setGuided('done')
    setLead(done)
    ask(history, assistant.guided.done)
    if (!status?.email) {
      setDelivered(false)
      return
    }
    setBusy(true)
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ lead: done, context: context.current }),
      })
      setDelivered(res.ok && Boolean(((await res.json()) as { delivered?: boolean }).delivered))
    } catch {
      setDelivered(false)
    }
    setBusy(false)
  }

  const guidedAnswer = (text: string, history: Message[]) => {
    const a = answers.current
    switch (guided) {
      case 'contact': {
        const key = contactMethods.find((m) => m.value === method)?.field ?? 'phone'
        a[key] = text
        setGuided('name')
        return ask(history, assistant.guided.name)
      }
      case 'name':
        a.name = text
        if (context.current.industry) {
          a.businessType = industryName(context.current.industry)
          setGuided('organisation')
          return ask(history, assistant.guided.organisation)
        }
        setGuided('business')
        return ask(history, assistant.guided.business)
      case 'business':
        a.businessType = text
        setGuided('organisation')
        return ask(history, assistant.guided.organisation)
      case 'organisation':
        a.organisation = text
        setGuided('need')
        return ask(history, assistant.guided.need)
      case 'need':
        a.need = text
        return void finishGuided(history)
    }
  }

  // --- actions ---------------------------------------------------------------
  const chooseMethod = (value: ContactMethod, history: Message[]) => {
    setMethod(value)
    if (status?.ai) return void aiReply(history, value)
    setGuided('contact')
    ask(history, assistant.guided[value])
  }

  const onOption = (option: Option) => {
    if (busy) return
    // Options are answered once: drop them from the message that offered them.
    const base = messages.map((m) => ({ ...m, options: undefined }))
    const history: Message[] = [...base, { role: 'user', content: option.label }]
    if (option.action === 'book') {
      context.current = { ...context.current, intent: 'book' }
      if (method) return status?.ai ? void aiReply(history) : setMessages(history)
      return setMessages([...history, { role: 'assistant', content: assistant.bookPrompt, options: methodOptions }])
    }
    if (option.action.startsWith('method:')) return chooseMethod(option.action.slice(7) as ContactMethod, history)
    setMessages(history)
    if (status?.ai) void aiReply(history)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || busy || !status) return
    const history: Message[] = [...messages.map((m) => ({ ...m, options: undefined })), { role: 'user', content: text }]
    setInput('')
    if (status.ai) {
      setMessages(history)
      return void aiReply(history)
    }
    if (guided && guided !== 'done') return guidedAnswer(text, history)
    // Guided mode, nothing in progress: steer towards booking.
    setMessages([...history, { role: 'assistant', content: assistant.bookPrompt, options: methodOptions }])
  }

  const finished = guided === 'done' || (lead !== null && delivered === true)
  const lastOptions = messages[messages.length - 1]?.options
  const summary = lead ? leadSummary(lead, context.current) : ''

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex flex-col items-center gap-3 px-3 md:bottom-8">
      {open && (
        <div
          role="dialog"
          aria-label={assistant.title}
          data-lenis-prevent
          className="tone-light pointer-events-auto flex max-h-[min(38rem,calc(100svh-7.5rem))] w-full max-w-[26rem] flex-col overflow-hidden rounded-2xl border border-ink/20 bg-bg text-fg shadow-[0_20px_60px_rgb(0_0_0/0.45)]"
        >
          <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
            <div>
              <p className="text-sm font-semibold">{assistant.title}</p>
              <p className="label mt-0.5 text-muted">{status && !status.ai ? 'AI offline · quick questions' : assistant.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => askEmu.close()}
              aria-label="Close Ask Emu"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-line font-mono text-lg leading-none transition-colors hover:border-fg"
            >
              ×
            </button>
          </header>

          <div ref={log} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-4">
            {messages.map((m, i) => (
              <p
                key={i}
                className={cx(
                  'max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-relaxed',
                  m.role === 'user' ? 'ml-auto rounded-br-sm bg-fg text-bg' : 'rounded-bl-sm border border-line',
                )}
              >
                {m.content}
              </p>
            ))}

            {lastOptions && !busy && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an option">
                {lastOptions.map((o) => (
                  <button
                    key={o.action}
                    type="button"
                    onClick={() => onOption(o)}
                    className="min-h-10 cursor-pointer rounded-full border border-fg px-4 py-2 text-sm transition-colors hover:bg-fg hover:text-bg"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            )}

            {(busy || !status) && (
              <p className="label text-muted" role="status">
                {lead && delivered === null ? assistant.sending : 'Typing…'}
              </p>
            )}

            {lead && delivered !== null && (
              <div className="border border-fg p-4">
                <p className="label text-muted">{assistant.leadCardTitle}</p>
                <dl className="mt-3 space-y-1.5 text-sm">
                  {leadRows(lead).map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[7rem_1fr] gap-2">
                      <dt className="text-muted">{label}</dt>
                      <dd className="break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="label mt-4">{delivered ? `✓ ${assistant.delivered}` : assistant.notDelivered}</p>
                {!delivered && (
                  <div className="mt-3 flex flex-col gap-2">
                    <a href={whatsappUrl(summary)} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'min-h-11 w-full')}>
                      {assistant.sendWhatsapp}
                    </a>
                    <a href={fallbackMailto(lead, context.current)} className={buttonClass('ghost', 'min-h-11 w-full')}>
                      {assistant.sendEmail}
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line p-3">
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              disabled={finished && !status?.ai}
              placeholder={assistant.placeholder}
              aria-label={assistant.placeholder}
              autoComplete="off"
              enterKeyHint="send"
              className="min-h-11 flex-1 rounded-full border border-line bg-transparent px-4 text-base outline-none transition-colors focus:border-fg disabled:opacity-40"
            />
            <button
              type="submit"
              disabled={busy || !status || !input.trim()}
              aria-label="Send"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-fg text-bg transition-opacity disabled:cursor-default disabled:opacity-30"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M9 15V3M4 8l5-5 5 5" />
              </svg>
            </button>
          </form>
          <p className="px-5 pb-3 text-xs leading-snug text-muted">
            {status?.ai && `${assistant.privacyNote} `}
            <Link to="/privacy" className="underline underline-offset-2">
              Privacy
            </Link>
          </p>
        </div>
      )}

      <span className="ask-glow pointer-events-auto">
        <button
          type="button"
          onClick={() => askEmu.toggle()}
          aria-expanded={open}
          className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-semibold tracking-tight text-paper shadow-[0_8px_30px_rgb(0_0_0/0.18)]"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0c.4 3.9 2.1 5.6 8 8-5.9 2.4-7.6 4.1-8 8-.4-3.9-2.1-5.6-8-8 5.9-2.4 7.6-4.1 8-8Z" />
          </svg>
          {open ? 'Close' : assistant.button}
        </button>
      </span>
    </div>
  )
}
