import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { site, whatsappUrl } from '../content/site'
import { emptyLead, leadRows, leadSummary, type Lead } from '../lib/lead'
import { Draft } from './ui/Draft'
import { buttonClass } from './ui/Button'
import { cx } from './ui/cx'

type Message = { role: 'assistant' | 'user'; content: string }
// 'ai' = replies come from the server function; 'guided' = fixed questions, no AI (static host or no API key).
type Mode = 'ai' | 'guided'

const { assistant } = site

async function detectMode(): Promise<Mode> {
  try {
    const res = await fetch('/api/chat', { headers: { accept: 'application/json' } })
    if (!res.ok) return 'guided'
    const data: { enabled?: boolean } = await res.json()
    return data.enabled ? 'ai' : 'guided'
  } catch {
    return 'guided'
  }
}

export function AskAI() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<Mode | null>(null)
  const [messages, setMessages] = useState<Array<Message>>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [lead, setLead] = useState<Lead | null>(null)
  const [delivered, setDelivered] = useState(false)
  const [step, setStep] = useState(0)
  const answers = useRef<Lead>({ ...emptyLead })
  const log = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)

  // First open: find out whether the AI server is available, then show the matching greeting.
  useEffect(() => {
    if (!open || mode) return
    let cancelled = false
    detectMode().then((found) => {
      if (cancelled) return
      setMode(found)
      setMessages([{ role: 'assistant', content: found === 'ai' ? assistant.greeting : assistant.guidedGreeting }])
    })
    return () => {
      cancelled = true
    }
  }, [open, mode])

  useEffect(() => {
    if (!open) return
    field.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight })
  }, [messages, lead, busy, open])

  const guidedReply = (text: string, history: Array<Message>) => {
    const { field: key } = assistant.guided[step]
    answers.current[key as keyof Lead] = key === 'email' && /^skip$/i.test(text) ? '' : text
    const next = assistant.guided[step + 1]
    setStep(step + 1)
    if (next) {
      setMessages([...history, { role: 'assistant', content: next.question }])
    } else {
      setLead({ ...answers.current })
      setMessages([...history, { role: 'assistant', content: assistant.guidedDone }])
    }
  }

  const aiReply = async (history: Array<Message>) => {
    setBusy(true)
    let reply = assistant.error
    try {
      // The greeting is part of the server's instructions, so it is not sent back.
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(1) }),
      })
      const data: { reply?: string; lead?: Lead; delivered?: boolean; error?: string } = await res.json()
      if (res.ok && data.reply) {
        reply = data.reply
        if (data.lead) {
          setLead(data.lead)
          setDelivered(Boolean(data.delivered))
        }
      } else if (res.status === 429 && data.error) {
        reply = data.error
      }
    } catch {
      // keep the generic error reply
    }
    setMessages([...history, { role: 'assistant', content: reply }])
    setBusy(false)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || busy || !mode) return
    const history: Array<Message> = [...messages, { role: 'user', content: text }]
    setMessages(history)
    setInput('')
    if (mode === 'guided') {
      if (step < assistant.guided.length) guidedReply(text, history)
    } else {
      void aiReply(history)
    }
  }

  const guidedFinished = mode === 'guided' && step >= assistant.guided.length
  const summary = lead ? leadSummary(lead) : ''
  const mailto = `mailto:${site.contactDetails.email}?subject=${encodeURIComponent('Free lead-leak check')}&body=${encodeURIComponent(summary)}`

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex flex-col items-center gap-3 px-3 md:bottom-8">
      {open && (
        <div
          role="dialog"
          aria-label={assistant.title}
          data-lenis-prevent
          className="tone-light pointer-events-auto flex max-h-[min(36rem,calc(100svh-7.5rem))] w-full max-w-[26rem] flex-col overflow-hidden rounded-2xl border border-ink/20 bg-bg text-fg shadow-[0_20px_60px_rgb(0_0_0/0.45)]"
        >
          <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
            <div>
              <p className="text-sm font-semibold">{assistant.title}</p>
              <p className="label mt-0.5 text-muted">{mode === 'guided' ? 'AI offline · quick questions' : assistant.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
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
            {(busy || !mode) && (
              <p className="label text-muted" role="status">
                Typing…
              </p>
            )}

            {lead && (
              <div data-lead-card className="border border-fg p-4">
                <p className="label text-muted">{assistant.leadCardTitle}</p>
                <dl className="mt-3 space-y-1.5 text-sm">
                  {leadRows(lead).map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-2">
                      <dt className="text-muted">{label}</dt>
                      <dd className="break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="label mt-4 text-muted">{delivered ? assistant.delivered : assistant.notDelivered}</p>
                <div className="mt-3 flex flex-col gap-2">
                  <a href={whatsappUrl(summary)} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'min-h-11 w-full')}>
                    {assistant.sendWhatsapp}
                  </a>
                  <a href={mailto} className={buttonClass('ghost', 'min-h-11 w-full')}>
                    {assistant.sendEmail}
                  </a>
                </div>
                <Draft
                  show={site.contactDetails.whatsappIsPlaceholder || site.contactDetails.emailIsPlaceholder}
                  className="mt-3"
                >
                  Placeholder contact details
                </Draft>
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line p-3">
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              disabled={guidedFinished}
              placeholder={assistant.placeholder}
              aria-label={assistant.placeholder}
              autoComplete="off"
              enterKeyHint="send"
              className="min-h-11 flex-1 rounded-full border border-line bg-transparent px-4 text-base outline-none transition-colors focus:border-fg disabled:opacity-40"
            />
            <button
              type="submit"
              disabled={busy || !mode || guidedFinished || !input.trim()}
              aria-label="Send"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-fg text-bg transition-opacity disabled:cursor-default disabled:opacity-30"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M9 15V3M4 8l5-5 5 5" />
              </svg>
            </button>
          </form>
          <p className="px-5 pb-3 text-xs leading-snug text-muted">
            {mode === 'ai' && `${assistant.privacyNote} `}
            <Link to="/privacy" className="underline underline-offset-2">
              Privacy
            </Link>
          </p>
        </div>
      )}

      <span className="ask-glow pointer-events-auto">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-semibold tracking-tight text-paper shadow-[0_8px_30px_rgb(0_0_0/0.45)]"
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
