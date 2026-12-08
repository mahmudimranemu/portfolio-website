import { createFileRoute } from '@tanstack/react-router'
import { FloatingWhatsApp } from '../components/Chrome'
import { IslamicFooter, IslamicHeader } from '../components/islamic/Chrome'
import { IslamicContact } from '../components/islamic/Contact'
import { IslamicFaq } from '../components/islamic/Faq'
import { IslamicHero } from '../components/islamic/Hero'
import { Audience, Featured, Pricing, Process, Seasons, Services, Why } from '../components/islamic/Sections'
import { islamic, islamicWhatsappUrl } from '../content/islamic'
import { islamicJsonLd, seo } from '../lib/seo'

// UK landing page for mosques, masjids and Islamic charities: not linked from the real-estate site. The root layout leaves out its
// real-estate header, footer and chat on this path, so the page brings its own (see __root.tsx).
export const Route = createFileRoute('/uk/landing')({
  head: () => {
    const base = seo({
      title: islamic.title,
      description: islamic.description,
      path: islamic.path,
      image: islamic.ogImage,
      siteName: islamic.brand,
    })
    return {
      ...base,
      meta: [...base.meta, { property: 'og:locale', content: 'en_GB' }],
      scripts: [{ type: 'application/ld+json', children: islamicJsonLd() }],
    }
  },
  component: IslamicPage,
})

function IslamicPage() {
  return (
    <>
      <IslamicHeader />
      <main id="main">
        <IslamicHero />
        <Audience />
        <Services />
        <Featured />
        <Seasons />
        <Process />
        <Why />
        <Pricing />
        <IslamicFaq />
        <IslamicContact />
      </main>
      <IslamicFooter />
      <FloatingWhatsApp href={islamicWhatsappUrl()} />
    </>
  )
}
