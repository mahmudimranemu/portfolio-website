import { createFileRoute } from '@tanstack/react-router'
import { site } from '../content/site'
import { seo } from '../lib/seo'
import { Draft } from '../components/ui/Draft'
import { PageHero } from '../components/blocks/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

export const Route = createFileRoute('/privacy')({
  head: () =>
    seo({
      title: `Privacy | ${site.name}`,
      description: 'What this website collects (very little) and what happens when you contact me.',
      path: '/privacy',
    }),
  component: PrivacyPage,
})

// Describes what the site actually does today. Update when analytics, a booking calendar or Ask Emu change.
const notes = [
  {
    title: 'What this website collects',
    text: 'Nothing by itself. There are no analytics, no advertising trackers and no cookies set by this site. Fonts are served from this site, not from a third party.',
  },
  {
    title: 'Ask Emu, the AI assistant',
    text: 'What you type into Ask Emu is sent to this website\'s server and on to Groq, the company whose AI model writes the replies, only to produce those replies. If you share a website link, the server opens that public page and passes its text to the AI so it can talk about your business. The conversation is kept in your browser tab and is gone when you close or reload the page. When you give your name and contact details, they are emailed to me with the conversation and the page you were on, so I can reply. When the AI is offline, Ask Emu asks a few fixed questions instead.',
  },
  {
    title: 'The contact and audit forms',
    text: 'When you press send, what you typed is emailed to me from this website\'s server. If that is not possible, your email app or WhatsApp opens with the message ready, and nothing is sent until you press send there.',
  },
  {
    title: 'What I do with your details',
    text: 'I receive your name, contact details and what you tell me about your business. I use them only to reply to you and to discuss working together. I do not sell them or pass them on, other than the email and AI services named above that carry them.',
  },
  {
    title: 'Removing your details',
    text: 'Ask me by WhatsApp or email and I will delete your messages and contact details.',
  },
  {
    title: 'Changes',
    text: 'If I add analytics, a booking calendar or anything else that collects data, or change what Ask Emu collects, this page will be updated first.',
  },
]

function PrivacyPage() {
  return (
    <>
      <PageHero
        compact
        media="privacy/hero"
        eyebrow={
          <span className="flex items-center gap-3">
            Privacy <Draft>Draft — review before launch</Draft>
          </span>
        }
        headline="A short privacy note."
       />
      <Section innerClassName="max-w-3xl">
        <Reveal eager delay={0.15} className="border-b border-line">
          {notes.map((note) => (
            <section key={note.title} className="border-t border-line py-7">
              <h2 className="text-lg font-medium md:text-xl">{note.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">{note.text}</p>
            </section>
          ))}
        </Reveal>
        <p className="mt-8 flex flex-wrap items-center gap-3 font-mono text-sm text-muted">
          Contact: {site.contactDetails.email}
          <Draft show={site.contactDetails.emailIsPlaceholder}>Placeholder</Draft>
        </p>
      </Section>
    </>
  )
}
