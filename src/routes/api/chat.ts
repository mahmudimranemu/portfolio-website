import { createFileRoute } from '@tanstack/react-router'
import { chat, status } from '../../server/assistant'
import { visitorId } from '../../server/leads'

// The small server function behind Ask Emu. On a static-only host this route does not exist,
// and the chat falls back to its fixed questions with send-by-WhatsApp / email buttons.
export const Route = createFileRoute('/api/chat')({
  server: {
    handlers: {
      GET: () => Response.json(status()),
      POST: async ({ request }) => {
        let input: unknown = null
        try {
          input = await request.json()
        } catch {
          // handled as invalid input
        }
        const { status: code, body } = await chat(input, visitorId(request))
        return Response.json(body, { status: code })
      },
    },
  },
})
