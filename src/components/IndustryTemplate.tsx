import { clientBySlug, clientsFor, type Client } from '../content/clients'
import { industryBySlug, type IndustrySlug } from '../content/industries'
import { pageFolder } from '../lib/media'
import { faqJsonLd, pageTitle, seo } from '../lib/seo'
import { ArrowLink, Closing, Engagements, Faq, NamesStrip, Problems, Solutions, Steps } from './blocks/Blocks'
import { CardGrid, ClientCard, PendingCard } from './blocks/Clients'
import { HeroActions, HeroParagraph, PageHero } from './blocks/PageHero'
import { BookCallButton } from './ui/Button'
import { Draft } from './ui/Draft'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

/** <head> for an industry page: title, description, FAQ structured data; unpublished pages are noindex. */
export function industryHead(slug: IndustrySlug) {
  const industry = industryBySlug(slug)
  const page = industry.page!
  const base = seo({
    title: pageTitle(page.title),
    description: page.description,
    path: industry.path,
    locale: page.lang === 'en-GB' ? 'en_GB' : undefined,
    noindex: !industry.published,
  })
  return { ...base, scripts: [{ type: 'application/ld+json', children: faqJsonLd(industry.path, page.faqs) }] }
}

/**
 * The industry page: nine blocks, always in this order —
 * Hero, Names strip, Problems, How I solve them, Clients and case studies,
 * How a project runs, Typical engagements, Questions, Closing.
 */
export function IndustryTemplate({ slug }: { slug: IndustrySlug }) {
  const industry = industryBySlug(slug)
  const page = industry.page!
  const { hero, clients } = page

  const named: Client[] = (clients.slugs ?? clientsFor(slug).map((c) => c.slug))
    .map((s) => clientBySlug(s))
    .filter((c): c is Client => !!c)
  const showAllLink = industry.published && clientsFor(slug).length >= 2

  return (
    <>
      <PageHero
        pattern={hero.pattern}
        media={`${pageFolder(industry.path)}/hero`}
        headline={hero.headline}
        eyebrow={
          <span className="flex flex-wrap items-center gap-3">
            {hero.eyebrow}
            {!industry.published && <Draft>Not published — waiting for two named clients</Draft>}
          </span>
        }
      >
        <HeroParagraph>{hero.paragraph}</HeroParagraph>
        <HeroActions>
          <BookCallButton />
        </HeroActions>
      </PageHero>

      <NamesStrip names={page.names.list} note={page.names.note} />

      <Problems index="01" items={page.problems} />

      <Solutions index="02" items={page.solutions} />

      <Section id="clients" tone="light">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="03" label="">
            Clients and case studies.
          </SectionHeading>
          {showAllLink && (
            <Reveal>
              <ArrowLink to="/work" search={{ industry: slug }}>
                All {industry.name.toLowerCase()} clients
              </ArrowLink>
            </Reveal>
          )}
        </div>
        <Reveal className="mt-14 md:mt-20">
          <CardGrid count={(clients.pending?.length ?? 0) + named.length}>
            {(clients.pending ?? []).map((p) => (
              <li key={p.name} className="bg-bg">
                <PendingCard name={p.name} />
              </li>
            ))}
            {named.map((client) => (
              <li key={client.slug} className="bg-bg">
                <ClientCard client={client} line={clients.lines?.[client.slug]} />
              </li>
            ))}
          </CardGrid>
        </Reveal>
      </Section>

      <Steps index="04" label={page.steps.label} items={page.steps.items} />

      <Engagements index="05" engagements={page.engagements} />

      <Faq index="06" items={page.faqs} />

      <Closing
        headline={page.closing}
        before={
          page.credential && (
            <Reveal className="mb-16 border-l border-fg pl-6 md:mb-24 md:pl-10">
              <p className="display max-w-4xl text-2xl leading-tight md:text-4xl">{page.credential}</p>
            </Reveal>
          )
        }
      />
    </>
  )
}
