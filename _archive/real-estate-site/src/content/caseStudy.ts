import { site } from './site'

// Full PropertyQuestTurkey case study. Same rule as site.ts: only confirmed facts;
// sample figures and the draft quote are tagged on the page. Blocks with `text: null` show a "Details to be added" tag instead of invented copy.
export const pqt = {
  title: 'PropertyQuestTurkey case study',
  description:
    'How one person built and runs the entire digital operation of an Istanbul property firm: website, property management system, CRM, Meta lead ads pipeline, brand system and video.',
  client: {
    label: 'The client',
    text: 'PropertyQuestTurkey is an Istanbul real estate firm. I am its whole digital department: I built the system below and I run it today.',
  },
  challenge: {
    label: 'The challenge',
    text: site.caseStudy.columns[0].text,
    unconfirmed: true,
  },
  systemHeadline: 'The system, part by part.',
  blocks: [
    { name: 'Website', text: 'Built for inquiries.' },
    { name: 'Property management system', text: null },
    { name: 'CRM', text: 'Every lead in one place, tagged with the ad it came from.' },
    {
      name: 'Meta lead ads pipeline',
      text: "Live. An ad click becomes a tracked lead in the company's own CRM within seconds, with the exact ad stored on it.",
    },
    { name: 'Brand system', text: null },
    { name: 'Video', text: null },
  ] as Array<{ name: string; text: string | null }>,
  process: {
    headline: 'How I work.',
    intro: site.about.howIBuild,
    steps: [
      { name: 'Specs', text: 'I design the system and write precise specs before anything is built.' },
      { name: 'Phases', text: 'I direct AI coding agents to build it, one phase at a time.' },
      { name: 'Checks', text: 'I check every piece myself.' },
    ],
  },
  results: {
    headline: 'Results.',
    text: site.caseStudy.columns[2].text,
    pendingNote: 'Sample figures — real numbers to be added once approved by the client',
  },
}
