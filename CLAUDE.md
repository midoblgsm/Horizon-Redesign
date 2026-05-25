# Horizon University Website — Claude Code Context

## What this project is

A modern React + Vite website for **Horizon University** (horizon-university.tn), Tunisia's leading school of digital technologies and AI. Built as a complete redesign to compete with top-tier university websites (MIT, EPFL). Live at `horizon-university.tn`.

## How to run locally

```bash
pnpm install
# API server (port 5000, proxied at /api)
pnpm --filter @workspace/api-server run dev
# Frontend (port from $PORT env var, proxied at /)
pnpm --filter @workspace/horizon-university run dev
```

Required env vars (already set in Replit):
- `DATABASE_URL` — Postgres connection string
- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Replit AI proxy base URL
- `AI_INTEGRATIONS_OPENAI_API_KEY` — Replit AI proxy key (dummy string for SDK compat)
- `SESSION_SECRET`

## Monorepo structure

```
artifacts/
  horizon-university/     # React + Vite frontend (preview path: /)
  api-server/             # Express 5 API server (preview path: /api)
lib/
  db/                     # Drizzle ORM + PostgreSQL schema
  api-spec/               # OpenAPI spec → codegen source of truth
  api-zod/                # Generated Zod schemas (from codegen)
  api-client-react/       # Generated React Query hooks (from codegen)
  integrations-openai-ai-server/   # OpenAI SDK client (server-side)
  integrations-openai-ai-react/    # React hooks for voice/audio
```

## Frontend — artifacts/horizon-university/

**Stack:** React 18, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, framer-motion, wouter (routing)

**Brand:**
- Primary gold: `#F8C200` (CSS var `--primary`)
- Deep navy: `#044389` (CSS var `--secondary`)
- Font: Poppins (Google Fonts, loaded in `index.css` as first line)
- Logos: `public/logo-yellow-blue.png` (light bg), `public/logo-yellow-white.png` (dark bg)

**Pages** (`src/pages/`):
- `Home.tsx` — Landing page: two-column hero + Manara AI chat widget, Academic Domains, Why Horizon, Testimonials, News, CTA
- `Programs.tsx` — Full program catalog (Preparatory, Bachelors Tech/Business, Masters Tech/Business, Engineering, Double Degree)
- `About.tsx` — University story, leadership, values
- `Admissions.tsx` — Pre-registration form, requirements, key dates
- `Contact.tsx` — Contact form, location, social links
- `not-found.tsx` — 404

**Key components** (`src/components/`):
- `layout/Navbar.tsx` — Sticky transparent-to-solid header; "Programs" has a 4-column mega-dropdown with all programs; logo swaps between yellow/blue and yellow/white on scroll
- `layout/Footer.tsx` — Full footer with social icons, nav links, address
- `ManaraChat.tsx` — AI career coaching chat widget (see Manara section below)

**Routing:** wouter with `base={import.meta.env.BASE_URL.replace(/\/$/, "")}` — required for Replit proxy path routing.

## API server — artifacts/api-server/

**Stack:** Express 5, TypeScript, esbuild (CJS bundle), pino logger

**Routes** (`src/routes/`):
- `GET /api/healthz` — health check
- `POST /api/manara/chat` — SSE stream: Manara AI career coaching chat
- `POST /api/manara/lead` — Lead capture: saves email + phone + direction statement

**Logging:** Always use `req.log` inside route handlers, never `console.log`.

## Manara AI career coach

Manara is an AI chatbot embedded as a lead magnet in the hero section of the homepage. She is a warm, structured career coach.

**Conversation flow:**
1. Turn 1: Asks about academic level (bac, bachelor, master) and interests
2. Turn 2: One focused follow-up to understand goals/strengths
3. Turn 3-4: Delivers a `[DIRECTION]` statement — a concise career direction recommending the best-fit Horizon program

**`[DIRECTION]` marker:** When Manara's response includes `[DIRECTION]`, the frontend (`ManaraChat.tsx`) strips the marker from display and transitions the UI to a **lead capture form** (email + phone) offering a personalized LinkedIn Skills Report download.

**Lead capture flow:**
- After direction: gold card slides in: "Your personalized report is ready"
- Student fills email + phone → POST /api/manara/lead
- Success screen with "Start your application" CTA

**Manara knows:**
- All Horizon programs (Preparatory, Bachelors Tech/Business, Masters Tech/Business, Engineering 5yr, Double Degree)
- LinkedIn 2026 Top Rising Skills mapped to each program
- Horizon key differentiators (founders at Apple/LinkedIn, NVidia partner, free AI certifications, 100% English, 7000+ Coursera courses, small cohorts, double competency)
- Responds in same language as student (French or English)
- Stays strictly on career guidance topic

## Real program catalog (from horizon-university.tn)

**Preparatory:** Maths-Physics

**Bachelors — Tech:** Automatic and Industrial Computing, Business Computing, Computer Science
**Bachelors — Business:** Finance, Management, Marketing

**Masters — Tech:** Big Data & Data Science, Cybersecurity, DevOps & SRE, Internet of Things (IoT), SE & DevOps
**Masters — Business:** Accounting Control & Audit, Digital Human Resource Management, Digital Corporate Management, Financial Engineering, International Commerce & Marketing

**Engineering (5yr):** Business Computing, Electromechanics, SE DevOps & SRE, Systems Security, Telecommunications

**Double Degree:** France, Beijing Polytechnic, Binzhou Polytechnic, Guizhou College

## Generated images (in public/)

Generated by AI during initial build. Do not delete — no external CDN:
- `hero-campus.png` — hero background
- `about-campus.png` — campus life / Why Horizon section
- `domain-ai.png` — AI & Data Science domain card
- `domain-cyber.png` — Cybersecurity domain card
- `logo-yellow-blue.png` — primary logo (light backgrounds)
- `logo-yellow-white.png` — reversed logo (dark/navy backgrounds)

## Pending / not yet implemented

- **PDF report download:** The lead capture form collects email + phone but the actual LinkedIn Skills Report PDF has not been provided yet. When available, add it to `public/` and wire the submit response to trigger download.
- **Lead persistence:** `POST /api/manara/lead` currently only logs server-side. Needs CRM or email integration (e.g. HubSpot, Mailchimp) to actually route captured leads.
- **Certifications page:** The real site has a Certifications section in the nav. Not yet built.
- **International Students page:** Referenced in real site nav. Not yet built.

## Key conventions

- No `console.log` in server code — use `req.log` (pino)
- All Google Fonts `@import url(...)` must be the **very first line** in `index.css`
- Use `import.meta.env.VITE_*` for frontend env vars (prefix required)
- API calls from frontend use relative URLs (proxy handles routing)
- `data-testid` on every interactive and meaningful element
- CSS custom properties use space-separated HSL: `:root { --primary: 47 100% 49%; }`
- No `react` import needed in JSX files (Vite JSX transformer handles it)
