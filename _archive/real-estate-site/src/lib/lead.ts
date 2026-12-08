import { site } from '../content/site'

/** What the assistant captures. Empty string = not given. */
export type Lead = {
  name: string
  agency: string
  city: string
  leadsPerMonth: string
  biggestProblem: string
  whatsapp: string
  email: string
  notes: string
}

export const emptyLead: Lead = {
  name: '',
  agency: '',
  city: '',
  leadsPerMonth: '',
  biggestProblem: '',
  whatsapp: '',
  email: '',
  notes: '',
}

export const leadLabels: Record<keyof Lead, string> = {
  name: 'Name',
  agency: 'Agency',
  city: 'City',
  leadsPerMonth: 'Leads per month',
  biggestProblem: 'Biggest problem',
  whatsapp: 'WhatsApp',
  email: 'Email',
  notes: 'Notes',
}

export function leadRows(lead: Lead): Array<[string, string]> {
  return (Object.keys(leadLabels) as Array<keyof Lead>)
    .filter((key) => lead[key].trim())
    .map((key) => [leadLabels[key], lead[key].trim()])
}

/** Plain-text summary used for the pre-filled WhatsApp message and email body. */
export function leadSummary(lead: Lead): string {
  return [site.contactDetails.whatsappPrefill, ...leadRows(lead).map(([label, value]) => `${label}: ${value}`)].join('\n')
}
