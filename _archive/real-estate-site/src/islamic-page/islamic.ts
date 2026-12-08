// All copy for the UK landing page (creative work for mosques, masjids, Islamic institutions and charities).
// Same rule as site.ts: no invented client names, logos, donation figures, testimonials or results.
// Anything not yet confirmed is marked `unconfirmed` / `sample` (shown with a visible tag) or left out.
// Written in British English for a UK audience; "mosque" and "masjid" are both used because UK searchers use both.

import { site, whatsappUrl } from './site'

export const islamic = {
  path: '/uk/landing',
  brand: `${site.name} — Design, video and websites`,
  title: 'Design, Video & Websites for UK Mosques and Islamic Charities',
  description:
    'Posters, annual report videos, websites and branding for UK mosques, masjids, Islamic schools and charities. Print-ready files you own, posters from 24 hours.',
  // PLACEHOLDER share image — replace with a real one (1200 × 630).
  ogImage: '/og-islamic.png',

  whatsappPrefill: "Assalamu alaikum Imran, I'd like to discuss a project for our organisation.",

  flags: {
    // Small "Bismillah" in Arabic above the hero headline.
    showBismillah: true,
  },

  nav: [
    { label: 'Services', hash: 'services' },
    { label: 'Work', hash: 'work' },
    { label: 'Seasons', hash: 'seasons' },
    { label: 'Pricing', hash: 'pricing' },
    { label: 'FAQ', hash: 'faq' },
  ],

  hero: {
    bismillah: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    eyebrow: 'For UK mosques, masjids, Islamic institutions and charities',
    headline: 'Design, video and websites for UK masjids and Islamic charities.',
    subheading:
      'I help mosques, Islamic centres and charities across the UK show their community the good work they already do — in print, on screen and online.',
    primaryCta: 'Discuss your project',
    secondaryCta: 'See recent work',
    // Who it's for, shown in the strip under the buttons (same place as the proof strip on the home page).
    strip: ['Mosques and masjids', 'Islamic schools and centres', 'UK Islamic charities'],
  },

  audience: {
    label: "Who it's for",
    headline: 'Run by committees and volunteers. Trusted by the community.',
    cards: [
      {
        title: 'Mosques and masjids',
        needs: ["Jumu'ah and event notices", 'Ramadan timetables', 'Building and fundraising appeals', 'Annual report and AGM material'],
      },
      {
        title: 'Islamic institutions',
        note: 'Schools, madrasahs and Islamic centres',
        needs: ['Prospectus and admissions leaflets', 'Open day and class posters', 'A clear website with term dates and contact', 'Consistent look across every notice'],
      },
      {
        title: 'Islamic charities',
        note: 'Small and medium UK charities',
        needs: ['Appeal campaigns', 'Donor updates and reports', 'Social posts and short videos', 'A website with a clear donate button'],
      },
    ],
  },

  services: {
    label: 'Services',
    headline: 'Four things, done properly.',
    items: [
      {
        name: 'Print and social design',
        text: "Posters, brochures, leaflets, event and jumu'ah notices, and social posts.",
        placeholder: 'Poster and social post samples',
        kind: 'image' as const,
      },
      {
        name: 'Video',
        text: 'Annual report videos, event highlights, fundraising appeals and short reels.',
        placeholder: 'Video stills',
        kind: 'video' as const,
      },
      {
        name: 'Websites',
        text: 'Simple sites with prayer times, events, and a donate button linked to your existing donation page.',
        placeholder: 'Website on laptop and phone',
        kind: 'image' as const,
      },
      {
        name: 'Branding',
        text: 'Logo refresh, colours, and templates your volunteers can reuse.',
        placeholder: 'Logo, colours and templates',
        kind: 'image' as const,
      },
    ],
  },

  featured: {
    label: 'Featured work',
    headline: 'An annual report, told as a short film.',
    client: 'JAMI Mosque & Islamic Centre',
    clientUnconfirmed: false,
    videoPlaceholder: 'JAMI Mosque & Islamic Centre — annual report video',
    rows: [
      {
        label: 'The brief',
        text: "Share the year's work and numbers with the community, members and donors — in a form people would actually watch.",
        unconfirmed: false,
      },
      {
        label: 'What I made',
        text: "A motion graphics video mixing real footage and photos with the year's statistics.",
        unconfirmed: false,
      },
      {
        label: 'Where it was used',
        text: "The AGM, social media, donor appeals and the mosque's website.",
        unconfirmed: false,
      },
      {
        label: 'Why it works',
        text: 'Every key statistic from the year in about four minutes — instead of a long PDF that donors and members never read.',
        unconfirmed: false,
      },
    ],
  },

  seasons: {
    label: 'Campaign seasons',
    headline: 'Plan the busy seasons before they arrive.',
    intro: "Each season's work is planned ahead as a package, so Ramadan isn't a last-minute rush.",
    items: [
      { name: 'Ramadan', text: 'Timetables, daily reminders, iftar event posters, appeal video.' },
      { name: 'Eid', text: 'Prayer time notices and greetings for print and social.' },
      { name: 'Qurbani', text: 'Appeal leaflets and posts with your prices and deadlines.' },
      { name: 'Annual appeal', text: 'One campaign look across posters, social posts and video.' },
      { name: 'AGM and annual report', text: 'The report document and a short video to go with it.' },
    ],
  },

  process: {
    label: 'How it works',
    headline: 'Four steps, one point of contact.',
    steps: [
      { name: 'Brief', text: 'Tell me what you need, who it is for, and when.' },
      { name: 'Draft', text: 'I send a first version to review with your committee.' },
      { name: 'Revisions', text: 'Changes are made until it is right.' },
      { name: 'Delivered', text: 'You get the final files, and you own them.' },
    ],
  },

  why: {
    label: 'Why me',
    headline: 'Agency experience, with one person to talk to.',
    points: [
      { title: 'Co-founder and COO of printAgraphy', text: 'A branding agency, where I led a team of 8.' },
      {
        title: '6+ years, 17+ UK organisations',
        text: 'Brands, websites and marketing for organisations in the UK, Türkiye and Bangladesh.',
      },
      { title: 'One point of contact', text: 'You speak to the person doing the work, from brief to final files.' },
    ],
    portraitPlaceholder: 'Portrait',
  },

  pricing: {
    label: 'Pricing',
    headline: 'Clear starting prices. A quote for every project.',
    intro: 'Tell me what you need and when. I will reply with a quote before any work starts.',
    // SAMPLE prices (rough, to be replaced). Set `sample: false` once confirmed.
    // Without a price an item shows "Ask for a quote".
    items: [
      { name: 'Print and social design', price: 'from £75' as string | undefined, sample: true },
      { name: 'Video', price: 'from £350' as string | undefined, sample: true },
      { name: 'Websites', price: 'from £750' as string | undefined, sample: true },
      { name: 'Branding', price: 'from £300' as string | undefined, sample: true },
      { name: 'Seasonal packages', price: 'from £450' as string | undefined, sample: true },
    ],
    askForQuote: 'Ask for a quote',
  },

  faq: {
    label: 'FAQ',
    headline: 'Common questions.',
    items: [
      {
        q: 'How long does a project take?',
        a: 'Posters and social posts: from 24 hours. Videos: from 48 hours, depending on length. Websites: from 10 days. Branding depends on the scope. You get a date with the quote, before work starts — and for seasons like Ramadan, we plan ahead.',
        unconfirmed: false,
      },
      {
        q: 'How many revisions do I get?',
        a: 'Revisions are part of every project. The number of rounds is agreed in the quote, so your committee knows what to expect.',
        unconfirmed: true,
      },
      {
        q: 'Which languages can you work in?',
        a: 'English and Bengali.',
        unconfirmed: false,
      },
      {
        q: 'Will the files be ready for the printer?',
        a: 'Yes. Print work comes as print-ready PDFs, and you also get the editable source files.',
        unconfirmed: false,
      },
      {
        q: 'Who owns the files?',
        a: 'You do. The final files are delivered to you and they are yours.',
        unconfirmed: false,
      },
      {
        q: 'Do you work with mosques and charities across the UK?',
        a: 'Yes. Brief, drafts and revisions all happen over WhatsApp and email, so location is no barrier. I have worked with 17+ organisations in the UK, as well as in Türkiye and Bangladesh.',
        unconfirmed: false,
      },
    ],
  },

  contact: {
    label: 'Contact',
    headline: 'Tell me about your next notice, appeal or video.',
    whatsappCta: 'Message me on WhatsApp',
    emailCta: 'Send an email',
    formIntro: 'Or leave three details and WhatsApp opens with your message ready to send.',
    formSubmit: 'Open WhatsApp with my details',
  },
}

export function islamicWhatsappUrl(text: string = islamic.whatsappPrefill): string {
  return whatsappUrl(text)
}
