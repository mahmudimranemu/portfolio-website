// Bangladesh landing page (/bd). English, for any Bangladeshi business.
// Rules: no invented numbers, clients or results; client lines come from clients.ts unchanged;
// no rate card for Bangladesh — every project is scoped and priced on its own.

export const bangladesh = {
  title: 'Digital partner for Bangladeshi businesses',
  description:
    'Brand, websites, campaigns, video and systems for Bangladeshi businesses, from a Dhaka-based digital partner and former COO of printAgraphy.',

  hero: {
    eyebrow: 'Digital partner · Dhaka',
    headline: 'Your digital department, based in Dhaka.',
    paragraph:
      'Brand, websites, campaigns, video and the systems behind them, for Bangladeshi businesses that want one accountable person instead of five suppliers. From the co-founder and former COO of printAgraphy.',
    cta: 'Start a project',
    secondary: 'See the work',
  },

  logos: {
    label: "Bangladeshi brands I've worked with",
    // Order: strongest proof first. Slugs from clients.ts.
    slugs: ['agrani-bank', 'standard-chartered', 'sajeeb-group-kolson', 'sb-group', 'shah-cement', 'shezan', 'ibn-sina', 'ministry-of-defence'],
    note: '5 years co-founding and running printAgraphy · team of 8',
  },

  services: [
    { title: 'Brand and identity', text: 'Name treatment, colours, templates and social look, applied the same way everywhere.' },
    { title: 'Websites', text: 'Company sites and multi-site rollouts with a clear enquiry path on every page.' },
    { title: 'Campaigns and social', text: 'One concept carried across print, social, web and motion.' },
    { title: 'Video and motion', text: 'Promotional edits and motion graphics that follow your brand standards.' },
    { title: 'Publications', text: 'Magazines, reports and brochures with a consistent editorial system.' },
    { title: 'Enquiry systems', text: 'Forms and lead ads into a CRM, with the source of each enquiry recorded.' },
  ],

  work: {
    label: 'Client stories',
    headline: 'Work for Bangladeshi brands.',
  },

  industries: {
    label: 'Find your industry',
    headline: 'Start from what you do.',
    notSure: 'Not sure which fits? Tell me about your business.',
  },

  steps: {
    label: 'How a project runs',
    items: [
      { title: 'Clarify', text: 'Objectives, stakeholders, approval path, formats and deadline.' },
      { title: 'Produce', text: 'Design, web, motion or video with controlled review rounds.' },
      { title: 'Deliver', text: 'Organised, channel-ready and print-ready files. Repeating demand becomes a monthly plan.' },
    ],
  },

  faqs: [
    {
      q: 'Can we work in Bangla?',
      a: 'Yes. Calls and messages can be in Bangla or English, and Bangla copy can be set in your designs and website.',
      unconfirmed: true,
    },
    {
      q: 'How is pricing done?',
      a: 'There is no rate card. Each project is scoped first, then priced on what it involves. You get a clear scope and price before work begins.',
    },
    {
      q: 'Can you work within our brand guidelines?',
      a: 'Yes. I review brand standards and approval requirements before any creative work begins.',
    },
  ],

  closing: {
    headline: 'Have a brief and a deadline? Send both and I will reply with a practical scope.',
  },
}
