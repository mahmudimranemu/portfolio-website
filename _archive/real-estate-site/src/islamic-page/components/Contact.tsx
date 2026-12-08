import { useState, type FormEvent } from 'react'
import { islamic, islamicWhatsappUrl } from '../../content/islamic'
import { mailtoUrl, site } from '../../content/site'
import { Button, buttonClass } from '../ui/Button'
import { Draft } from '../ui/Draft'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'organisation', label: 'Organisation', autoComplete: 'organization' },
  { name: 'need', label: 'What you need', autoComplete: 'off' },
] as const

type Values = Record<(typeof fields)[number]['name'], string>

const inputClass =
  'mt-2 block w-full rounded-none border-0 border-b border-line bg-transparent py-3 text-lg text-fg outline-none transition-colors focus:border-fg'

export function IslamicContact() {
  const { contact } = islamic
  const { contactDetails } = site
  const [values, setValues] = useState<Values>({ name: '', organisation: '', need: '' })

  // No backend: the form just opens WhatsApp with the three details pre-filled.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = [
      islamic.whatsappPrefill,
      `Name: ${values.name}`,
      `Organisation: ${values.organisation}`,
      `What we need: ${values.need}`,
    ].join('\n')
    window.open(islamicWhatsappUrl(text), '_blank', 'noopener')
  }

  return (
    <Section id="contact">
      <SectionHeading index="09" label={contact.label}>
        {contact.headline}
      </SectionHeading>

      <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={islamicWhatsappUrl()} target="_blank" rel="noopener noreferrer">
              {contact.whatsappCta}
            </Button>
            <Button href={mailtoUrl()} variant="ghost">
              {contact.emailCta}
            </Button>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-3 font-mono text-sm text-muted">
            {contactDetails.email}
            <Draft show={contactDetails.emailIsPlaceholder || contactDetails.whatsappIsPlaceholder}>
              Placeholder contact details
            </Draft>
          </p>
          {site.flags.showReplyPromise && <p className="mt-4 text-base text-muted">{site.contact.replyPromise}</p>}
        </Reveal>

        <Reveal>
          <form onSubmit={onSubmit} className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-base leading-relaxed text-muted">{contact.formIntro}</p>
            {fields.map((f) => (
              <label key={f.name} className="mt-6 block">
                <span className="label text-muted">{f.label}</span>
                {f.name === 'need' ? (
                  <textarea
                    required
                    name={f.name}
                    rows={3}
                    value={values.need}
                    onChange={(e) => setValues((v) => ({ ...v, need: e.target.value }))}
                    className={`${inputClass} resize-y`}
                  />
                ) : (
                  <input
                    required
                    name={f.name}
                    type="text"
                    autoComplete={f.autoComplete}
                    value={values[f.name]}
                    onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                    className={inputClass}
                  />
                )}
              </label>
            ))}
            <button type="submit" className={buttonClass('primary', 'mt-8 w-full cursor-pointer sm:w-auto')}>
              {contact.formSubmit}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
