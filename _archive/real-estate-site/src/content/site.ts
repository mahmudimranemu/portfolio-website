// Single source of truth for all copy, prices, contact details and flags.
// Rule: no invented numbers, clients or results. Anything not yet confirmed is
// marked `unconfirmed: true` (shown with a "To confirm" tag) or left out.

export const site = {
  name: 'Mahmud Imran',
  nickname: 'Emu',
  brand: 'Mahmud Imran — Real Estate Systems',
  tagline: 'Lead-to-deal systems for real estate agencies',
  description:
    'I build and run the lead-to-deal system for real estate agencies: Meta lead ads, website, CRM, instant WhatsApp reply and reporting. Running today at PropertyQuestTurkey in Istanbul.',

  // Feeds canonical URLs, sitemap, robots.txt and JSON-LD.
  url: 'https://mahmudimranemu.com',
  ogImage: '/og-placeholder.png',

  contactDetails: {
    // Digits only, with country code, no "+".
    whatsappNumber: '8801986292556',
    whatsappIsPlaceholder: false,
    whatsappPrefill: "Hi Imran, I'd like a free lead-leak check for my agency.",
    email: 'hello@mahmudimranemu.com',
    emailIsPlaceholder: false,
  },

  flags: {
    // Shows "To confirm" tags next to unconfirmed content. Turn off only when nothing is left to confirm.
    showDraftMarkers: true,
    // Only turn on if the promise can be kept.
    showReplyPromise: true,
  },

  nav: [
    { label: 'System', hash: 'system' },
    { label: 'Case study', hash: 'case-study' },
    { label: 'Pricing', hash: 'pricing' },
    { label: 'About', hash: 'about' },
    { label: 'FAQ', hash: 'faq' },
  ],

  hero: {
    headline: ['One digital operation.', 'One accountable partner.'],
    subheading:
      'Co-founder and former COO of a branding agency. 6+ years building brands, websites and marketing for businesses in the UK, Türkiye and Bangladesh. Today I run the entire digital operation of an Istanbul real estate firm — and build the same system for agencies like yours.',
    primaryCta: 'Get a free lead-leak check',
    secondaryCta: 'See the system',
    proof: ['PropertyQuestTurkey', 'printAgraphy', '17+ UK organisations'],
    videoPlaceholder: 'Background video loop — ad → CRM card → WhatsApp reply',
  },

  problem: {
    headline: "Most agencies don't have a lead problem. They have a leak.",
    leaks: [
      { title: 'Slow first reply', text: 'A lead arrives at 11 pm; someone sees it the next afternoon.' },
      { title: 'Leads in five inboxes', text: 'Ad forms, WhatsApp, website, portals, email.' },
      { title: 'No idea which ad works', text: 'Spend is judged by clicks, not deals.' },
      { title: 'No follow-up routine', text: 'Warm buyers go cold and are forgotten.' },
    ],
  },

  system: {
    headline: 'One connected path from ad to deal.',
    steps: [
      { name: 'Attract', text: 'Meta lead ads, creatives, compliant copy.' },
      { name: 'Convert', text: 'Website and landing pages built for inquiries.' },
      { name: 'Capture', text: 'CRM: every lead in one place, tagged with its ad.' },
      { name: 'Respond', text: 'Instant WhatsApp reply, reminders for agents.' },
      { name: 'Measure', text: 'Every deal traced back to the ad that started it.' },
    ],
    plus: 'Plus brand system, SEO, video content and monthly reporting.',
  },

  caseStudy: {
    client: 'PropertyQuestTurkey',
    headline: 'The entire digital operation of an Istanbul property firm. Built and run by one person.',
    columns: [
      {
        label: 'Before',
        text: 'Scattered manual processes; leads in different places.',
        unconfirmed: true,
      },
      {
        label: 'What I built',
        text: 'Website, property management system, CRM, live Meta lead ads pipeline, brand system, video.',
        unconfirmed: false,
      },
      {
        label: 'Now',
        text: "An ad click becomes a tracked lead in the company's own CRM within seconds, with the exact ad stored on it.",
        unconfirmed: false,
      },
    ],
    // `sample: true` = rough placeholder figure, shown with a "Sample" tag.
    // Replace with real numbers approved by the client, then set sample to false.
    counters: [
      { value: 6, label: 'parts built: website, property system, CRM, ads pipeline, brand, video', sample: false },
      { value: 150, suffix: '+', label: 'leads a month captured in the CRM', sample: true },
      { value: 1, prefix: '<', suffix: ' min', label: 'to the first WhatsApp reply on a new lead', sample: true },
      { value: 300, suffix: '+', label: 'property listings managed', sample: true },
    ] as Array<{ value: number; prefix?: string; suffix?: string; label: string; sample: boolean }>,
    // DRAFT — written as a demo. Must be approved by Rafiq before launch.
    quote: {
      text: 'Before, our leads were spread across WhatsApp, ad forms and portals. Now every inquiry lands in our own CRM with the ad it came from, and gets a reply straight away. Imran built and runs the whole digital side of our business.',
      name: 'Rafiq',
      role: 'CEO, PropertyQuestTurkey',
      unconfirmed: true,
    },
    cta: 'Read the full case study',
    laptopPlaceholder: 'Screen recording — website and CRM (client names blurred)',
    phonePlaceholder: 'WhatsApp auto-reply',
  },

  // "Ten tools or one system" section. Wording follows the owner's brief.
  stack: {
    headline: "You're paying ten AI tools to do ten jobs. Pay one person instead.",
    intro:
      'Right now you pay for around ten different AI tools to do ten different things, and you or your team spend the hours running them. With me you pay one person. It saves your time, money and leads, so you can focus on your business.',
    today: {
      label: 'Today',
      title: 'Ten tools, held together by your time',
      steps: [
        { title: 'Owner and team', text: 'Your time and effort' },
        { title: 'Managing 9–10 different AI tools', text: '', tools: true },
        { title: 'Broken workflow', text: 'Nothing is connected', broken: true },
        { title: 'Lost leads', text: '' },
        { title: 'Lost sales', text: '' },
      ] as Array<{ title: string; text: string; tools?: boolean; broken?: boolean }>,
      // Illustrative examples of the kind of tools agencies juggle. Logos are third-party trademarks.
      tools: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'ElevenLabs', 'Zapier', 'Make', 'n8n', 'Notion', 'Mistral'],
    },
    withMe: {
      label: 'With me',
      title: 'One system, running by itself',
      live: 'Running 24/7',
      steps: [
        { title: 'Owner and team', text: '' },
        { title: 'You pay me', text: 'One person, one invoice' },
        { title: 'I build the system', text: '' },
        { title: 'Automated lead workflow', text: 'Ad → CRM → WhatsApp reply' },
        { title: 'Every lead reaches your team', text: '' },
        { title: 'More sales', text: '' },
      ],
    },
  },

  // AI lead-capture assistant ("Ask AI" button). Facts it may use come from this file only.
  assistant: {
    button: 'Ask AI',
    title: 'AI assistant',
    subtitle: 'An AI, not Imran',
    greeting:
      "Hi — I'm Imran's AI assistant (an AI, not Imran). Ask me about the system, the process or the prices — or tell me about your agency and I'll set up your free lead-leak check. What's your agency called, and where are you based?",
    // Used when no AI server is configured (static hosting or no API key): same questions, no AI.
    guidedGreeting:
      "Hi — the AI chat is offline right now, so I'll take your details with six quick questions and you can send them to Imran in one tap. First: what's your name?",
    guided: [
      { field: 'name', question: "What's your name?" },
      { field: 'agency', question: "Thanks. What's your agency called, and which city are you in?" },
      { field: 'leadsPerMonth', question: 'Roughly how many leads do you get a month?' },
      { field: 'biggestProblem', question: "What's the biggest problem with your leads right now?" },
      { field: 'whatsapp', question: "What's your WhatsApp number, with country code?" },
      { field: 'email', question: 'And your email? Type "skip" if you would rather not.' },
    ],
    guidedDone: 'That is everything. Press a button below to send it to Imran — nothing is sent until you do.',
    leadCardTitle: 'Your details',
    sendWhatsapp: 'Send to Imran on WhatsApp',
    sendEmail: 'Send by email',
    delivered: 'Sent to Imran.',
    notDelivered: 'Not sent yet — press a button to send it.',
    placeholder: 'Type your message',
    error: "Sorry, I couldn't reply just now. You can message Imran directly on WhatsApp instead.",
    privacyNote: 'Messages are processed by an AI service to write replies.',
  },

  comparison: {
    headline: 'AI can make the pieces. Someone still has to run the machine.',
    columns: ['DIY with AI tools', 'Digital agency', 'Me'],
    rows: [
      {
        label: 'Monthly cost',
        values: ['Low tools cost + your time', 'High — $1,500–$5,000+/month per service, plus setup fees', 'Mid — from $1,000/month'],
      },
      { label: 'Your time needed', values: ['Many hours a week', 'Meetings and briefings', 'About 1 hour a week'] },
      {
        label: 'Pieces connected (ads → CRM → WhatsApp)',
        values: ['Rarely', 'Often split across teams', 'Yes, one system'],
      },
      { label: 'Knows real estate', values: ['No', 'Sometimes', 'Runs it for a real estate firm today'] },
      { label: "Who's accountable", values: ['You', 'An account manager', 'Me, directly'] },
      { label: 'Speed of changes', values: ['As fast as you learn', 'Days, through tickets', 'Same week'] },
    ] as Array<{ label: string; values: [string, string, string]; unconfirmedIndex?: number }>,
    footnote: 'You pay for the result — leads that turn into deals — not for software or meetings.',
    // Where the agency price range comes from (published pricing guides, checked October 2026).
    sources: [
      {
        label: 'Flighted — Meta ads agencies: $1,000–$5,000/month retainers, $500–$7,000 setup, ad spend extra',
        url: 'https://www.flighted.co/blog/meta-ads-agency-cost-and-retainer-pricing-explained',
      },
      {
        label: 'The Search Sherpa — real estate SEO: $1,500–$8,000+/month',
        url: 'https://thesearchsherpa.com/real-estate-seo-pricing-guide/',
      },
      {
        label: 'Boomp — real estate social media by an agency: $1,500–$2,500+/month',
        url: 'https://boomp.net/blog/social-media-management-for-realtors',
      },
    ],
  },

  pricing: {
    headline: 'Three steps. Stop after any of them.',
    steps: [
      {
        name: 'Audit',
        price: 'from $300',
        priceNote: 'credited if you continue',
        time: '5 working days',
        includes: [
          'Test inquiry, timed',
          'Review of website, ads, forms and follow-up',
          'Written report + recorded walkthrough',
        ],
      },
      {
        name: 'Build',
        price: 'from $3,000',
        priceNote: '',
        time: '3–6 weeks',
        includes: [
          'Landing pages or website',
          'Meta lead ads',
          'CRM with ad tracking',
          'Instant WhatsApp reply',
          'Brand applied',
        ],
      },
      {
        name: 'Run',
        price: 'from $1,000/month',
        priceNote: '',
        time: 'Ongoing',
        includes: ['Weekly ad management', 'Creatives and video', 'Maintenance', 'Monthly report in leads and deals'],
      },
    ],
    smallPrint: 'Ad spend is paid by you, directly to Meta. You own every account and all data.',
    addOns: 'Optional add-ons: SEO, property listing production, video shoots and edits, extra languages.',
  },

  about: {
    headline: "I've built and run an agency before. Now I build systems.",
    paragraphs: [
      "I'm Mahmud Imran — most people call me Emu. I co-founded printAgraphy, a branding agency, and ran it as COO, leading a team of 8.",
      'Over 6+ years I have built brands, websites and marketing for businesses in the UK, Türkiye and Bangladesh.',
      'Today I am the whole digital department of PropertyQuestTurkey, an Istanbul real estate firm — and I build the same system for agencies like yours.',
    ],
    // Names cleared for public use.
    names: ['PropertyQuestTurkey', 'printAgraphy', 'Joytun Developer', 'GEO Properties', '17+ UK organisations'],
    howIBuild:
      'I design the system, write precise specs, and direct AI coding agents to build it — then check every piece myself.',
    portraitPlaceholder: 'Portrait',
  },

  faq: {
    headline: 'Questions agency owners ask.',
    // Answers use only facts from the strategy doc. `unconfirmed` = the doc gives no answer yet.
    items: [
      {
        q: 'Have you worked with agencies in my city?',
        a: 'My live system runs at PropertyQuestTurkey in Istanbul. I am now taking on a few agencies in Dubai and Bangladesh.',
        unconfirmed: false,
      },
      {
        q: 'Do I need a new website?',
        a: 'Not always. The audit reviews your current website, ads, forms and follow-up. The build step then covers landing pages or a full website, whichever the audit shows you need.',
        unconfirmed: false,
      },
      {
        q: 'Who pays for ads, and who owns the accounts?',
        a: 'Ad spend is paid by you, directly to Meta. You own every account and all data.',
        unconfirmed: false,
      },
      {
        q: 'How fast can we start?',
        a: 'We start with the audit, which takes 5 working days. A build takes 3–6 weeks after that.',
        unconfirmed: false,
      },
      {
        q: 'Which languages can you handle?',
        a: 'I work in English and Bengali. Other languages are an optional add-on — tell me which ones you need and I will confirm before we start.',
        unconfirmed: false,
      },
      {
        q: 'What happens if I stop the monthly plan?',
        a: 'You own every account and all data, so they stay with you. The work is split into three steps and you can stop after any of them.',
        unconfirmed: false,
      },
      {
        q: 'Do you work with developers, or only agencies?',
        a: 'Both. Alongside agencies, I have worked with property developers in Bangladesh, including Joytun Developer and GEO Properties.',
        unconfirmed: false,
      },
    ],
  },

  contact: {
    headline: 'Find out where your agency is losing leads — in a 4-minute video.',
    whatsappCta: 'Message me on WhatsApp',
    emailCta: 'Send an email',
    formIntro: 'Or leave three details and WhatsApp opens with your message ready to send.',
    formSubmit: 'Open WhatsApp with my details',
    replyPromise: 'I reply within 24 hours.',
  },
}

// --- derived helpers -------------------------------------------------------

export function whatsappUrl(text: string = site.contactDetails.whatsappPrefill): string {
  return `https://wa.me/${site.contactDetails.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function mailtoUrl(): string {
  return `mailto:${site.contactDetails.email}`
}

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString()
}
