import { createFileRoute } from '@tanstack/react-router'
import { ArrowLink, Closing, NamesStrip } from '../components/blocks/Blocks'
import { WorkGrid } from '../components/blocks/Clients'
import { IndustryTile, tileProps } from '../components/blocks/IndustryTile'
import { HeroActions, HeroParagraph, PageHero } from '../components/blocks/PageHero'
import { BookCallButton } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { industryServices, publishedIndustries } from '../content/industries'
import { site } from '../content/site'
import { jsonLd, seo } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () => ({
    ...seo({ title: `${site.name} | ${site.tagline}`, description: site.description, path: '/' }),
    scripts: [{ type: 'application/ld+json', children: jsonLd() }],
  }),
  component: Home,
})

function Home() {
  const { hero, names, belief, industries, work, closing } = site.home

  return (
    <>
      <PageHero full media="home/hero" eyebrow={hero.eyebrow} headline={hero.headline} strip={hero.proof} next="clients-strip">
        <HeroParagraph>{hero.sentence}</HeroParagraph>
        <HeroActions>
          <BookCallButton label={hero.cta} />
          <a href="#work" className="label inline-flex items-center gap-2 px-2 py-3 text-muted transition-colors hover:text-fg">
            {hero.secondary} <span aria-hidden="true">↓</span>
          </a>
        </HeroActions>
      </PageHero>

      <NamesStrip id="clients-strip" names={names.map((name) => ({ name }))} />

      <Section tone="light">
        <Reveal>
          <p className="label text-muted">One belief</p>
          <p className="display mt-6 max-w-6xl text-[clamp(2.125rem,5.6vw,5rem)]">{belief}</p>
        </Reveal>
      </Section>

      <Section id="industries">
        <SectionHeading index="01" label={industries.label}>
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
          <li>
            <Reveal delay={(publishedIndustries.length % 3) * 0.08} className="h-full">
              <IndustryTile name={industries.notSure.name} line={industries.notSure.line} to="/contact" size="card" />
            </Reveal>
          </li>
        </ul>
      </Section>

      <Section id="work" tone="light">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="02" label={work.label}>
            {work.headline}
          </SectionHeading>
          <Reveal>
            <ArrowLink to="/work">{work.all}</ArrowLink>
          </Reveal>
        </div>
        <div className="mt-14 md:mt-20">
          <WorkGrid allOrder={work.featured} limit={8} />
        </div>
      </Section>

      <Closing headline={closing.headline} text={closing.text} />
    </>
  )
}
