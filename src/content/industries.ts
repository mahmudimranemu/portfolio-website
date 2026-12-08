// The seven industries: mega-menu tiles, home cards and the copy for each industry page.
// Source: "Portfolio sector pages — Rooted-style rebuild" (Oct 2026). Copy is used word for word;
// anything I had to draft (marked `unconfirmed`) shows a visible "To confirm" tag.
//
// `published: false` pages are built and reachable by address for review, but are left out of the
// menu, home page, My Clients tabs and sitemap, and ask search engines not to index them.
// Rule from the doc: publish an industry page only when it has at least two named, confirmed clients.

import { realEstate } from './realEstate.ts'

export type IndustrySlug = 'real-estate' | 'masjid' | 'charity' | 'corporate' | 'travel' | 'consultancy' | 'small-business'

type Named = { name: string; unconfirmed?: boolean }
type Item = { title: string; text: string }
type Faq = { q: string; a: string; unconfirmed?: boolean }

export type IndustryPage = {
  title: string
  description: string
  /** UK-market pages use British English. */
  lang?: 'en-GB'
  hero: { eyebrow: string; headline: string; paragraph: string; pattern?: boolean }
  names: { list: Named[]; note?: string }
  problems: Array<{ situation: string; change: string }>
  solutions: Item[]
  clients: {
    /** Defaults to every client in this industry. */
    slugs?: string[]
    /** Per-page wording for a client card (e.g. PropertyQuestTurkey told as a systems build). */
    lines?: Record<string, string>
    /** Clients not yet named or confirmed, shown as tagged placeholder cards. */
    pending?: Named[]
  }
  steps: { label: string; items: Item[] }
  engagements: { rows?: Array<{ name: string; price: string; unconfirmed?: boolean }>; note: string }
  faqs: Faq[]
  credential?: string
  closing: string
}

export type Industry = {
  slug: IndustrySlug
  name: string
  path: string
  published: boolean
  /** Mega-menu line. */
  tile: string
  /** Home page "Choose your industry" line. */
  card: string
  /** Small tag on the tile (e.g. a separate brand). */
  tag?: string
  page?: IndustryPage
}

const UK_NOTE = 'Final price depends on scope, content readiness, approvals and turnaround. A clear scope is agreed before work begins.'
const SCOPED = 'Scoped per project.'

const masjidFaqs: Faq[] = [
  {
    q: 'Are you based in the UK?',
    a: 'I am based in Dhaka and have delivered remotely for UK organisations for more than six years. Communication and approvals are arranged around your working schedule.',
  },
  {
    q: 'Can you handle a full Ramadan campaign?',
    a: 'Yes. Key visuals, social assets, banners, print, website updates and short video can be scoped as one system.',
  },
  { q: 'Can you work to our brand guidelines?', a: 'Yes. I review them first and apply them to every agreed output.' },
]

export const industries: Industry[] = [
  {
    slug: 'real-estate',
    name: 'Real estate',
    path: '/real-estate',
    published: true,
    tile: 'Video, ads, websites and a CRM, run as one system',
    card: 'For developers and agents that want ads, pages and a CRM that shows which ad produced which enquiry.',
  },
  {
    slug: 'masjid',
    name: 'Masjid and Islamic centre',
    path: '/masjid-islamic-centre',
    published: true,
    tile: 'Events, websites, monthly design',
    card: 'For committees that need event campaigns, a clear website and dependable monthly design.',
    page: {
      title: 'Events, websites and monthly design for masjids and Islamic centres',
      description:
        'Ramadan, Eid and event campaign packs, masjid and academy websites, and monthly design support for UK masjids and Islamic centres. Campaign packs from £450.',
      lang: 'en-GB',
      hero: {
        eyebrow: 'For masjids and Islamic centres',
        headline: 'Events, websites and monthly design for your masjid',
        paragraph:
          'Ramadan, Eid and community events. A website people can use to find prayer times, register and give. A dependable monthly design rhythm for a committee with no creative team.',
        pattern: true,
      },
      names: {
        list: [{ name: 'Hounslow Muslim Centre' }, { name: 'Masjid Taha' }, { name: 'Taha Academy' }, { name: 'Muslim Sports Network' }],
        note: '6+ years of UK work.',
      },
      problems: [
        {
          situation: 'Every Ramadan turns into a scramble across volunteers and suppliers.',
          change: 'One partner, one coordinated pack, planned weeks before the season.',
        },
        {
          situation: 'The website is dated and visitors cannot find prayer times, events or how to give.',
          change: 'Clear journeys for the five things visitors actually come for.',
        },
        {
          situation: 'Posters arrive late because one volunteer designs in spare time.',
          change: 'A fixed monthly rhythm instead of chasing assets one by one.',
        },
      ],
      solutions: [
        { title: 'Campaign packs', text: 'Ramadan, Eid and fundraising events as one coordinated set: key visual, social, banners, print and short video.' },
        { title: 'Websites', text: 'Masjid and academy sites with clear prayer-time, event, registration and donation paths.' },
        { title: 'Publications', text: 'Brochures and annual calendars that look as credible as the community they serve.' },
        { title: 'Video and motion', text: 'Short event promos and motion graphics.' },
        { title: 'Monthly design support', text: 'An agreed number of assets each month, planned around your calendar.' },
      ],
      clients: {},
      steps: {
        label: 'How a campaign runs',
        items: [
          { title: 'Brief', text: 'You share the event, dates, formats and who approves. I confirm scope and deadline in one message.' },
          { title: 'Produce', text: 'One visual system across posters, social, banners, print and video, with agreed review rounds.' },
          { title: 'Extend', text: "Recurring demand becomes a monthly plan, so the next event starts from the last one's files." },
        ],
      },
      engagements: {
        rows: [
          { name: 'Campaign pack, 8 to 10 assets', price: '£450–£650' },
          { name: 'Masjid or academy website', price: '£1,500–£2,500' },
          { name: 'Monthly design support', price: '£500–£800 per month' },
        ],
        note: UK_NOTE,
      },
      faqs: [
        ...masjidFaqs,
        {
          q: 'Will a new website increase donations or attendance?',
          a: 'I design clearer journeys. I do not promise increases without evidence.',
        },
      ],
      closing:
        'Planning Ramadan, an event or a new website? Tell me what you need and I will say honestly whether I am the right fit.',
    },
  },
  {
    slug: 'charity',
    name: 'Charity and non-profit',
    path: '/charity-nonprofit',
    published: true,
    tile: 'Appeals, donor reports, donation journeys',
    card: 'For charities that need appeal campaigns, donor reports and websites with clear donation paths.',
    page: {
      title: 'Appeals, donor reports and websites for charities',
      description:
        'Ramadan, Qurbani and winter appeal packs, donor feedback reports and charity websites with clear donation paths, for UK charities and non-profits. Appeal packs from £450.',
      lang: 'en-GB',
      hero: {
        eyebrow: 'For charities and non-profits',
        headline: 'Appeals, donor reports and websites for charities',
        paragraph:
          'Ramadan, Qurbani and winter appeals. Donor feedback reports that look as credible as the work they describe. Websites where the donation path is the first thing a visitor finds.',
      },
      names: {
        list: [{ name: 'IslamicHelp' }, { name: 'MuslimAid' }, { name: 'Muslim Charity UK' }, { name: 'BlackStone Charity' }],
        note: '6+ years · 17+ UK organisations',
      },
      problems: [
        {
          situation: 'Appeal season arrives faster than the creative does.',
          change: 'A coordinated pack planned weeks before the season.',
        },
        {
          situation: 'Donor reports are late and look like an afterthought.',
          change: 'A report template your team can reuse every quarter.',
        },
        {
          situation: 'The site makes people hunt for the donate button.',
          change: 'Clearer donation, event and registration journeys.',
        },
      ],
      solutions: [
        { title: 'Appeal campaign packs', text: 'Key visual, social, banners, print and short video, designed as one set.' },
        { title: 'Donor feedback reports', text: 'Structured, readable and consistent from one report to the next.' },
        { title: 'Websites', text: 'Charity sites with clear donation and registration paths.' },
        { title: 'Video and motion', text: 'Appeal and impact edits.' },
        { title: 'Monthly design support', text: 'An agreed number of assets each month.' },
      ],
      clients: { slugs: ['blackstone-charity', 'islamichelp', 'muslimaid', 'muslim-charity-uk'] },
      steps: {
        label: 'How a campaign runs',
        items: [
          { title: 'Brief', text: 'You share the appeal, dates, formats and who approves. I confirm scope and deadline in one message.' },
          { title: 'Produce', text: 'One visual system across posters, social, banners, print and video, with agreed review rounds.' },
          { title: 'Extend', text: "Recurring demand becomes a monthly plan, so the next appeal starts from the last one's files." },
        ],
      },
      engagements: {
        rows: [
          { name: 'Appeal campaign pack, 8 to 10 assets', price: '£450–£650' },
          { name: 'Charity website', price: '£1,500–£2,500' },
          { name: 'Monthly design support', price: '£500–£800 per month' },
        ],
        note: UK_NOTE,
      },
      faqs: [
        ...masjidFaqs,
        {
          q: 'Will a new website increase donations or donor numbers?',
          a: 'I design clearer journeys. I do not promise increases without evidence.',
        },
      ],
      closing: 'Planning an appeal or a new site? Tell me what you need and I will say honestly whether I am the right fit.',
    },
  },
  {
    slug: 'corporate',
    name: 'Corporate',
    path: '/corporate-consumer-brands',
    published: true,
    tile: 'Publications, campaigns, motion',
    card: 'For banks, groups and consumer brands that need publications, campaigns and motion delivered without chaos.',
    page: {
      title: 'Publications, campaigns and motion for established brands',
      description:
        'Magazines, campaign creative, social content, motion and corporate websites for banks, groups and consumer brands, delivered by a former agency COO.',
      hero: {
        eyebrow: 'Digital partner for corporate and consumer brands',
        headline: 'Publications, campaigns and motion for established brands',
        paragraph:
          'Magazines, campaign creative, social content and corporate websites, delivered with the discipline of a former agency COO: one owner, controlled feedback, organised files.',
      },
      names: {
        list: [
          { name: 'Agrani Bank' },
          { name: 'Standard Chartered' },
          { name: 'Ministry of Defence' },
          { name: 'Sajeeb Group / Kolson' },
          { name: 'SB Group' },
          { name: 'Shah Cement' },
          { name: 'Shezan' },
        ],
        note: '5 years co-founding and running printAgraphy · team of 8',
      },
      problems: [
        {
          situation: 'Five stakeholders, five rounds of conflicting feedback.',
          change: 'Named approvers and one consolidated round of feedback, agreed before production.',
        },
        { situation: 'One campaign, a dozen formats.', change: 'One system adapted across print, social, web and motion.' },
        { situation: 'Every month starts from zero.', change: 'Recurring work becomes a production calendar with expected output.' },
      ],
      solutions: [
        { title: 'Publications', text: 'Magazines, reports and brochures with a consistent editorial system.' },
        { title: 'Campaign creative', text: 'One concept carried across print, social, web and motion.' },
        { title: 'Consumer social and motion', text: 'Product-by-product social creatives and motion graphics for food and beverage brands.' },
        { title: 'Corporate websites', text: 'Single-company sites and multi-site rollouts with clear responsibility.' },
        { title: 'Video under brand standards', text: 'Editing and promotional content that follows an established identity.' },
      ],
      clients: {
        slugs: ['agrani-bank', 'standard-chartered', 'ministry-of-defence', 'sajeeb-group-kolson', 'sb-group', 'shah-cement', 'shezan', 'ibn-sina'],
      },
      steps: {
        label: 'How a project runs',
        items: [
          { title: 'Clarify', text: 'Objectives, stakeholders, approval path, formats and deadline.' },
          { title: 'Produce', text: 'Design, web, motion or video with controlled review rounds.' },
          { title: 'Deliver', text: 'Organised, channel-ready and print-ready files. Repeating demand becomes a monthly plan.' },
        ],
      },
      engagements: { note: SCOPED },
      faqs: [
        {
          q: 'Can you work within our brand guidelines?',
          a: 'Yes. I review brand standards and approval requirements before any creative work begins.',
        },
        {
          q: 'Can you manage a multi-format campaign?',
          a: 'Yes, as one system across print, social, web, motion and video rather than separate assets.',
        },
        {
          q: 'How are revisions handled?',
          a: 'Review rounds and named approvers are agreed before production, which prevents conflicting comments and uncontrolled changes.',
        },
      ],
      credential:
        'Behind this page: five years co-founding and running printAgraphy. Company work is always separated from what I personally made, and every case study says which is which.',
      closing: 'Have a brief and a deadline? Send both and I will reply with a practical scope.',
    },
  },
  {
    slug: 'travel',
    name: 'Travel',
    path: '/travel',
    // Not ready: name two travel clients, confirm deliverables and permission.
    published: false,
    tile: 'Websites and creative that turn browsers into enquiries',
    card: 'For travel companies and resorts whose visitors should always know how to enquire.',
    page: {
      title: 'Websites and creative for travel companies and resorts',
      description:
        'Websites, seasonal campaigns, package design and enquiry tracking for tour, ticketing and resort businesses.',
      hero: {
        eyebrow: 'For travel companies and resorts',
        headline: 'Websites and creative that turn browsers into enquiries',
        paragraph:
          'Tour, ticketing and resort businesses win on trust and on how quickly a visitor can ask a question. I build the website, the offer creative and the enquiry path so nobody leaves without a way to contact you.',
      },
      names: {
        list: [
          { name: 'Travel company 1', unconfirmed: true },
          { name: 'Travel company 2', unconfirmed: true },
          { name: 'Small resort (current client)', unconfirmed: true },
        ],
      },
      problems: [
        { situation: 'Seasonal offers are rushed out as screenshots.', change: 'A campaign set per season, planned ahead.' },
        {
          situation: 'The website does not show destinations, packages and how to enquire in one glance.',
          change: 'One clear path from package to enquiry.',
        },
        {
          situation: 'Bookings arrive on WhatsApp and Facebook with no record of where they came from.',
          change: 'Every enquiry route tagged and tracked.',
        },
      ],
      solutions: [
        { title: 'Website', text: 'Destination and package pages with an enquiry button on every screen.' },
        { title: 'Seasonal campaigns', text: 'Offers, festival and holiday campaigns across social, print and short video.' },
        { title: 'Package and brochure design', text: 'Itineraries and rate sheets that look worth the price.' },
        { title: 'Resort identity', text: 'Brand, signage artwork and menus for a small property.' },
        { title: 'Enquiry tracking', text: 'A simple record of where each enquiry came from, scoped per project.' },
      ],
      clients: {
        pending: [
          { name: 'Travel company 1 — exact deliverable to add', unconfirmed: true },
          { name: 'Travel company 2 — exact deliverable to add', unconfirmed: true },
        ],
      },
      steps: {
        label: 'How a project runs',
        items: [
          { title: 'Brief', text: 'You share the season, offers, dates and who approves. I confirm scope and deadline in one message.' },
          { title: 'Produce', text: 'Package pages, offer creative and short video in one visual system, with agreed review rounds.' },
          { title: 'Launch', text: 'Pages go live with an enquiry button on every screen, and each enquiry route is tagged.' },
        ],
      },
      engagements: { note: SCOPED },
      faqs: [
        {
          q: 'Can you work with our existing booking system?',
          a: 'Where it allows, I link the website to the booking system you already use rather than replacing it. I confirm what is possible after seeing it.',
          unconfirmed: true,
        },
        {
          q: 'Can you manage our social posts as well?',
          a: 'Yes, as an agreed number of posts each month, planned around your seasons.',
          unconfirmed: true,
        },
        {
          q: 'How soon can a seasonal campaign be ready?',
          a: 'It depends on the number of formats and how quickly assets are approved. Send me the dates and I will reply with a practical timeline.',
          unconfirmed: true,
        },
      ],
      closing: 'Have a season coming up? Send me the dates and I will reply with a practical scope.',
    },
  },
  {
    slug: 'consultancy',
    name: 'Consultancy',
    path: '/consultancy',
    // Not ready: name the student consultancy firm and confirm what was delivered.
    published: false,
    tile: 'Trust-led brands and websites',
    card: 'For student, visa and professional consultancies that sell on trust.',
    page: {
      title: 'Brands and websites for student, visa and professional consultancies',
      description:
        'Brand, website, enquiry system and content for student, visa, immigration and professional consultancies that sell on credibility.',
      hero: {
        eyebrow: 'For consultancies',
        headline: 'A brand and website your clients can trust before they meet you',
        paragraph:
          'Consultancies sell on credibility. I design the brand, the website and the enquiry system so a stranger can see who you are and book a call in under a minute.',
      },
      names: {
        list: [
          { name: 'Student consultancy firm', unconfirmed: true },
          { name: 'PropertyQuestTurkey (consultancy for investors)' },
          { name: 'TalentBox', unconfirmed: true },
          { name: 'Rashid Solicitors', unconfirmed: true },
          { name: 'drmusharraf.co.uk', unconfirmed: true },
        ],
      },
      problems: [
        { situation: 'The website looks like every other consultancy.', change: 'A brand that says who you serve and what you do.' },
        { situation: 'Enquiries come from everywhere and get lost.', change: 'One form, one record, one follow-up routine.' },
        {
          situation: 'Prospects ask the same ten questions on every call.',
          change: 'Answers on the page, so calls start further along.',
        },
      ],
      solutions: [
        { title: 'Brand and identity', text: 'Name treatment, colours, templates and social look.' },
        { title: 'Website', text: 'Service pages, process pages and a clear book-a-call path.' },
        { title: 'Enquiry system', text: 'Forms into a CRM or sheet, with source recorded.' },
        { title: 'Content', text: 'Process explainers, checklists and short videos.' },
        { title: 'Campaigns', text: 'Intake-season creative.' },
      ],
      clients: {
        pending: [{ name: 'Student consultancy firm — exact deliverable to add', unconfirmed: true }],
        slugs: ['propertyquestturkey'],
        lines: {
          propertyquestturkey:
            'A systems build: brand, website, CRM and Meta lead tracking, with the technical delivery architected and directed by me with AI coding agents.',
        },
      },
      steps: {
        label: 'How a project runs',
        items: [
          { title: 'Brief', text: 'You share your services, who you serve and who approves. I confirm scope and deadline in one message.' },
          { title: 'Produce', text: 'Brand, website and enquiry system built as one, with agreed review rounds.' },
          { title: 'Launch', text: 'The site goes live with one form feeding one record, so every enquiry gets followed up.' },
        ],
      },
      engagements: { note: SCOPED },
      faqs: [
        {
          q: 'Will you keep our client information confidential?',
          a: 'Yes. Client data stays in your own accounts and systems, and I only access what the work needs.',
          unconfirmed: true,
        },
        {
          q: 'How long does a brand and website take?',
          a: 'It depends on scope and how ready your content is. You get a timeline with the scope, before work begins.',
          unconfirmed: true,
        },
        {
          q: 'What do we get at handover?',
          a: 'The website, brand files and templates, with every account and login in your name.',
          unconfirmed: true,
        },
      ],
      closing: 'Planning a new brand or website? Tell me what you need and I will reply with a practical scope.',
    },
  },
  {
    slug: 'small-business',
    name: 'Small business',
    path: '/small-business',
    // Not ready: name two clients, confirm deliverables, and set the fixed package prices.
    published: false,
    tile: 'First proper website and brand',
    card: 'For businesses that grew on Facebook and are ready for a proper website and brand.',
    page: {
      title: 'A first proper website and brand for small businesses',
      description:
        'Starter brand kits, starter websites, order forms and monthly posts for businesses that grew on Facebook and WhatsApp. Fixed packages, no hourly rates.',
      hero: {
        eyebrow: 'For small businesses',
        headline: 'From a Facebook page to a business that looks established',
        paragraph:
          'Selling through Facebook and WhatsApp works until customers ask for a website, a menu, a catalogue or proof you are real. I set up the brand and website, plus a simple way to take orders and enquiries.',
      },
      names: {
        list: [
          { name: 'Whitton Tandoori', unconfirmed: true },
          { name: 'Nujum', unconfirmed: true },
          { name: 'industrymart.com.bd', unconfirmed: true },
        ],
      },
      problems: [
        {
          situation: 'Customers cannot find prices, menus or products outside a Facebook post.',
          change: 'A simple website with everything in one place.',
        },
        { situation: 'Every post looks different.', change: 'A small brand kit and post templates.' },
        { situation: 'Orders arrive in messages and some get missed.', change: 'One order or enquiry form that notifies you.' },
      ],
      solutions: [
        { title: 'Starter brand kit', text: 'Logo clean-up, colours, fonts, post templates.' },
        { title: 'Starter website', text: 'Home, products or menu, contact, WhatsApp button.' },
        { title: 'Product or menu photography direction', text: 'Guidance on shooting and editing.' },
        { title: 'Order and enquiry form', text: 'Notifications to your phone.' },
        { title: 'Monthly posts', text: 'An agreed number of social posts each month.' },
      ],
      clients: {
        pending: [
          { name: 'Small-business client 1 — exact deliverable to add', unconfirmed: true },
          { name: 'Small-business client 2 — exact deliverable to add', unconfirmed: true },
        ],
      },
      steps: {
        label: 'How a project runs',
        items: [
          { title: 'Brief', text: 'You share what you sell, your Facebook page and how orders arrive now. I confirm the package in one message.' },
          { title: 'Build', text: 'Brand kit, website and order form built together, with agreed review rounds.' },
          { title: 'Launch', text: 'The site goes live with a WhatsApp button and a form that notifies your phone.' },
        ],
      },
      engagements: {
        // Fixed packages only, priced per market. Decide the numbers before publishing.
        rows: [
          { name: 'Starter brand kit', price: 'Fixed price', unconfirmed: true },
          { name: 'Starter website', price: 'Fixed price', unconfirmed: true },
          { name: 'Monthly posts', price: 'Fixed price per month', unconfirmed: true },
        ],
        note: 'Fixed packages, no hourly rates. You know the full price before work starts.',
      },
      faqs: [
        {
          q: 'How much does it cost?',
          a: 'Each package has a fixed price, not an hourly rate, so you know the full cost before work starts.',
          unconfirmed: true,
        },
        {
          q: 'How long does it take?',
          a: 'It depends on the package and how quickly you send photos and product details. You get a date with the price.',
          unconfirmed: true,
        },
        {
          q: 'Who owns the website?',
          a: 'You do. The domain and accounts are set up in your name.',
          unconfirmed: true,
        },
      ],
      closing: 'Ready to look established? Tell me what you sell and I will reply with the right package.',
    },
  },
]

export function industryBySlug(slug: IndustrySlug): Industry {
  const found = industries.find((i) => i.slug === slug)
  if (!found) throw new Error(`Unknown industry: ${slug}`)
  return found
}

export const publishedIndustries = industries.filter((i) => i.published)

/** Service names for the home page card hover: the page's solutions, or the real estate service groups. */
export function industryServices(industry: Industry): string[] {
  if (industry.page) return industry.page.solutions.map((s) => s.title)
  if (industry.slug === 'real-estate') return realEstate.services.groups.map((g) => g.name)
  return []
}
