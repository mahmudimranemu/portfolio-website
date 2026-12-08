import { site } from '../../content/site'
import { ButtonLink } from '../ui/Button'
import { CounterList } from '../ui/Counter'
import { Draft } from '../ui/Draft'
import { LaptopMockup } from '../ui/LaptopMockup'
import { Quote } from '../ui/Quote'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function CaseStudy() {
  const { caseStudy } = site

  return (
    <Section id="case-study">
      <SectionHeading index="03" label={`Case study — ${caseStudy.client}`}>
        {caseStudy.headline}
      </SectionHeading>

      <div className="mt-14 grid gap-px border border-line bg-line md:mt-20 md:grid-cols-3">
        {caseStudy.columns.map((col, i) => (
          <Reveal key={col.label} delay={i * 0.08} className="bg-bg p-6 md:p-9">
            <p className="label flex items-center gap-3 text-muted">
              {col.label}
              <Draft show={col.unconfirmed} />
            </p>
            <p className="mt-5 text-lg leading-snug md:text-xl">{col.text}</p>
          </Reveal>
        ))}
      </div>

      <CounterList items={caseStudy.counters} className="mt-16 md:mt-24" />

      <Quote {...caseStudy.quote} className="mt-16 md:mt-24" />

      <Reveal className="mt-16 md:mt-24">
        <LaptopMockup label={caseStudy.laptopPlaceholder} />
      </Reveal>

      <Reveal className="mt-12 flex justify-center">
        <ButtonLink to="/case-study/pqt">
          {caseStudy.cta} <span aria-hidden="true">→</span>
        </ButtonLink>
      </Reveal>
    </Section>
  )
}
