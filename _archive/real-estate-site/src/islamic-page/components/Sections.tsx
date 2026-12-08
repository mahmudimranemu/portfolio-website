import { useRef } from 'react'
import { islamic, islamicWhatsappUrl } from '../../content/islamic'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { Button } from '../ui/Button'
import { Draft } from '../ui/Draft'
import { Placeholder } from '../ui/Placeholder'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function Audience() {
  const { audience } = islamic
  return (
    <Section id="audience" tone="light">
      <SectionHeading index="01" label={audience.label}>
        {audience.headline}
      </SectionHeading>
      <ol className="mt-14 grid gap-px border border-fg bg-fg md:mt-20 lg:grid-cols-3">
        {audience.cards.map((card, i) => (
          <li key={card.title} className="bg-bg">
            <Reveal delay={i * 0.08} className="flex h-full flex-col p-6 md:p-9">
              <p className="label text-muted">{card.note ?? `For ${card.title.toLowerCase()}`}</p>
              <h3 className="display mt-8 text-4xl md:text-5xl">{card.title}</h3>
              <ul className="mt-8 space-y-3 border-t border-line pt-6 text-base leading-snug">
                {card.needs.map((need) => (
                  <li key={need} className="flex gap-3">
                    <span className="mt-[0.6em] block h-px w-3 shrink-0 bg-fg" aria-hidden="true" />
                    {need}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Services() {
  const { services } = islamic
  return (
    <Section id="services" tone="light">
      <SectionHeading index="02" label={services.label}>
        {services.headline}
      </SectionHeading>
      <div className="mt-14 grid gap-x-10 gap-y-16 md:mt-20 md:grid-cols-2">
        {services.items.map((item, i) => (
          <Reveal key={item.name}>
            <Placeholder kind={item.kind} label={item.placeholder} className="aspect-[16/10] w-full" />
            <p className="label mt-6 text-muted">Service {String(i + 1).padStart(2, '0')}</p>
            <h3 className="display mt-2 text-3xl md:text-4xl">{item.name}</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted md:text-lg">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Featured() {
  const { featured } = islamic
  return (
    <Section id="work">
      <SectionHeading index="03" label={`${featured.label} — ${featured.client}`}>
        {featured.headline}
      </SectionHeading>
      <Reveal className="mt-6">
        <Draft show={featured.clientUnconfirmed}>Masjid named once permission is confirmed</Draft>
      </Reveal>

      <div className="mt-14 grid gap-px border border-line bg-line md:mt-20 md:grid-cols-2 lg:grid-cols-4">
        {featured.rows.map((row, i) => (
          <Reveal key={row.label} delay={i * 0.08} className="bg-bg p-6 md:p-9">
            <p className="label flex items-center gap-3 text-muted">
              {row.label}
              <Draft show={row.unconfirmed} />
            </p>
            <p className="mt-5 text-lg leading-snug md:text-xl">{row.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 md:mt-24">
        <Placeholder kind="video" label={featured.videoPlaceholder} className="mx-auto aspect-video w-full max-w-5xl" />
      </Reveal>
    </Section>
  )
}

export function Seasons() {
  const { seasons } = islamic
  return (
    <Section id="seasons">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <SectionHeading index="04" label={seasons.label}>
            {seasons.headline}
          </SectionHeading>
          <Reveal>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">{seasons.intro}</p>
          </Reveal>
        </div>
        <Reveal className="self-start border-b border-line">
          {seasons.items.map((s) => (
            <div key={s.name} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
              <h3 className="display text-2xl md:text-3xl">{s.name}</h3>
              <p className="text-base leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

/** Same motion as the home page's System section: pins on desktop while the steps fill in along a drawing line. */
export function Process() {
  const root = useRef<HTMLElement>(null)
  const { process } = islamic

  useMotion(root, (mm) => {
    mm.add(MQ.pin, () => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1400', pin: true, scrub: 0.6 },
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
    <Section id="process" tone="light" ref={root} innerClassName="lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-24">
      <SectionHeading index="05" label={process.label}>
        {process.headline}
      </SectionHeading>

      <div className="relative mt-14 lg:mt-20">
        <div className="absolute left-0 right-0 top-[5px] hidden h-px bg-line lg:block" aria-hidden="true">
          <div data-line className="h-full origin-left bg-fg" />
        </div>

        <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {process.steps.map((step, i) => (
            <li key={step.name} data-step className="relative border-l border-fg pl-5 lg:border-l-0 lg:pl-0">
              <span data-node className="hidden size-[11px] rounded-full bg-fg lg:block" aria-hidden="true" />
              <p className="label text-muted lg:mt-6">Step {String(i + 1).padStart(2, '0')}</p>
              <h3 className="display mt-2 text-3xl lg:text-[2.5rem]">{step.name}</h3>
              <p className="mt-3 max-w-xs text-base leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export function Why() {
  const { why } = islamic
  return (
    <Section id="why">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <Placeholder label={why.portraitPlaceholder} className="aspect-[4/5] w-full max-w-md" />
        </Reveal>
        <div>
          <SectionHeading index="06" label={why.label}>
            {why.headline}
          </SectionHeading>
          <Reveal className="mt-12 border-b border-line">
            {why.points.map((p) => (
              <div key={p.title} className="border-t border-line py-6">
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted md:text-lg">{p.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

export function Pricing() {
  const { pricing } = islamic
  return (
    <Section id="pricing" tone="light">
      <SectionHeading index="07" label={pricing.label}>
        {pricing.headline}
      </SectionHeading>

      <ol className="mt-14 grid gap-px border border-fg bg-fg sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {pricing.items.map((item, i) => (
          <li key={item.name} className="bg-bg">
            <Reveal delay={(i % 3) * 0.08} className="flex h-full flex-col p-6 md:p-9">
              <p className="label text-muted">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="display mt-8 text-3xl md:text-4xl">{item.name}</h3>
              <p className="mt-6 font-mono text-xl tracking-tight md:text-2xl">{item.price ?? pricing.askForQuote}</p>
              {item.price && <Draft show={item.sample} className="mt-3 self-start">Sample price</Draft>}
            </Reveal>
          </li>
        ))}
        <li className="tone-dark bg-bg text-fg">
          <Reveal delay={0.16} className="flex h-full flex-col justify-between gap-8 p-6 md:p-9">
            <p className="text-base leading-relaxed text-muted md:text-lg">{pricing.intro}</p>
            <Button href={islamicWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="self-start">
              {pricing.askForQuote}
            </Button>
          </Reveal>
        </li>
      </ol>
    </Section>
  )
}
