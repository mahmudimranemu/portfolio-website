import { absoluteUrl, site } from '../content/site'

type SeoOptions = {
  title: string
  description: string
  path: string
  image?: string
  /** e.g. 'en_GB' for UK-market pages. */
  locale?: string
  /** Built but not published yet: keep it out of search results. */
  noindex?: boolean
}

/** Per-route title, description, Open Graph tags and canonical link. */
export function seo({ title, description, path, image: imagePath = site.ogImage, locale, noindex = false }: SeoOptions) {
  const url = absoluteUrl(path)
  const image = absoluteUrl(imagePath)
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.brand },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      ...(locale ? [{ property: 'og:locale', content: locale }] : []),
      ...(noindex ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

/** Title with the site name after it. */
export function pageTitle(title: string) {
  return `${title} | ${site.name}`
}

/** Person + ProfessionalService structured data, built only from confirmed facts in site.ts. */
export function jsonLd(): string {
  const { contactDetails: c } = site
  const person = {
    '@type': 'Person',
    '@id': absoluteUrl('/#person'),
    name: site.name,
    alternateName: site.nickname,
    jobTitle: 'Digital partner',
    url: site.url,
    ...(c.emailIsPlaceholder ? {} : { email: c.email }),
  }
  const service = {
    '@type': 'ProfessionalService',
    '@id': absoluteUrl('/#service'),
    name: site.brand,
    description: site.description,
    url: site.url,
    image: absoluteUrl(site.ogImage),
    founder: { '@id': person['@id'] },
    ...(c.whatsappIsPlaceholder ? {} : { telephone: `+${c.whatsappNumber}` }),
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, service] })
}

/** FAQPage structured data from a page's confirmed answers only. */
export function faqJsonLd(path: string, items: Array<{ q: string; a: string; unconfirmed?: boolean }>): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: items
      .filter((f) => !f.unconfirmed)
      .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  })
}
