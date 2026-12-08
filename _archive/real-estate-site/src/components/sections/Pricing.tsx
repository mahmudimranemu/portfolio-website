import { site } from '../../content/site'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function Pricing() {
  const { pricing } = site

  return (
    <Section id="pricing" tone="light">
      <SectionHeading index="06" label="How we work + pricing">
        {pricing.headline}
      </SectionHeading>

      <ol className="mt-14 grid gap-px border border-fg bg-fg md:mt-20 lg:grid-cols-3">
        {pricing.steps.map((step, i) => (
          <li key={step.name} className="bg-bg">
            <Reveal delay={i * 0.08} className="flex h-full flex-col p-6 md:p-9">
              <div className="flex items-baseline justify-between">
                <p className="label text-muted">Step {String(i + 1).padStart(2, '0')}</p>
                <p className="label text-muted">{step.time}</p>
              </div>
              <h3 className="display mt-8 text-4xl md:text-5xl">{step.name}</h3>
              <p className="mt-6 font-mono text-2xl tracking-tight md:text-[1.75rem]">{step.price}</p>
              <p className="label mt-2 min-h-4 text-muted">{step.priceNote}</p>
              <ul className="mt-8 space-y-3 border-t border-line pt-6 text-base leading-snug">
                {step.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.6em] block h-px w-3 shrink-0 bg-fg" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-10 grid gap-4 text-sm leading-relaxed text-muted md:grid-cols-2 md:gap-10 md:text-base">
        <p>{pricing.smallPrint}</p>
        <p>{pricing.addOns}</p>
      </Reveal>
    </Section>
  )
}
