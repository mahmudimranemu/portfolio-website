# Archive

Not part of the build (outside `src/`, excluded from TypeScript and Tailwind).

`real-estate-site/` is the earlier version of this site, kept when the site was rebuilt around industry pages (Oct 2026). The real-estate offer moved to Plotworks, so these are kept for reuse there:

- `src/components/sections/` — the real-estate home page sections (hero, leaking-pipe problem, pinned system, case study, ten-tools comparison, pricing, about, FAQ, contact)
- `src/content/site.ts`, `src/content/caseStudy.ts`, `src/routes/case-study.pqt.tsx` — the real-estate copy and the PropertyQuestTurkey case study page
- `src/components/AskAI.tsx`, `src/server/`, `src/routes/api/chat.ts`, `src/lib/lead.ts`, `.env.example` — the "Ask AI" lead-capture chat (real-estate qualifying questions)
- `src/islamic-page/` — the UK masjid and charity landing page, now split into /masjid-islamic-centre and /charity-nonprofit

To restore a piece, move it back under `src/` and fix its imports.
