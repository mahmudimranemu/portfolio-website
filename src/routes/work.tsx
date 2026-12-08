import { createFileRoute } from '@tanstack/react-router'
import { Closing } from '../components/blocks/Blocks'
import { WorkGrid } from '../components/blocks/Clients'
import { HeroParagraph, PageHero } from '../components/blocks/PageHero'
import { Section } from '../components/ui/Section'
import { site } from '../content/site'
import { pageTitle, seo } from '../lib/seo'

export const Route = createFileRoute('/work')({
  head: () =>
    seo({
      title: pageTitle('My Clients'),
      description:
        'Named clients across masjids and Islamic centres, charities, corporate and consumer brands, and real estate, each with the exact work delivered.',
      path: '/work',
    }),
  component: WorkPage,
})

function WorkPage() {
  return (
    <>
      <PageHero compact media="work/hero" eyebrow="Clients and case studies" headline={site.home.work.headline}>
        <HeroParagraph>{site.about.attribution}</HeroParagraph>
      </PageHero>
      <Section>
        <div>
          <WorkGrid syncUrl />
        </div>
      </Section>
      <Closing headline={site.home.closing.headline} text={site.home.closing.text} />
    </>
  )
}
