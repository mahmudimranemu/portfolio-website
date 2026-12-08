import { createFileRoute } from '@tanstack/react-router'
import { About } from '../components/sections/About'
import { CaseStudy } from '../components/sections/CaseStudy'
import { Comparison } from '../components/sections/Comparison'
import { Contact } from '../components/sections/Contact'
import { Faq } from '../components/sections/Faq'
import { Hero } from '../components/sections/Hero'
import { Pricing } from '../components/sections/Pricing'
import { Problem } from '../components/sections/Problem'
import { Stack } from '../components/sections/Stack'
import { System } from '../components/sections/System'
import { site } from '../content/site'
import { jsonLd, seo } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () => ({
    ...seo({ title: `${site.brand} | ${site.tagline}`, description: site.description, path: '/' }),
    scripts: [{ type: 'application/ld+json', children: jsonLd() }],
  }),
  component: Home,
})

function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <System />
      <CaseStudy />
      <Stack />
      <Comparison />
      <Pricing />
      <About />
      <Faq />
      <Contact />
    </>
  )
}
