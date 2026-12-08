import { defineConfig, loadEnv } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { clients } from './src/content/clients.ts'
import { industries } from './src/content/industries.ts'
import { site } from './src/content/site.ts'

// Every page is saved as finished HTML at build time (static output in dist/client).
// Unpublished industry pages are built for review but left out of the sitemap (and set noindex).
const pages = [
  { path: '/' },
  ...industries.map((i) => ({ path: i.path, ...(i.published ? {} : { sitemap: { exclude: true } }) })),
  { path: '/work' },
  ...clients.filter((c) => c.caseStudy).map((c) => ({ path: `/work/${c.slug}` })),
  { path: '/bd' },
  { path: '/about' },
  { path: '/contact' },
  { path: '/privacy' },
]

export default defineConfig(({ mode }) => {
  // Server-only settings (GROQ_API_KEY, GMAIL_*) from a local .env, for `pnpm dev`.
  // They are read by server code via process.env and never sent to the browser.
  for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), ''))) process.env[key] ??= value

  return {
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, autoSubfolderIndex: true, failOnError: true },
      pages,
      sitemap: { enabled: true, host: site.url },
    }),
    viteReact(),
  ],
  ssr: { noExternal: ['gsap', '@gsap/react', 'lenis'] },
  }
})
