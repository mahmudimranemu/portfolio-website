import { createFileRoute, notFound } from '@tanstack/react-router'
import { Closing } from '../components/blocks/Blocks'
import { CardGrid, ClientCard } from '../components/blocks/Clients'
import { HeroParagraph, PageHero } from '../components/blocks/PageHero'
import { Draft } from '../components/ui/Draft'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { clientBySlug, clients } from '../content/clients'
import { industryBySlug } from '../content/industries'
import { pageTitle, seo } from '../lib/seo'

// Case study: tags, intro, why they came, what was delivered, my role, related.
// "Approach" and any block that would need an invented detail are left out.
export const Route = createFileRoute('/work_/$client')({
  loader: ({ params }) => {
    const client = clientBySlug(params.client)
    if (!client || !client.caseStudy) throw notFound()
    return client
  },
  head: ({ loaderData: client }) =>
    client
      ? seo({
          title: pageTitle(`${client.name} case study`),
          description: client.intro ?? `${client.name}: ${client.line}`,
          path: `/work/${client.slug}`,
        })
      : {},
  component: CaseStudyPage,
})

function CaseStudyPage() {
  const client = Route.useLoaderData()
  const industry = industryBySlug(client.industry)
  const related = clients.filter((c) => c.industry === client.industry && c.caseStudy && c.slug !== client.slug).slice(0, 3)

  const jumps = [
    { id: 'intro', label: 'Intro' },
    ...(client.why ? [{ id: 'why', label: 'Why they came' }] : []),
    { id: 'delivered', label: 'Delivered' },
    ...(client.role ? [{ id: 'role', label: 'My role' }] : []),
  ]

  return (
    <>
      {/* The case study's own hero, then its cover, then the shared home hero. */}
      <PageHero
        compact
        media={[`work/${client.slug}/hero`, `work/${client.slug}/cover`]}
        eyebrow={
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {industry.name} · {client.country}
            <Draft show={!!client.countryUnconfirmed} />
          </span>
        }
        headline={client.name}
      >
        <HeroParagraph>{client.intro ?? client.line}</HeroParagraph>
      </PageHero>
      <Section id="intro" innerClassName="py-10 md:py-12">
        <Reveal eager>
          <nav aria-label="On this page" className="flex flex-wrap gap-2 border-t border-line pt-6">
            {jumps.map((j) => (
              <a key={j.id} href={`#${j.id}`} className="label rounded-full border border-line px-4 py-2 text-muted transition-colors hover:border-fg hover:text-fg">
                {j.label}
              </a>
            ))}
          </nav>
        </Reveal>
      </Section>

      {client.why && (
        <Section id="why" tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <SectionHeading index="01" label="">
              Why they came to me.
            </SectionHeading>
            <Reveal>
              <p className="text-xl leading-snug md:text-2xl">{client.why.text}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {client.why.tags.map((tag) => (
                  <li key={tag} className="label rounded-full border border-fg px-3 py-1.5">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>
      )}

      <Section id="delivered">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <SectionHeading index={client.why ? '02' : '01'} label="">
            What was delivered.
          </SectionHeading>
          <Reveal className="self-start border-b border-line">
            {client.delivered.map((item, i) => (
              <div key={item} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-line py-5">
                <span className="label text-muted">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-lg md:text-xl">{item}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {client.role && (
        <Section id="role" tone="light">
          <Reveal className="border-l border-fg pl-6 md:pl-10">
            <p className="label text-muted">My role</p>
            <p className="display mt-5 max-w-4xl text-2xl leading-tight md:text-4xl">{client.role}</p>
          </Reveal>
        </Section>
      )}

      {related.length > 0 && (
        <Section>
          <SectionHeading label="">Related case studies.</SectionHeading>
          <Reveal className="mt-14">
            <CardGrid count={related.length}>
              {related.map((c) => (
                <li key={c.slug} className="bg-bg">
                  <ClientCard client={c} />
                </li>
              ))}
            </CardGrid>
          </Reveal>
        </Section>
      )}

      <Closing headline="Tell me what you need and I will say honestly whether I am the right fit." />
    </>
  )
}
