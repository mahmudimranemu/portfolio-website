import { useState, type FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { HeroParagraph, PageHero } from '../components/blocks/PageHero'
import { Button, buttonClass } from '../components/ui/Button'
import { Draft } from '../components/ui/Draft'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { mailtoUrl, site, whatsappUrl } from '../content/site'
import { askEmu } from '../lib/askEmu'
import { leadSummary, type Lead, type LeadContext } from '../lib/lead'
import { submitLead } from '../lib/submitLead'
import { pageTitle, seo } from '../lib/seo'

export const Route = createFileRoute('/contact')({
  head: () =>
    seo({
      title: pageTitle(site.contact.title),
      description: 'Tell me what you want fixed: a few short fields, or ask Emu. I reply within 24 hours.',
      path: '/contact',
    }),
  component: ContactPage,
})

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', type: 'text', required: true },
  { name: 'reach', label: 'Email or WhatsApp number', autoComplete: 'email', type: 'text', required: true },
  { name: 'organisation', label: 'Organisation', autoComplete: 'organization', type: 'text', required: true },
  { name: 'website', label: 'Website (if you have one)', autoComplete: 'url', type: 'text', required: false },
] as const

// Moved here from the old sector-page enquiry form, as optional fields.
const optional = [
  { name: 'budget', label: 'Budget' },
  { name: 'timeline', label: 'Timeline' },
  { name: 'source', label: 'How did you find me?' },
] as const

type Key = (typeof fields)[number]['name'] | (typeof optional)[number]['name'] | 'fix'
type Values = Record<Key, string>

const inputClass =
  'mt-2 block w-full rounded-none border-0 border-b border-line bg-transparent py-3 text-lg text-fg outline-none transition-colors focus:border-fg'

function toLead(v: Values): Partial<Lead> {
  const isEmail = v.reach.includes('@')
  return {
    name: v.name,
    contactMethod: isEmail ? 'email' : 'whatsapp',
    email: isEmail ? v.reach : '',
    whatsapp: isEmail ? '' : v.reach,
    organisation: v.organisation,
    website: v.website,
    need: v.fix,
    budget: v.budget,
    timeline: v.timeline,
    notes: v.source ? `Found via: ${v.source}` : '',
  }
}

function ContactPage() {
  const { contact, contactDetails, flags } = site
  const [values, setValues] = useState<Values>({ name: '', reach: '', organisation: '', website: '', fix: '', budget: '', timeline: '', source: '' })
  const [honeypot, setHoneypot] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const set = (key: Key) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value }))
  const context: LeadContext = { page: '/contact', cta: 'Contact form', intent: 'contact' }

  // Emailed to Gmail by the server. Without a server, falls back to the visitor's email app or WhatsApp.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value
    const lead = toLead(values)
    const summary = leadSummary({ ...(lead as Lead) }, context)
    if (via === 'whatsapp') {
      window.open(whatsappUrl(summary), '_blank', 'noopener')
      return
    }
    setState('sending')
    if (await submitLead(lead, context, honeypot)) return setState('sent')
    setState('failed')
    window.location.href = mailtoUrl(`Enquiry from ${values.organisation || values.name}`, summary)
  }

  return (
    <>
      <PageHero compact media="contact/hero" eyebrow={contact.title} headline={contact.headline}>
        <HeroParagraph>{contact.intro}</HeroParagraph>
      </PageHero>
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal eager>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={() => askEmu.open({ intent: 'book', cta: 'Ask Emu (Contact page)' })} className={buttonClass('primary', 'cursor-pointer')}>
                {site.assistant.button}
              </button>
              {contactDetails.calendarUrl ? (
                <Button href={contactDetails.calendarUrl} target="_blank" rel="noopener noreferrer" variant="ghost">
                  {contact.calendarCta}
                </Button>
              ) : null}
              <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="ghost">
                {contact.whatsappCta}
              </Button>
              <Button href={mailtoUrl()} variant="ghost">
                {contact.emailCta}
              </Button>
            </div>
            {!contactDetails.calendarUrl && <Draft className="mt-5">{contact.calendarMissing}</Draft>}
            <p className="mt-6 font-mono text-sm text-muted">{contactDetails.email}</p>
            {flags.showReplyPromise && <p className="mt-3 text-base text-muted">{contact.replyPromise}</p>}
          </Reveal>

          <Reveal eager delay={0.15}>
            {state === 'sent' ? (
              <div role="status" className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <p className="display text-3xl md:text-4xl">Thanks, {values.name.split(' ')[0]}.</p>
                <p className="mt-4 text-lg leading-relaxed text-muted">Your message is with Emu. {contact.replyPromise}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                {fields.map((f) => (
                  <label key={f.name} className="mt-6 block first:mt-0">
                    <span className="label text-muted">{f.label}</span>
                    <input
                      required={f.required}
                      name={f.name}
                      type={f.type}
                      autoComplete={f.autoComplete}
                      value={values[f.name]}
                      onChange={set(f.name)}
                      className={inputClass}
                    />
                  </label>
                ))}
                <label className="mt-6 block">
                  <span className="label text-muted">What do you want fixed?</span>
                  <textarea required name="fix" rows={3} value={values.fix} onChange={set('fix')} className={`${inputClass} resize-y`} />
                </label>
                {/* Spam trap: hidden from people, filled in by bots. */}
                <input
                  type="text"
                  name="company_url"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="absolute -left-[9999px] size-px opacity-0"
                />

                <details className="group mt-8 border-t border-line pt-5">
                  <summary className="label flex cursor-pointer list-none items-center justify-between text-muted">
                    {contact.optionalLabel}
                    <span className="font-mono text-base transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  {optional.map((f) => (
                    <label key={f.name} className="mt-6 block">
                      <span className="label text-muted">{f.label}</span>
                      <input name={f.name} type="text" value={values[f.name]} onChange={set(f.name)} className={inputClass} />
                    </label>
                  ))}
                </details>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <button type="submit" value="send" disabled={state === 'sending'} className={buttonClass('primary', 'cursor-pointer disabled:opacity-50')}>
                    {state === 'sending' ? 'Sending…' : 'Send to Emu'}
                  </button>
                  <button type="submit" value="whatsapp" className={buttonClass('ghost', 'cursor-pointer')}>
                    {contact.sendWhatsapp}
                  </button>
                </div>
                {state === 'failed' && (
                  <p className="mt-4 text-sm text-muted" role="status">
                    Couldn't send it from the site, so your email app has opened with the message ready to send.
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </Section>
    </>
  )
}
