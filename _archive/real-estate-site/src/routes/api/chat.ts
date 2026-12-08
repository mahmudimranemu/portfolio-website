import { createFileRoute } from '@tanstack/react-router'
import { assistantEnabled, chat } from '../../server/assistant'

// The one small server function behind the "Ask AI" widget. On a static-only host this
// route does not exist and the widget falls back to its guided questions.
export const Route = createFileRoute('/api/chat')({
  server: {
    handlers: {
      GET: () => Response.json({ enabled: assistantEnabled() }),
      POST: async ({ request }) => {
        const visitor =
          request.headers.get('cf-connecting-ip') ||
          request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
          'unknown'
        let input: unknown = null
        try {
          input = await request.json()
        } catch {
          // handled as invalid input below
        }
        const { status, body } = await chat(input, visitor)
        return Response.json(body, { status })
      },
    },
  },
})
