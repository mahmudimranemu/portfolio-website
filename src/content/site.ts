// Shared site details, home, About and Contact copy.
// Industry pages live in industries.ts, clients and case studies in clients.ts.
// Rule: no invented numbers, clients, quotes or results. Anything not yet confirmed is
// shown with a visible "To confirm" tag (flags.showDraftMarkers) or left out.

export const site = {
  name: 'Mahmud Imran',
  nickname: 'Emu',
  brand: 'Mahmud Imran — Digital partner',
  tagline: 'Your digital department, run by one person',
  description:
    'Brand, website, campaigns and systems for charities, masjids, property firms, travel businesses, consultancies and established brands, from the co-founder and former COO of printAgraphy.',

  // Feeds canonical URLs, sitemap, robots.txt and JSON-LD.
  url: 'https://mahmudimranemu.com',
  ogImage: '/og-placeholder.png',

  contactDetails: {
    // Digits only, with country code, no "+".
    whatsappNumber: '8801986292556',
    whatsappIsPlaceholder: false,
    whatsappPrefill: "Hi Imran, I'd like to talk about a project.",
    email: 'hello@mahmudimranemu.com',
    emailIsPlaceholder: false,
    // Booking link (Calendly, Cal.com, Google Calendar…). Empty = the Contact page shows a "to add" tag instead.
    calendarUrl: '',
  },

  flags: {
    // Shows "To confirm" tags next to unconfirmed content. Turn off only when nothing is left to confirm.
    showDraftMarkers: true,
    // Only turn on if the promise can be kept.
    showReplyPromise: true,
  },

  nav: {
    logo: 'IMRAN',
    tagline: 'Your Digital Department',
    home: 'Home',
    work: 'Work',
    industries: 'Industry',
    about: 'About',
    cta: 'Start a project',
    notSure: 'Not sure which fits? Tell me about your business.',
  },

  home: {
    hero: {
      eyebrow: 'Digital partner · Dhaka · UK · Istanbul',
      headline: 'Your digital department, run by one person.',
      sentence:
        'Brand, website, campaigns and systems for charities, masjids, property firms, travel businesses, consultancies and established brands, from the co-founder and former COO of printAgraphy.',
      cta: 'Book a call',
      secondary: 'See the work',
      proof: ['6+ years', '17+ UK organisations', 'Led a team of 8 at printAgraphy'],
    },
    // Text only until each client approves logo use.
    names: [
      'IslamicHelp',
      'MuslimAid',
      'BlackStone Charity',
      'Standard Chartered',
      'Agrani Bank',
      'Sajeeb Group / Kolson',
      'Shah Cement',
      'PropertyQuestTurkey',
    ],
    belief: 'Most businesses do not have a design problem or a website problem. They have a connection problem.',
    industries: {
      label: '',
      headline: 'Choose your industry.',
      notSure: { name: 'Not sure?', line: 'Tell me the business and I will say honestly whether I can help.' },
    },
    work: {
      label: '',
      headline: 'My Clients.',
      // First eight cards on the home page, in this order.
      featured: [
        'blackstone-charity',
        'taha-academy',
        'islamichelp',
        'agrani-bank',
        'standard-chartered',
        'sajeeb-group-kolson',
        'sb-group',
        'propertyquestturkey',
      ],
      all: 'See all clients',
    },
    closing: {
      headline: 'Bring me the messy version.',
      text: 'The inconsistent brand, the outdated website, the campaigns with no pipeline.',
    },
  },

  about: {
    title: 'About Me',
    headline: "I've built and run an agency before. Now I build systems.",
    paragraphs: [
      "I'm Mahmud Imran — most people call me Emu. I'm based in Dhaka and work with organisations in the UK, Bangladesh and Türkiye.",
      'For five years I co-founded and ran printAgraphy as COO, leading a team of 8.',
      'Over 6+ years I have delivered remotely for 17+ UK organisations, including masjids, Islamic centres and charities, with communication and approvals arranged around their working schedule.',
      'Today I build and run the full digital operation of PropertyQuestTurkey, an Istanbul property firm: brand, public website, property management system, CRM and Meta lead tracking.',
    ],
    howIBuild:
      'Design, marketing and video are hands-on. For technical systems, I architect them, write the specifications and acceptance criteria, and direct AI coding agents to build them — then check every piece myself.',
    attribution:
      'Company work is always separated from what I personally made, and every case study says which is which.',
    portraitPlaceholder: 'Portrait',
  },

  // Ask Emu: the AI assistant chat (answers questions, reads a visitor's website, takes enquiries). Facts it may use come from the content files only.
  assistant: {
    button: 'Ask Emu',
    title: 'Ask Emu',
    subtitle: 'My AI agent · I reply personally within 24h',
    greeting:
      "Hi, I'm Emu — well, my AI agent, trained on my work. Ask me anything: my experience, past clients, prices, or tell me about your business (or share your website) and I'll suggest how I could help.",
    chips: ['Book a call', 'What is your experience?', 'How can you help my business?', 'Who have you worked with?'],
    bookPrompt: "Happy to set up a call. What's the best way for me to reach you?",
    // Used when the AI is not available (static host or no API key): same details, fixed questions.
    guidedGreeting:
      "Hi, I'm Emu. My AI agent is offline right now, but leave your details and I'll get back to you personally.",
    guided: {
      phone: "What's your phone number, with country code?",
      whatsapp: "What's your WhatsApp number, with country code?",
      email: "What's your email address?",
      name: 'Thanks. And your name?',
      business: 'What type of business or organisation is it? (e.g. charity, property developer, travel agency)',
      organisation: "What's it called? A website link helps too.",
      need: 'Last one: what do you need help with?',
      done: 'That is everything, thank you.',
    },
    sending: 'Sending your details…',
    delivered: "Sent. I'll get back to you within 24 hours.",
    notDelivered: 'Not sent automatically — press a button to send it to me.',
    leadCardTitle: 'Your details',
    sendWhatsapp: 'Send to me on WhatsApp',
    sendEmail: 'Send by email',
    placeholder: 'Type your message',
    error: "Sorry, my AI agent couldn't reply just now. You can message me on WhatsApp instead.",
    privacyNote: 'Messages are processed by an AI service (Groq) to write replies. Links you share are opened to read the page.',
  },

  contact: {
    title: 'Book A Call',
    headline: 'Tell me what you want fixed.',
    intro: 'A few short fields, or ask Emu and the AI will take your details. I will reply with whether I can help and a practical next step.',
    whatsappCta: 'Message me on WhatsApp',
    emailCta: 'Send an email',
    calendarCta: 'Pick a time for a call',
    calendarMissing: 'Calendar link to add',
    sendEmail: 'Send by email',
    sendWhatsapp: 'Send on WhatsApp',
    optionalLabel: 'Optional — helps me reply with a clearer scope',
    replyPromise: 'I reply within 24 hours.',
  },
}

// --- derived helpers -------------------------------------------------------

export function whatsappUrl(text: string = site.contactDetails.whatsappPrefill): string {
  return `https://wa.me/${site.contactDetails.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function mailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString().replaceAll('+', '%20')
  return `mailto:${site.contactDetails.email}${query ? `?${query}` : ''}`
}

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString()
}
