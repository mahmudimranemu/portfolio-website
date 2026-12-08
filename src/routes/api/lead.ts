import { createFileRoute } from '@tanstack/react-router'
import { emailEnabled, overLimit, sendLead, toContext, toLead, visitorId } from '../../server/leads'

// Emails an enquiry that did not need the AI: the Contact form, the real estate audit form,
// or the chat's fixed questions when the AI is off. A filled honeypot field is treated as spam.
export const Route = createFileRoute('/api/lead')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!emailEnabled()) return Response.json({ delivered: false, error: 'Email is not configured.' }, { status: 503 })
        let input: { lead?: unknown; context?: unknown; company_url?: unknown } = {}
        try {
          input = await request.json()
        } catch {
          return Response.json({ delivered: false, error: 'Invalid request.' }, { status: 400 })
        }
        if (typeof input.company_url === 'string' && input.company_url) return Response.json({ delivered: true })
        if (overLimit(`lead:${visitorId(request)}`, 10)) {
          return Response.json({ delivered: false, error: 'Too many enquiries today.' }, { status: 429 })
        }
        const lead = toLead(input.lead)
        if (!lead) return Response.json({ delivered: false, error: 'Name and a way to contact you are required.' }, { status: 400 })
        const delivered = await sendLead(lead, toContext(input.context))
        return Response.json({ delivered }, { status: delivered ? 200 : 502 })
      },
    },
  },
})
