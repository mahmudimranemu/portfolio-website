# Mahmud Imran: Digital partner

Source code for **[mahmudimranemu.com](https://mahmudimranemu.com)**, the portfolio and services site of Mahmud Imran (Emu), co-founder and former COO of printAgraphy.

> *Your digital department, run by one person.*

The site presents brand, website, campaign and systems work for charities, masjids, property firms, travel businesses, consultancies and established brands in the UK, Türkiye and Bangladesh.

## What's on the site

| Page | Path |
| --- | --- |
| Home: hero, proof, industries, clients | `/` |
| Industry pages | `/real-estate`, `/charity-nonprofit`, `/masjid-islamic-centre`, `/travel`, `/consultancy`, `/small-business`, `/corporate-consumer-brands` |
| Work and case studies | `/work`, `/work/:client` |
| Bangladesh page | `/bd` |
| About, Contact, Privacy | `/about`, `/contact`, `/privacy` |

It also has these features:

- **Ask Emu**: an AI assistant on every page that answers visitor questions. It runs on Groq through a server function and falls back to fixed questions when no API key is set.
- **Enquiry forms**: these send leads to Gmail through Nodemailer.
- **SEO**: every page is pre-rendered to static HTML, and the build also produces a sitemap, `robots.txt` and JSON-LD. Unpublished industry pages are built but set to `noindex` and left out of the sitemap.
- **Motion**: GSAP animations and Lenis smooth scrolling, kept to a few key moments.

## Tech stack

- [TanStack Start](https://tanstack.com/start) with React 19, using TanStack Router file-based routing and static prerendering
- Vite 8 and TypeScript
- Tailwind CSS 4
- GSAP and Lenis
- Groq API (Ask Emu) and Nodemailer (enquiries)
- Deployed on Vercel

## Project structure

```
src/
  content/      All copy: site.ts, industries.ts, clients.ts, realEstate.ts, bangladesh.ts
  routes/       Pages, plus api/chat.ts (Ask Emu) and api/lead.ts (enquiries)
  components/   Layout chrome, page blocks, UI primitives, AskEmu widget
  server/       Server-only code: assistant, prompt, lead emails
  lib/          SEO, motion, media and lead helpers
  styles/       Global CSS
public/         Static files, favicon, redirects
images/         Project and portrait images
scripts/        Build helpers (robots.txt)
```

Most text changes happen in `src/content/`. Content that hasn't been confirmed yet shows a visible "To confirm" tag, controlled by `site.flags.showDraftMarkers`.

## Getting started

```bash
pnpm install
cp .env.example .env   # then fill in the values
pnpm dev               # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server on port 3000 |
| `pnpm build` | Generate `robots.txt` and build static pages to `dist/client` |
| `pnpm preview` | Serve the built site on port 4173 |
| `pnpm typecheck` | Run the TypeScript checks |

## Environment variables

These are server-side only, so they never reach the browser. `.env.example` explains each one.

| Variable | Purpose |
| --- | --- |
| `GROQ_API_KEY` | Enables AI replies in Ask Emu |
| `GROQ_MODEL` | Optional Groq model (must support tool use) |
| `ASSISTANT_DAILY_LIMIT` | Optional cap on AI replies per day (default 500) |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Gmail account and app password that send enquiry emails |
| `LEAD_TO_EMAIL` | Optional inbox for enquiries (defaults to `GMAIL_USER`) |
| `LEAD_EMAIL_DRY_RUN` | Set to `1` to log enquiries instead of emailing them |

Never commit `.env`. It is already in `.gitignore`.

## Contact

- Website: [mahmudimranemu.com](https://mahmudimranemu.com)
- Email: hello@mahmudimranemu.com
