import { useRef, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import type { IndustryPage } from '../../content/industries'
import { site, whatsappUrl } from '../../content/site'
import { MQ, ScrollTrigger, gsap, useMotion } from '../../lib/motion'
import { BookCallButton, Button } from '../ui/Button'
import { Draft } from '../ui/Draft'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { cx } from '../ui/cx'

type Named = { name: string; unconfirmed?: boolean }

/** Thin band of client names (text only until each client approves logo use). */
export function NamesStrip({ id, label = 'Clients include', names, note }: { id?: string; label?: string; names: Named[]; note?: string }) {
  return (
    <Section id={id} innerClassName="py-12 md:py-16">
      <Reveal>
        <p className="label text-muted">{label}</p>
        <ul className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-xl font-semibold tracking-tight md:text-3xl">
          {names.map((n, i) => (
            <li key={n.name} className="flex items-baseline gap-3">
              <span className={cx(n.unconfirmed && 'text-muted')}>{n.name}</span>
              <Draft show={!!n.unconfirmed} />
              {i < names.length - 1 && (
                <span className="text-muted/60" aria-hidden="true">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>
        {note && <p className="label mt-6 text-muted">{note}</p>}
      </Reveal>
    </Section>
  )
}

/** Three common situations and what changes. Each card lights up as it crosses the middle of the screen. */
type Heading = { label?: string; headline?: string }

export function Problems({ index, items, label = '', headline = 'Problems I solve.' }: { index: string; items: IndustryPage['problems'] } & Heading) {
  const list = useRef<HTMLOListElement>(null)

  useMotion(list, (mm) => {
    mm.add(MQ.motion, () => {
      const rows = Array.from(list.current?.querySelectorAll<HTMLElement>('[data-problem]') ?? [])
      const triggers = rows.map((row) =>
        ScrollTrigger.create({
          trigger: row,
          start: 'top 62%',
          end: 'bottom 38%',
          onToggle: (self) => (row.dataset.active = String(self.isActive)),
        }),
      )
      return () => {
        triggers.forEach((t) => t.kill())
        rows.forEach((row) => delete row.dataset.active)
      }
    })
  })

  return (
    <Section id="problems" tone="light">
      <SectionHeading index={index} label={label}>
        {headline}
      </SectionHeading>
      <ol ref={list} className="mt-14 space-y-5 md:mt-20 md:space-y-6">
        {items.map((p, i) => (
          <li key={p.situation}>
            <Reveal>
              <article
                data-problem
                className="group border border-line p-6 transition-colors duration-500 data-[active=true]:border-fg data-[active=true]:bg-fg data-[active=true]:text-bg md:grid md:grid-cols-[6rem_1fr] md:items-baseline md:p-9"
              >
                <span className="label opacity-60">{String(i + 1).padStart(2, '0')}</span>
                <div className="mt-3 md:mt-0">
                  <h3 className="display text-2xl md:text-4xl">{p.situation}</h3>
                  <p className="mt-4 flex gap-3 text-base leading-relaxed opacity-75 md:text-lg">
                    <span aria-hidden="true">→</span>
                    <span>{p.change}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/** Five services, each an outcome sentence, with a Book a call cell to complete the grid. */
export function Solutions({
  index,
  items,
  label = '',
  headline = 'How I solve them.',
  intro,
  itemLabel = (i) => String(i + 1).padStart(2, '0'),
}: { index: string; items: IndustryPage['solutions']; intro?: string; itemLabel?: (i: number) => string } & Heading) {
  return (
    <Section id="services">
      <SectionHeading index={index} label={label}>
        {headline}
      </SectionHeading>
      {intro && (
        <Reveal>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</p>
        </Reveal>
      )}
      <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.title} className="bg-bg">
            <Reveal delay={(i % 3) * 0.08} className="flex h-full flex-col p-6 md:p-9">
              <p className="label text-muted">{itemLabel(i)}</p>
              <h3 className="display mt-8 text-3xl md:text-4xl">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{item.text}</p>
            </Reveal>
          </li>
        ))}
        <li className="tone-light bg-bg text-fg">
          <Reveal delay={0.16} className="flex h-full flex-col justify-between gap-8 p-6 md:p-9">
            <div>
              <p className="display text-3xl md:text-4xl">{site.home.industries.notSure.name}</p>
              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{site.home.industries.notSure.line}</p>
            </div>
            <BookCallButton className="self-start" />
          </Reveal>
        </li>
      </ol>
    </Section>
  )
}

/**
 * Three steps told as a scene. Same motion as the pinned system section on the original home page:
 * pins on large screens while the steps fill in along a drawing line; rises in elsewhere.
 */
const stepCols = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' } as const

export function Steps({
  index,
  label,
  headline,
  items,
  id = 'process',
}: {
  index: string
  /** Shown as the display heading when there is no `headline`, otherwise as the small label. */
  label: string
  headline?: string
  items: Array<{ title: string; text: string }>
  id?: string
}) {
  const cols = stepCols[items.length as keyof typeof stepCols] ?? 'lg:grid-cols-3'
  const root = useRef<HTMLElement>(null)

  useMotion(root, (mm) => {
    mm.add(MQ.pin, () => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1200', pin: true, scrub: 0.6 },
      })
      tl.fromTo('[data-line]', { scaleX: 0 }, { scaleX: 1, duration: steps.length }, 0)
      steps.forEach((step, i) => {
        tl.fromTo(step, { opacity: 0.22 }, { opacity: 1, duration: 0.6 }, i)
        tl.fromTo(step.querySelector('[data-node]'), { scale: 0.3 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, i)
      })
      tl.to({}, { duration: 0.4 })
    })

    mm.add(MQ.noPin, () => {
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        gsap.fromTo(
          step,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 88%', once: true } },
        )
      })
    })
  })

  return (
    <Section id={id} ref={root} innerClassName="lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-24">
      <SectionHeading index={index} label={headline ? label : ''}>
        {headline ?? `${label}.`}
      </SectionHeading>

      <div className="relative mt-14 lg:mt-20">
        <div className="absolute left-0 right-0 top-[5px] hidden h-px bg-line lg:block" aria-hidden="true">
          <div data-line className="h-full origin-left bg-fg" />
        </div>
        <ol className={cx('grid gap-12 lg:gap-10', cols)}>
          {items.map((step, i) => (
            <li key={step.title} data-step className="relative border-l border-fg pl-5 lg:border-l-0 lg:pl-0">
              <span data-node className="hidden size-[11px] rounded-full bg-fg lg:block" aria-hidden="true" />
              <p className="label text-muted lg:mt-6">Step {String(i + 1).padStart(2, '0')}</p>
              <h3 className={cx('display mt-2 text-3xl', items.length > 3 ? 'lg:text-[1.75rem]' : 'lg:text-[2.75rem]')}>{step.title}</h3>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-muted md:text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/** Typical engagements: a short price table (UK pages, fixed packages) or "Scoped per project." */
export function Engagements({ index, engagements }: { index: string; engagements: IndustryPage['engagements'] }) {
  const { rows, note } = engagements
  return (
    <Section id="engagements" tone="light">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <SectionHeading index={index} label={rows ? '' : 'Typical engagements'}>
            {rows ? 'Typical engagements.' : note}
          </SectionHeading>
          <Reveal>
            {rows && <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">{note}</p>}
            <div className="mt-9">
              <BookCallButton />
            </div>
          </Reveal>
        </div>
        {rows && (
          <Reveal className="self-start border-b border-fg">
            {rows.map((row) => (
              <div key={row.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-fg py-6">
                <h3 className="text-lg font-medium md:text-xl">{row.name}</h3>
                <p className="flex items-center gap-3 font-mono text-lg tracking-tight md:text-xl">
                  <Draft show={!!row.unconfirmed}>To set</Draft>
                  {row.price}
                </p>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </Section>
  )
}

export function Faq({ index, items }: { index: string; items: IndustryPage['faqs'] }) {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <SectionHeading index={index} label="">
          Questions.
        </SectionHeading>
        <Reveal className="self-start border-b border-line">
          {items.map((item) => (
            <details key={item.q} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-medium leading-snug md:text-xl">
                <span>
                  {item.q} <Draft show={!!item.unconfirmed} className="ml-2" />
                </span>
                <span
                  className="mt-1 block shrink-0 font-mono text-xl leading-none transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-base leading-relaxed text-muted md:text-lg">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

/** Closing call to action: one sentence, Book a call and WhatsApp. */
export function Closing({ headline, text, before }: { headline: string; text?: string; before?: ReactNode }) {
  return (
    <Section id="book">
      {before}
      <Reveal>
        <p className="label text-muted">Book a call</p>
        <p className="display mt-5 max-w-5xl text-[clamp(2rem,5vw,4.25rem)]">{headline}</p>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{text}</p>}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <BookCallButton />
          <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="ghost">
            WhatsApp
          </Button>
        </div>
        {site.flags.showReplyPromise && <p className="mt-6 text-base text-muted">{site.contact.replyPromise}</p>}
      </Reveal>
    </Section>
  )
}

/** "See all" style text link with an arrow. */
export function ArrowLink({ children, to, search }: { children: ReactNode; to: '/work' | '/contact'; search?: { industry?: string } }) {
  return (
    <Link to={to} search={search as never} className="label inline-flex items-center gap-2 border-b border-line pb-1 text-fg transition-colors hover:border-fg">
      {children} <span aria-hidden="true">→</span>
    </Link>
  )
}
