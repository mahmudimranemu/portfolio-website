// Real estate page (/real-estate). Copy from the Plotworks home page draft (v0.2, Oct 2026),
// used here while Plotworks is still in development. "Plotworks" naming is left out until it launches.
// Everything the draft marks as unconfirmed (prices, campaign figures, the quality claim) keeps a visible tag.

export const realEstate = {
  title: 'Digital marketing for property developers and agents',
  description:
    'Ads that bring buyers in, pages that turn them into enquiries, and a CRM that shows which ad produced which enquiry. One accountable person runs all of it.',

  hero: {
    eyebrow: 'Digital marketing for property developers and agents',
    headline: 'The digital department for property companies.',
    paragraph:
      'Ads that bring buyers in, pages that turn them into enquiries, and a CRM that shows which ad produced which enquiry. One accountable person runs all of it.',
    primary: 'Get a free enquiry audit',
    secondary: 'See services & pricing',
    proof: ['6+ years in design, video & web', '17+ UK organisations served', 'Co-founder & former COO, printAgraphy'],
    images: ['Hero render (add PQT image with permission)', 'Interior', 'View'],
  },

  system: {
    label: 'The system',
    headline: 'Five parts, run as one system.',
    intro:
      'Most property marketing is bought from five suppliers who never talk to each other. Here one person owns all five, so each part is built to feed the next.',
    parts: [
      { title: 'Video & content', text: 'Reels, films and listing material made from the renders, photos and footage you already own.' },
      { title: 'Paid ads', text: 'Meta campaigns aimed at buyers for your kind of property, reviewed against enquiries, not clicks.' },
      { title: 'Website', text: 'Property pages built for phones, with prices, floor plans and one clear way to enquire.' },
      { title: 'CRM', text: 'Every enquiry stored with the ad that produced it, then followed through to the deal.' },
      { title: 'Brand', text: 'One design language across the ads, the site, the documents and the tools, so it all looks like one company.' },
    ],
  },

  problems: {
    label: 'Problems I fix',
    headline: 'Four things that cost property teams enquiries.',
    items: [
      {
        situation: "People visit our website but don't enquire.",
        change: 'Property pages built for phones, with prices and floor plans up front and one enquiry button that feeds your CRM.',
      },
      {
        situation: "We spend on ads but can't tell what works.",
        change: 'Each lead is saved with its form, ad and ad set, so campaigns are judged against enquiries and deals.',
      },
      {
        situation: 'Our content is flat renders and spec lists.',
        change: 'Reels and films cut from the images you already have, on a steady schedule, in every format your channels need.',
      },
      {
        situation: "Our tools don't talk to each other.",
        change: 'Website, ads, listings and CRM connected under one login, so your team sees one picture of each buyer.',
      },
    ],
  },

  journey: {
    label: 'The journey',
    headline: 'From first advert to an enquiry your team can act on.',
    steps: [
      { title: 'She sees the development.', text: 'A reel cut from your renders appears in her feed, aimed at people looking for property like yours.' },
      { title: 'She lands on the page.', text: 'Prices, floor plans and location on the first screen, on her phone, with one button to enquire.' },
      { title: 'The enquiry lands in your CRM.', text: 'Her details arrive in real time, saved with the exact ad that produced them.' },
      { title: 'Your team follows up with context.', text: 'They know where she came from before they call, and you can see which ads lead to deals.' },
    ],
    // Illustrative screens with example data (bracketed values are deliberate placeholders).
    screens: {
      note: 'Illustrative screens, example data',
      ad: { sponsor: 'Sponsored · [Brand name]', image: 'Reel frame', text: '[Development name]. Sea-view apartments from [PRICE].', cta: 'Enquire now' },
      page: {
        image: 'Render',
        name: '[Development name]',
        rows: [
          ['From', '[PRICE]'],
          ['Floor plans', '[UNITS]'],
          ['Location', '[DISTRICT]'],
        ],
        cta: 'Send enquiry',
      },
      crm: {
        title: 'CRM · New lead',
        name: 'Example Buyer',
        rows: [
          ['Source', 'Meta lead form'],
          ['Ad', '[AD NAME]'],
          ['Ad set', '[AD SET]'],
          ['Status', 'New, unassigned'],
        ],
      },
    },
  },

  services: {
    label: 'Services & pricing',
    headline: 'Everything a property company needs online.',
    note: 'Draft prices in USD. One-off unless marked monthly. Ad spend is paid by you, separately. Larger builds are scoped on a call.',
    pricesAreDraft: true,
    groups: [
      {
        name: 'Video & reels',
        intro: 'Cut from the renders, photos and footage you already own, sized for Instagram, TikTok and paid ads.',
        items: [
          { name: 'Taster reel pack', text: '4 reels from your renders or photos, with music, on-screen text on and off, and every format you need.', price: '$750' },
          { name: 'Directed reel pack', text: '8 reels across up to 4 properties plus one narrated story piece, built from a storyboard you approve first.', price: '$1,600' },
          { name: 'Signature film', text: 'One 60 to 90 second film for a single property, scripted, in wide and vertical cuts.', price: '$1,500' },
          { name: 'Single property video', text: 'One showcase or social clip up to 60 seconds, edited from your footage and branded.', price: '$250' },
        ],
      },
      {
        name: 'Listings & materials',
        intro: 'Developer price lists, floor plans and photos turned into material you can send to a buyer.',
        items: [
          { name: 'Listing pack', text: 'A branded brochure and a website-ready listing for one property, written and laid out from the raw developer files.', price: '$250 / property' },
          { name: 'Project brochure', text: 'Multi-page brochure for a development or portfolio, print and PDF.', price: '$400' },
          { name: 'Listing presentation', text: 'A client-facing deck that presents a project, its pricing and its location.', price: '$450' },
          { name: 'Social creative set', text: '12 designed posts for Instagram and Facebook in your brand.', price: '$300' },
          { name: 'Brand identity & design system', text: 'Colours, type, layout rules and icons, applied the same way across your website, documents and ads.', price: '$1,800 to $3,500' },
        ],
      },
      {
        name: 'Websites & systems',
        intro: 'Specified and reviewed by me, then built through AI-directed development. One accountable owner, not a team to manage.',
        items: [
          { name: 'Property website', text: 'For a developer, agency or consultancy: property pages, lead forms and content you can edit yourself.', price: 'from $2,500' },
          { name: 'Property catalogue system', text: 'One internal place for your listings, media and pricing, with separate access for staff and partners.', price: 'Scoped on a call' },
          { name: 'CRM', text: 'Leads, deals, clients, payments, commissions and bookings, with a dashboard built around how your sales team works.', price: 'Scoped on a call' },
          { name: 'Full stack: website + catalogue + CRM', text: 'All three connected, with one login for your whole team.', price: 'Scoped on a call' },
        ],
      },
      {
        name: 'Ads & leads',
        intro: 'Meta campaigns measured against real enquiries and deals, not just clicks.',
        items: [
          { name: 'Meta ads launch', text: 'Campaign structure, audiences, creative, lead forms and budget setup for Facebook and Instagram.', price: '$900' },
          { name: 'Ad-to-CRM connection', text: 'Meta leads arrive in your CRM in real time, tagged with the ad that produced them. Needs a CRM.', price: '$1,200' },
          { name: 'Ads management', text: 'Ongoing campaign management, creative refresh and a monthly report.', price: '$600 / month' },
        ],
      },
    ],
  },

  plans: {
    label: 'Monthly plans',
    headline: 'Property marketing runs all year. Plans keep it moving.',
    intro:
      'Launches, new listings and seasonal campaigns need steady output. Each plan runs for a three-month minimum, and what you have already bought counts toward month one.',
    items: [
      {
        name: 'Content',
        price: '$750',
        per: '/ month',
        text: 'For a company with launches or listings that need fresh material every month.',
        includes: ['4 reels a month', '12 social creatives', '1 listing pack'],
      },
      {
        name: 'Growth',
        badge: 'Recommended',
        price: '$1,800',
        per: '/ month',
        text: 'Content plus the ads that carry it, with one report that ties the spend to enquiries.',
        includes: ['Everything in Content', 'Meta ads management', 'Monthly report and direction call'],
      },
      {
        name: 'Digital department',
        price: 'from $3,500',
        per: '/ month',
        text: 'Your whole digital operation with one accountable owner. Scoped by proposal.',
        includes: ['Everything in Growth', 'Website and CRM upkeep', 'Brand, video and ads in one plan', 'Weekly check-in'],
      },
    ] as Array<{ name: string; badge?: string; price: string; per: string; text: string; includes: string[] }>,
    footnote: 'Prices in USD, ex. ad spend',
  },

  audit: {
    label: 'Free enquiry audit',
    headline: "Find out why visitors don't enquire.",
    intro:
      'Send me a link to one listing page and tell me where you advertise. Within three working days you get a one-page review of what is costing you enquiries and what to fix first.',
    points: ['Limited to 3 audits a week', 'No commitment and no deposit', 'Written by me, not generated by a tool'],
    fields: { name: 'Full name', whatsapp: 'WhatsApp number', email: 'Work email', listing: 'Link to a listing page', advertise: 'Where do you advertise?' },
    consent: 'I agree to be contacted about my audit and understand my details are handled under the privacy policy.',
    submit: 'Request my audit',
    submitWhatsapp: 'Send on WhatsApp instead',
    prefill: "Hi Imran, I'd like a free enquiry audit.",
  },

  process: {
    label: 'How a project runs',
    headline: 'You approve the look before anything is built.',
    steps: [
      { title: 'Brief', text: 'A 30-minute call on what you sell, to whom, and where.' },
      { title: 'Direction', text: 'Still frames, a storyboard or wireframes, depending on the project.' },
      { title: 'Approval', text: 'You approve the look. A 50% deposit starts production.' },
      { title: 'Build', text: 'Production against a timeline that is agreed in writing up front.' },
      { title: 'Delivery', text: 'One revision round, the final 50%, and every file is yours to keep.' },
    ],
  },

  proof: {
    label: 'Proof',
    headline: "One person runs PropertyQuestTurkey's entire digital operation.",
    intro:
      'PropertyQuestTurkey is an Istanbul real estate and citizenship-by-investment consultancy. I designed, built and now run everything it uses to market, track and sell property.',
    how: 'How the technical work is done: I write the specifications and acceptance criteria, direct AI coding agents to build each phase, and review the result before the next phase starts.',
    campaign: {
      label: 'One PQT campaign · Bangladesh · Meta lead ads',
      // Draft figures from Meta Ads Manager. Confirm with Rafiq, then set `confirmed: true` to remove the tags.
      confirmed: false,
      stats: [
        { value: 484, label: 'leads in about 11 active weeks' },
        { value: 2.25, decimals: 2, prefix: '~$', label: 'average cost per lead' },
        { value: 1090, prefix: '~$', label: 'total ad spend' },
      ],
      quality: 'Early leads were weak. After targeting and form changes, about 3 in 4 were rated good quality by PQT’s team.',
      source: 'Source: Meta Ads Manager, 17 Jul to 14 Oct 2026. Converted from ৳134,231 at about ৳123 per $1. Draft figures.',
    },
    built: [
      { tag: 'Site', text: 'Public website with a full visual system' },
      { tag: 'System', text: 'Internal property management system for staff and partners' },
      { tag: 'CRM', text: 'CRM with an executive dashboard, built around how the sales team works' },
      { tag: 'Ads', text: 'Meta lead ads that feed the CRM in real time, tagged by ad' },
      { tag: 'Brand', text: 'One design language across ads, site, tools and documents' },
      { tag: 'Video', text: 'Property showcases and social clips for ads and the website' },
    ],
  },

  behind: {
    label: 'Behind the work',
    name: 'Mahmud Imran Emu',
    paragraphs: [
      'Co-founder, partner and former COO of printAgraphy, a Dhaka printing, branding and digital agency, where I led a team of 8 across design, development and marketing.',
      'Over 6 years I have delivered design, video and websites for 17+ UK organisations, mostly charities, mosques and community groups. I bring that delivery discipline to property companies.',
    ],
  },

  closing: {
    headline: 'Start with a free audit or one reel.',
    text: 'Thirty minutes on what you sell and where it sells. You get a fixed quote and a direction preview before any deposit.',
  },
}
