import { createFileRoute } from '@tanstack/react-router'
import { ArrowLink, Closing, Faq, Solutions, Steps } from '../components/blocks/Blocks'
import { CardGrid, ClientCard } from '../components/blocks/Clients'
import { IndustryTile, tileProps } from '../components/blocks/IndustryTile'
import { LogoWall } from '../components/blocks/LogoWall'
import { HeroActions, HeroParagraph, PageHero } from '../components/blocks/PageHero'
import { BookCallButton } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { bangladesh as bd } from '../content/bangladesh'
import { clientBySlug, clientsIn, type Client } from '../content/clients'
import { industryServices, publishedIndustries } from '../content/industries'
import { faqJsonLd, pageTitle, seo } from '../lib/seo'

export const Route = createFileRoute('/bd')({
  head: () => ({
    ...seo({ title: pageTitle(bd.title), description: bd.description, path: '/bd', locale: 'en_BD' }),
    scripts: [{ type: 'application/ld+json', children: faqJsonLd('/bd', bd.faqs) }],
  }),
  component: Bangladesh,
})

function Bangladesh() {
  const { hero, logos, work, industries, steps } = bd
  const wall = logos.slugs.map((s) => clientBySlug(s)).filter((c): c is Client => !!c)
  const stories = clientsIn('Bangladesh').filter((c) => c.caseStudy)

  return (
    <>
      <PageHero full media="bd/hero" eyebrow={hero.eyebrow} headline={hero.headline} next="clients-strip">
        <HeroParagraph>{hero.paragraph}</HeroParagraph>
        <HeroActions>
          <BookCallButton label={hero.cta} />
          <a href="#work" className="label inline-flex items-center gap-2 px-2 py-3 text-muted transition-colors hover:text-fg">
            {hero.secondary} <span aria-hidden="true">↓</span>
          </a>
        </HeroActions>
      </PageHero>

      <LogoWall id="clients-strip" label={logos.label} clients={wall} note={logos.note} />

      <Solutions index="01" headline="What I do." items={bd.services} />

      <Section id="work">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="02" label={work.label}>
            {work.headline}
          </SectionHeading>
          <Reveal>
            <ArrowLink to="/work">All clients</ArrowLink>
          </Reveal>
        </div>
        <Reveal className="mt-14 md:mt-20">
          <CardGrid count={stories.length}>
            {stories.map((client) => (
              <li key={client.slug} className="bg-bg">
                <ClientCard client={client} />
              </li>
            ))}
          </CardGrid>
        </Reveal>
      </Section>

      <Section id="industries">
        <SectionHeading index="03" label={industries.label}>
          {industries.headline}
        </SectionHeading>
        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {publishedIndustries.map((industry, i) => (
            <li key={industry.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <IndustryTile {...tileProps(industry, i)} line={industry.card} size="card" services={industryServices(industry)} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-12">
          <ArrowLink to="/contact">{industries.notSure}</ArrowLink>
        </Reveal>
      </Section>

      <Steps index="04" label={steps.label} items={steps.items} />

      <Faq index="05" items={bd.faqs} />

      <Closing headline={bd.closing.headline} />
    </>
  )
}
