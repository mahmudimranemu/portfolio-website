import { createFileRoute } from '@tanstack/react-router'
import { Closing } from '../components/blocks/Blocks'
import { PageHero } from '../components/blocks/PageHero'
import { IndustryTile, tileProps } from '../components/blocks/IndustryTile'
import { Media } from '../components/ui/Media'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { clients } from '../content/clients'
import { publishedIndustries } from '../content/industries'
import { site } from '../content/site'
import { pageTitle, seo } from '../lib/seo'

export const Route = createFileRoute('/about')({
  head: () =>
    seo({
      title: pageTitle(site.about.title),
      description: `${site.name}: co-founder and former COO of printAgraphy, 6+ years and 17+ UK organisations, now running the full digital operation of PropertyQuestTurkey.`,
      path: '/about',
    }),
  component: AboutPage,
})

// The long positioning story lives here, once, instead of on every industry page.
function AboutPage() {
  const { about } = site
  return (
    <>
      <PageHero compact media="about/hero" eyebrow={about.title} headline={about.headline} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal eager delay={0.1}>
            <Media slot="about/portrait" label="Portrait of Mahmud Imran" eager className="aspect-[4/5] w-full max-w-md" />
          </Reveal>
          <div>
            <Reveal eager delay={0.2} className="space-y-6 text-lg leading-relaxed md:text-2xl md:leading-snug">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal className="mt-12 border-l border-fg pl-6">
              <p className="label text-muted">How I build</p>
              <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">{about.howIBuild}</p>
            </Reveal>
            <Reveal className="mt-8 border-l border-fg pl-6">
              <p className="label text-muted">How I credit work</p>
              <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">{about.attribution}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading index="01" label="">
          Worked with.
        </SectionHeading>
        <Reveal className="mt-14">
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((c) => (
              <li key={c.slug} className="display bg-bg px-6 py-7 text-xl">
                {c.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading index="02" label="">
          {site.home.industries.headline}
        </SectionHeading>
        <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {publishedIndustries.map((industry, i) => (
            <li key={industry.slug}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <IndustryTile {...tileProps(industry, i)} line={industry.tile} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Closing headline={site.home.closing.headline} text={site.home.closing.text} />
    </>
  )
}
