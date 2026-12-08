import { useState, type FormEvent } from 'react'
import { mailtoUrl, site, whatsappUrl } from '../../content/site'
import { Button, buttonClass } from '../ui/Button'
import { Draft } from '../ui/Draft'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', inputMode: 'text' },
  { name: 'website', label: 'Agency website', type: 'text', autoComplete: 'url', inputMode: 'url' },
  { name: 'whatsapp', label: 'WhatsApp number', type: 'tel', autoComplete: 'tel', inputMode: 'tel' },
] as const

type Values = Record<(typeof fields)[number]['name'], string>

export function Contact() {
  const { contact, contactDetails, flags } = site
  const [values, setValues] = useState<Values>({ name: '', website: '', whatsapp: '' })

  // No backend: the form just opens WhatsApp with the three details pre-filled.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = [
      contactDetails.whatsappPrefill,
      `Name: ${values.name}`,
      `Agency website: ${values.website}`,
      `WhatsApp: ${values.whatsapp}`,
    ].join('\n')
    window.open(whatsappUrl(text), '_blank', 'noopener')
  }

  return (
    <Section id="contact">
      <SectionHeading index="09" label="Contact">
        {contact.headline}
      </SectionHeading>

      <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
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
          {flags.showReplyPromise && <p className="mt-4 text-base text-muted">{contact.replyPromise}</p>}
        </Reveal>

        <Reveal>
          <form onSubmit={onSubmit} className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-base leading-relaxed text-muted">{contact.formIntro}</p>
            {fields.map((f) => (
              <label key={f.name} className="mt-6 block">
                <span className="label text-muted">{f.label}</span>
                <input
                  required
                  name={f.name}
                  type={f.type}
                  inputMode={f.inputMode}
                  autoComplete={f.autoComplete}
                  value={values[f.name]}
                  onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                  className="mt-2 block w-full rounded-none border-0 border-b border-line bg-transparent py-3 text-lg text-fg outline-none transition-colors focus:border-fg"
                />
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
