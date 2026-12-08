# Portfolio Website Strategy — Real Estate Systems

Oct 12, 2026 · @rafiq

Your plan is strong; the site should sell one thing — the lead-to-deal system for real estate agencies — with PQT as the proof. Below are the few changes I'd make, then the full structure and content for every section.

## My recommendations

Six changes to your plan. Everything else I'd keep exactly as you described.

| Your idea | What I'd change | Why |
| --- | --- | --- |
| Case study after "Why me" | Move the PQT case study up, right after the system section | Proof is your strongest asset. Visitors should see it before they start doubting, not after |
| Separate "Why me vs AI" and "What I deliver vs agency vs AI" sections | Merge into one section: "Three ways to get this done" — DIY with AI, hire an agency, or me | Two sections making the same argument feel repetitive and make the page longer than needed |
| Show "how much they save" with numbers | Only use numbers you can source. Agency and tool prices need real quotes or published price pages; PQT numbers need Rafiq's approval | One made-up number destroys trust with a business owner who checks it |
| TanStack Router only (pure client-side React) | Use TanStack Start with pre-rendered (static) pages, or add pre-rendering | A plain client-side React site shows Google and AI search an almost empty page. Pre-rendering fixes this and keeps hosting free and simple |
| AI agent with no backend | The AI agent needs one tiny server function. Launch it in phase 2, after the site is live | The AI's secret key can't sit in the browser — anyone could steal it and run up your bill |
| Many animations everywhere | Animate a few things very well: hero, the system flow, the case study numbers. Keep the rest calm | Too much motion slows phones and distracts from the message. Restraint looks more premium |

## Site map and section order

Three pages at launch: the home page, the full PQT case study, and a privacy page (needed once the AI agent collects contact details).

**Pages**

- `/` — home page (the 10 sections below)
- `/case-study/pqt` — full case study, linked from the home page
- `/privacy` — short privacy note
- Later: `/blog`, `/audit` (a page for the free lead-leak check)

**Home page, top to bottom**

1. Hero — what you do, for whom, in one line
2. Problem — where agencies lose leads
3. The system — your solution, step by step
4. Case study — PQT, with a button to the full story
5. Three ways to get this done — DIY with AI vs agency vs you
6. How we work + pricing — Audit, Build, Run
7. About — co-founder story, experience, clients
8. FAQ
9. Contact call to action
10. AI representative — a floating chat button on every page (phase 2)

The story the visitor reads: *you're losing leads → here's the fix → it already works at PQT → it's smarter than the alternatives → here's what it costs → here's who I am → let's talk.*

## Sections 1–3: Hero, Problem, System

### 1. Hero

**Goal:** in 5 seconds the visitor knows what you do, for whom, and why to trust you.

Headline options (pick one):

1. **Every lead, answered. Every deal, tracked.**
2. **The digital system behind real estate agencies that close.**
3. **From ad click to closed deal — one system, one person.**

Subheading: *Co-founder and former COO of a branding agency. 6+ years building brands, websites and marketing for businesses in the UK, Türkiye and Bangladesh. Today I run the entire digital operation of an Istanbul real estate firm — and build the same system for agencies like yours.*

- Buttons: **Get a free lead-leak check** (primary) · **See the system** (scrolls down)
- Proof strip under the buttons: PropertyQuestTurkey · printAgraphy · 17+ UK organisations
- Visual: a background video loop (muted) showing a lead moving from an ad to a CRM card to a WhatsApp reply. Placeholder until you record it
- Motion: headline words rise in one by one; the video fades in behind; a small "scroll" cue pulses

### 2. Problem

**Headline:** Most agencies don't have a lead problem. They have a leak.

Four cards, one per leak:

1. **Slow first reply** — a lead arrives at 11 pm; someone sees it the next afternoon
2. **Leads in five inboxes** — ad forms, WhatsApp, website, portals, email
3. **No idea which ad works** — spend is judged by clicks, not deals
4. **No follow-up routine** — warm buyers go cold and are forgotten

- Motion: as the visitor scrolls, a "lead" dot drops through a leaking pipe; each card lights up at the point the dot falls out
- Your mystery-shop data fits here later: "I sent inquiries to 20 agencies. Here's how fast they replied." Only once you have real numbers

### 3. The system

**Headline:** One connected path from ad to deal.

Five steps, shown as a horizontal flow that fills in as you scroll (vertical on phones):

1. **Attract** — Meta lead ads, creatives, compliant copy
2. **Convert** — website and landing pages built for inquiries
3. **Capture** — CRM: every lead in one place, tagged with its ad
4. **Respond** — instant WhatsApp reply, reminders for agents
5. **Measure** — every deal traced back to the ad that started it

- Below the flow: "Plus brand system, SEO, video content and monthly reporting."
- Motion: the section pins in place while the steps fill in one by one; a line draws between them
- Each step has an image placeholder for a real screen (blurred PQT screens, with permission)

## Sections 4–5: Case study and comparison

### 4. Case study — PropertyQuestTurkey

**Headline:** The entire digital operation of an Istanbul property firm. Built and run by one person.

Three short columns (before → what I built → now):

| Before | What I built | Now |
| --- | --- | --- |
| Scattered manual processes; leads in different places *(confirm details with Rafiq)* | Website, property management system, CRM, live Meta lead ads pipeline, brand system, video | An ad click becomes a tracked lead in the company's own CRM within seconds, with the exact ad stored on it |

- **Numbers strip:** 3–4 large animated counters (they count up on scroll). Only use figures Rafiq approves — e.g. leads per month, response time, number of listings managed. Until then, use counts of things you built (e.g. "5 connected systems")
- **Visual:** a laptop mockup with a scrolling screen recording of the website and CRM (client names blurred)
- **Button:** Read the full case study → `/case-study/pqt`

The full case study page follows: the client → the challenge → the system (one block per part) → how I work (specs, phases, checks) → results → a quote from Rafiq if he agrees.

### 5. Three ways to get this done

**Headline:** AI can make the pieces. Someone still has to run the machine.

One comparison table, your column highlighted:

|  | DIY with AI tools | Digital agency | Me |
| --- | --- | --- | --- |
| Monthly cost | Low tools cost + your time | High (research real price ranges) | Mid — from $1,000/month |
| Your time needed | Many hours a week | Meetings and briefings | About 1 hour a week |
| Pieces connected (ads → CRM → WhatsApp) | Rarely | Often split across teams | Yes, one system |
| Knows real estate | No | Sometimes | Runs it for a real estate firm today |
| Who's accountable | You | An account manager | Me, directly |
| Speed of changes | As fast as you learn | Days, through tickets | Same week |

- Below the table, one line: "You pay for the result — leads that turn into deals — not for software or meetings."
- Before launch: fill the agency cost with real ranges from 3–4 published agency price pages, and cite them. Don't guess
- Motion: columns slide in; your column lifts slightly and gets a border

## Sections 6–9: Pricing, About, FAQ, Contact

### 6. How we work + pricing

**Headline:** Three steps. Stop after any of them.

| Step | What's included | Price | Time |
| --- | --- | --- | --- |
| 1. Audit | Test inquiry timed, review of website, ads, forms, follow-up; written report + recorded walkthrough | from $300 (credited if you continue) | 5 working days |
| 2. Build | Landing pages or website, Meta lead ads, CRM with ad tracking, instant WhatsApp reply, brand applied | from $3,000 | 3–6 weeks |
| 3. Run | Weekly ad management, creatives, video, maintenance, monthly report in leads and deals | from $1,000/month | Ongoing |

- Small print: "Ad spend is paid by you, directly to Meta. You own every account and all data."
- Optional add-ons line: SEO, property listing production, video shoots edit, extra languages
- Show prices as "from" — it filters out low-budget visitors without scaring good ones

### 7. About

**Headline:** I've built and run an agency before. Now I build systems.

- Portrait photo placeholder + 3 short paragraphs: co-founder and COO of printAgraphy (led a team of 8) → 6+ years with UK, Türkiye and Bangladesh clients → now the whole digital department of PQT
- A logo/name wall: brands you've worked with, exact wording from your attribution table *(confirm you're happy to name each one publicly)*
- One honest line on how you build: "I design the system, write precise specs, and direct AI coding agents to build it — then check every piece myself."

### 8. FAQ (6–8 questions)

- Have you worked with agencies in my city? *(honest answer: PQT in Istanbul; now taking a few agencies in Dubai and Bangladesh)*
- Do I need a new website?
- Who pays for ads, and who owns the accounts?
- How fast can we start?
- Which languages can you handle?
- What happens if I stop the monthly plan?
- Do you work with developers, or only agencies?

### 9. Contact

**Headline:** Find out where your agency is losing leads — in a 4-minute video.

- Two buttons: WhatsApp (primary) and email
- A short 3-field form as backup: name, agency website, WhatsApp number
- Under the buttons: "I reply within 24 hours" — only if you can keep that promise

## The AI representative

A good idea, and itself a live demo of what you sell — an instant reply at 11 pm. Build it in phase 2, after the site is live.

**What it does**

1. Answers questions about the system, the process and the price ranges on the site
2. Asks 4 qualifying questions: agency name, city, leads per month (rough), biggest problem
3. Asks for name and WhatsApp or email
4. Sends you a summary on WhatsApp/email and saves it to a Google Sheet (later: your CRM)

**Guardrails (written into its instructions)**

- Never quotes a final price — only the "from" prices on the site, then "Imran will confirm after the audit"
- Never invents results, clients or numbers; only facts you give it
- Says clearly it's an AI assistant, not you
- Stays on topic; politely declines unrelated questions
- Has a daily usage limit so a spammer can't run up your bill

**How it works, in plain words:** the chat window lives on your site. When someone types, the message goes to one small server function (a few lines of code on Cloudflare or Vercel, free or near-free at your volume). That function holds the secret AI key, asks the AI, and returns the answer. When a contact is captured, the same function sends it to you.

Until it's built, a WhatsApp button in the same spot does the job.

## Look and motion

Black and white, editorial, calm — the motion does the impressing, not the colour.

**Look**

- Colours: near-black `#0A0A0A`, white `#FAFAFA`, and 3 greys. No accent colour — emphasis comes from size, weight and white space. (If you ever want one accent, keep it to buttons only.)
- Type: one strong sans-serif for big headlines (e.g. Inter Display or Satoshi) plus a monospace for small labels and numbers
- Very large headlines, generous white space, thin 1px lines between sections
- Mostly dark sections with a few white ones, so the page has rhythm as you scroll
- Must work on phones first — most agency owners will open your link from WhatsApp

**Motion (scroll animation)**

| Where | Animation |
| --- | --- |
| Whole site | Smooth scrolling; text lines rise and fade in as they enter the screen |
| Hero | Headline words appear one by one; background video fades in |
| Problem | A "lead" dot falls through a leaking pipe as you scroll |
| System | Section pins in place; the 5 steps fill in one by one, joined by a drawing line |
| Case study | Numbers count up; laptop mockup screen scrolls |
| Comparison | Your column lifts and outlines itself |
| Buttons | Gentle magnetic hover on desktop |

Animations switch off automatically for visitors who set "reduce motion" on their phone or computer.

**Image and video placeholders** (grey boxes with an image or play icon until real media is ready)

- Hero: background video loop — ad → CRM card → WhatsApp reply
- System: 5 screen images, one per step
- Case study: laptop mockup with a scrolling screen recording + a phone mockup showing the WhatsApp auto-reply
- About: your portrait
- Optional: a 60-second "meet Imran" video in the About section — a face builds trust fast for a one-person business

All PQT screens must have client names, phone numbers and prices blurred.

## Tech stack, build phases, and what I need from you

**Tech stack, in plain words**

| Tool | What it does for you |
| --- | --- |
| React + TanStack Start (pre-rendered) | Builds the pages. "Pre-rendered" means each page is saved as finished HTML, so Google and AI search can read it |
| TanStack Router | Handles moving between pages (home → case study) |
| Tailwind CSS | Styling: colours, spacing, layout |
| GSAP + ScrollTrigger | The scroll animations (pinning, counters, drawing lines). Free for this use |
| Lenis | Makes scrolling feel smooth and soft |
| Cloudflare Pages or Vercel | Free hosting, connected to GitHub, so every change goes live automatically |
| Phase 2: one Cloudflare Worker / Vercel function | The small server piece for the AI chat |

This keeps your plan (static, no backend now) and leaves room for the blog and AI agent later.

**Build phases**

1. **Phase 0 — Content first (you + me):** finalise all copy and decide the headline. No design until the words are approved
2. **Phase 1 — Design mockup:** one static HTML version of the home page in black and white, with placeholders, to approve the look
3. **Phase 2 — Build:** the TanStack site with animations, then the case study page
4. **Phase 3 — Launch:** real media, SEO basics (titles, descriptions, sharing image), analytics
5. **Phase 4 — AI representative**

**What I need from you**

- [ ] Pick a hero headline (or tell me to write more)
- [ ] PQT numbers Rafiq approves, and whether you can quote him
- [ ] A short "before" description of PQT (what was manual/messy before your system)
- [ ] Confirm which client names you can show publicly
- [ ] Your WhatsApp number, email and domain
- [ ] A portrait photo, and blurred screenshots or screen recordings of the PQT website and CRM
- [ ] Approve the black-and-white direction and the phase order
