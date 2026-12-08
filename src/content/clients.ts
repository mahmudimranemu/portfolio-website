// Every named client, with the exact attribution line from the strategy doc
// ("Portfolio sector pages — Rooted-style rebuild", Oct 2026). Do not reword `line`.
// Case studies only contain blocks backed by those facts; a block that would need an
// invented detail is left out (approach, why they came, my role where not on record).

import type { IndustrySlug } from './industries.ts'

export type Client = {
  slug: string
  name: string
  industry: IndustrySlug
  country: string
  /** Country inferred, not yet confirmed — shown with a "To confirm" tag. */
  countryUnconfirmed?: boolean
  /** The attribution line. Used on cards and as the case study intro. */
  line: string
  /** What was delivered: the same facts as `line`, as a list. Never performance claims. */
  delivered: string[]
  /** Optional case study blocks, only where on record. */
  intro?: string
  why?: { text: string; tags: string[] }
  role?: string
  /** Supporting names get a card but no case study page. */
  caseStudy: boolean
  /** Where the card links instead of a case study (e.g. a section on another page). */
  href?: string
}

export const clients: Client[] = [
  // Order inside "All" is by proof strength, not alphabetical.
  {
    slug: 'agrani-bank',
    name: 'Agrani Bank',
    industry: 'corporate',
    country: 'Bangladesh',
    line: "Designed the bank's magazine at printAgraphy. The bank is now a direct client for ad matter, flyers and posters.",
    intro:
      'Agrani Bank is a state-owned bank in Bangladesh. I designed its magazine while at printAgraphy, and the bank now works with me directly.',
    why: {
      text: 'Publication design for a state-owned bank, first delivered through printAgraphy.',
      tags: ['Publication', 'Banking', 'Direct client'],
    },
    delivered: ["The bank's magazine", 'Ad matter, flyers and posters as a direct client'],
    role: "Personally designed the magazine, and now design the bank's ad matter, flyers and posters.",
    caseStudy: true,
  },
  {
    slug: 'islamichelp',
    name: 'IslamicHelp',
    industry: 'charity',
    country: 'UK',
    line: 'High-volume, repeat posters, banners and donor feedback reports.',
    delivered: ['Posters', 'Banners', 'Donor feedback reports'],
    caseStudy: true,
  },
  {
    slug: 'blackstone-charity',
    name: 'BlackStone Charity',
    industry: 'charity',
    country: 'UK',
    line: 'Website, posters, flyers, brochures and video editing through one relationship.',
    delivered: ['Website', 'Posters', 'Flyers', 'Brochures', 'Video editing'],
    caseStudy: true,
  },
  {
    slug: 'sajeeb-group-kolson',
    name: 'Sajeeb Group / Kolson',
    industry: 'corporate',
    country: 'Bangladesh',
    line: 'Social creatives and motion graphics across macaroni, pasta, noodles, semai, juice, breakfast cereals and other products.',
    delivered: ['Social creatives', 'Motion graphics', 'Across macaroni, pasta, noodles, semai, juice, breakfast cereals and other products'],
    caseStudy: true,
  },
  {
    slug: 'sb-group',
    name: 'SB Group',
    industry: 'corporate',
    country: 'Bangladesh',
    line: 'Co-developed websites for nine sister concerns, working with another developer.',
    delivered: ['Websites for nine sister concerns'],
    role: 'Co-developed, working with another developer.',
    caseStudy: true,
  },
  {
    slug: 'propertyquestturkey',
    name: 'PropertyQuestTurkey',
    industry: 'real-estate',
    country: 'Türkiye',
    line: 'Brand, public website, property management system, CRM and Meta lead tracking, with one design language and one person responsible.',
    delivered: ['Brand', 'Public website', 'Property management system', 'CRM', 'Meta lead tracking'],
    caseStudy: false,
    href: '/real-estate#proof',
  },
  {
    slug: 'standard-chartered',
    name: 'Standard Chartered Bank',
    industry: 'corporate',
    country: 'Bangladesh',
    countryUnconfirmed: true,
    line: 'Edited videos for a new initiative programme.',
    delivered: ['Video edits for a new initiative programme'],
    caseStudy: true,
  },
  {
    slug: 'ministry-of-defence',
    name: 'Ministry of Defence',
    industry: 'corporate',
    country: 'Bangladesh',
    countryUnconfirmed: true,
    line: "Designed one edition, the third volume, of the ministry's magazine.",
    delivered: ["One edition (the third volume) of the ministry's magazine"],
    caseStudy: true,
  },
  {
    slug: 'hounslow-muslim-centre',
    name: 'Hounslow Muslim Centre',
    industry: 'masjid',
    country: 'UK',
    line: 'Event posters, brochures, promotional videos and motion graphics.',
    delivered: ['Event posters', 'Brochures', 'Promotional videos', 'Motion graphics'],
    caseStudy: true,
  },
  {
    slug: 'masjid-taha',
    name: 'Masjid Taha',
    industry: 'masjid',
    country: 'UK',
    line: 'Posters and website.',
    delivered: ['Posters', 'Website'],
    caseStudy: true,
  },
  {
    slug: 'taha-academy',
    name: 'Taha Academy',
    industry: 'masjid',
    country: 'UK',
    line: "The academy's first website and its promotional poster design.",
    delivered: ["The academy's first website", 'Promotional poster design'],
    caseStudy: true,
  },
  {
    slug: 'muslim-sports-network',
    name: 'Muslim Sports Network',
    industry: 'masjid',
    country: 'UK',
    line: 'Website, posters, flyers, brochures and video.',
    delivered: ['Website', 'Posters', 'Flyers', 'Brochures', 'Video'],
    caseStudy: true,
  },
  {
    slug: 'muslimaid',
    name: 'MuslimAid',
    industry: 'charity',
    country: 'UK',
    line: 'Posters and brochures.',
    delivered: ['Posters', 'Brochures'],
    caseStudy: true,
  },
  {
    slug: 'muslim-charity-uk',
    name: 'Muslim Charity UK',
    industry: 'charity',
    country: 'UK',
    line: 'Posters and brochures.',
    delivered: ['Posters', 'Brochures'],
    caseStudy: true,
  },
  // Supporting names: one line each, no case study page.
  { slug: 'shah-cement', name: 'Shah Cement', industry: 'corporate', country: 'Bangladesh', line: 'Posters.', delivered: ['Posters'], caseStudy: false },
  { slug: 'shezan', name: 'Shezan Bangladesh', industry: 'corporate', country: 'Bangladesh', line: 'Social posts.', delivered: ['Social posts'], caseStudy: false },
  { slug: 'ibn-sina', name: 'Ibn Sina', industry: 'corporate', country: 'Bangladesh', line: 'Promo video edit.', delivered: ['Promo video edit'], caseStudy: false },
]

export function clientBySlug(slug: string): Client | undefined {
  return clients.find((c) => c.slug === slug)
}

export function clientsFor(industry: IndustrySlug): Client[] {
  return clients.filter((c) => c.industry === industry)
}

export function clientsIn(country: string): Client[] {
  return clients.filter((c) => c.country === country)
}

/** Where a client card links: its case study, an override (PropertyQuestTurkey → real estate page), or nowhere. */
export function clientHref(client: Client): string | undefined {
  return client.href ?? (client.caseStudy ? `/work/${client.slug}` : undefined)
}
