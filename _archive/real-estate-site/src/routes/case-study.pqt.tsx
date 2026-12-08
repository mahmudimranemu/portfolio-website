import { createFileRoute } from '@tanstack/react-router'
import { pqt } from '../content/caseStudy'
import { site } from '../content/site'
import { seo } from '../lib/seo'
import { Button } from '../components/ui/Button'
import { CounterList } from '../components/ui/Counter'
import { Draft } from '../components/ui/Draft'
import { LaptopMockup } from '../components/ui/LaptopMockup'
import { PhoneMockup } from '../components/ui/PhoneMockup'
import { Placeholder } from '../components/ui/Placeholder'
import { Quote } from '../components/ui/Quote'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Route = createFileRoute('/case-study/pqt')({
  head: () => seo({ title: `${pqt.title} | ${site.brand}`, description: pqt.description, path: '/case-study/pqt' }),
  component: CaseStudyPage,
})

function CaseStudyPage() {
  const { caseStudy } = site

  return (
    <>
      <Section className="border-t-0" innerClassName="pt-36 md:pt-48">
        <Reveal eager>
          <p className="label text-muted">Case study — {caseStudy.client}</p>
          <h1 className="display mt-5 max-w-6xl text-[clamp(2.25rem,6.4vw,5.75rem)]">{caseStudy.headline}</h1>
        </Reveal>

        <div className="mt-16 grid gap-px border border-line bg-line md:mt-24 md:grid-cols-2">
          <Reveal eager delay={0.15} className="bg-bg p-6 md:p-9">
            <h2 className="label text-muted">{pqt.client.label}</h2>
            <p className="mt-5 text-lg leading-snug md:text-xl">{pqt.client.text}</p>
          </Reveal>
          <Reveal eager delay={0.25} className="bg-bg p-6 md:p-9">
            <h2 className="label flex items-center gap-3 text-muted">
              {pqt.challenge.label} <Draft show={pqt.challenge.unconfirmed} />
            </h2>
            <p className="mt-5 text-lg leading-snug md:text-xl">{pqt.challenge.text}</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 md:mt-24">
          <LaptopMockup label={caseStudy.laptopPlaceholder} />
        </Reveal>
      </Section>

      <Section tone="light">
        <SectionHeading index="01" label="The system">
          {pqt.systemHeadline}
        </SectionHeading>
        <ol className="mt-14 grid gap-px border border-fg bg-fg md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {pqt.blocks.map((block, i) => (
            <li key={block.name} className="bg-bg">
              <Reveal className="flex h-full flex-col p-6 md:p-8">
                <p className="label text-muted">Part {String(i + 1).padStart(2, '0')}</p>
                <h3 className="display mt-4 text-2xl md:text-3xl">{block.name}</h3>
                <p className="mt-3 min-h-12 text-base leading-relaxed text-muted">
                  {block.text ?? <Draft>Details to be added</Draft>}
                </p>
                <Placeholder label={`${block.name} screen (blurred)`} className="mt-6 aspect-[4/3] w-full" />
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <SectionHeading index="02" label="Process">
              {pqt.process.headline}
            </SectionHeading>
            <Reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              <p>{pqt.process.intro}</p>
            </Reveal>
            <ol className="mt-12 border-b border-line">
              {pqt.process.steps.map((step, i) => (
                <li key={step.name} className="border-t border-line">
                  <Reveal className="grid grid-cols-[3rem_1fr] gap-4 py-6 md:grid-cols-[4rem_10rem_1fr]">
                    <span className="label pt-1.5 text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="display text-2xl">{step.name}</h3>
                    <p className="col-start-2 text-base leading-relaxed text-muted md:col-start-3">{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <Reveal className="self-center">
            <PhoneMockup label={caseStudy.phonePlaceholder} />
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading index="03" label="Results">
          {pqt.results.headline}
        </SectionHeading>
        <Reveal className="mt-8 max-w-3xl text-xl leading-snug md:text-3xl">
          <p>{pqt.results.text}</p>
        </Reveal>
        <CounterList items={caseStudy.counters} className="mt-16" />
        <p className="mt-10">
          <Draft>{pqt.results.pendingNote}</Draft>
        </p>

        <Quote {...caseStudy.quote} className="mt-16 md:mt-24" />

        <Reveal className="mt-20 flex flex-col items-start gap-6 border-t border-line pt-10 md:flex-row md:items-center md:justify-between">
          <p className="display max-w-2xl text-2xl md:text-4xl">{site.contact.headline}</p>
          <Button href="/#contact" className="shrink-0">
            {site.hero.primaryCta}
          </Button>
        </Reveal>
      </Section>
    </>
  )
}
