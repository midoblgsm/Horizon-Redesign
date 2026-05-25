# Horizon University Website — Claude Code Context

This file has two parts:
1. **Working on this repo** — everything Claude Code needs to develop/extend this project.
2. **Applying this design to another repo** — a step-by-step guide for transplanting the design system, components, and Manara chatbot into a different codebase.

---

## Part 1 — Working on this repo

### What this project is

A modern React + Vite website for **Horizon University** (horizon-university.tn), Tunisia's leading school of digital technologies and AI. Built as a complete redesign to compete with top-tier university websites (MIT, EPFL).

### How to run locally

```bash
pnpm install
# API server (port from $PORT env var, proxied at /api)
pnpm --filter @workspace/api-server run dev
# Frontend (port from $PORT env var, proxied at /)
pnpm --filter @workspace/horizon-university run dev
```

Required env vars:
- `DATABASE_URL` — Postgres connection string
- `CLAUDE_API_KEY` — Anthropic API key (powers Manara AI chat)
- `SESSION_SECRET`

### Monorepo structure

```
artifacts/
  horizon-university/     # React + Vite frontend (preview path: /)
  api-server/             # Express 5 API server (preview path: /api)
lib/
  db/                     # Drizzle ORM + PostgreSQL schema
  api-spec/               # OpenAPI spec → codegen source of truth
  api-zod/                # Generated Zod schemas (from codegen)
  api-client-react/       # Generated React Query hooks (from codegen)
```

### Frontend — artifacts/horizon-university/

**Stack:** React 18, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, framer-motion, wouter (routing)

**Brand:**
- Primary gold: `#F8C200` (CSS var `--primary`)
- Deep navy: `#044389` (CSS var `--secondary`)
- Font: Poppins (Google Fonts, loaded in `index.css` as first line — must be first or PostCSS fails silently)
- Logos: `public/logo-yellow-blue.png` (light bg), `public/logo-yellow-white.png` (dark bg)

**Pages** (`src/pages/`):
- `Home.tsx` — Hero + Manara AI chat, Academic Domains, Why Horizon, Testimonials, News, CTA
- `Programs.tsx` — Full program catalog grouped by level/track
- `About.tsx` — University story, leadership, values
- `Admissions.tsx` — Pre-registration form, requirements, key dates
- `Contact.tsx` — Contact form, location, social links

**Key components** (`src/components/`):
- `layout/Navbar.tsx` — Sticky transparent-to-solid header; Programs has a 4-column mega-dropdown; logo swaps on scroll
- `layout/Footer.tsx` — Full footer with social icons, nav links, address
- `ManaraChat.tsx` — AI career coaching widget (see Manara section)

**Routing:** wouter with `base={import.meta.env.BASE_URL.replace(/\/$/, "")}` — required for path-based proxy routing.

### API server — artifacts/api-server/

**Stack:** Express 5, TypeScript, esbuild (CJS bundle), pino logger

**Routes** (`src/routes/`):
- `GET /api/healthz` — health check
- `POST /api/manara/chat` — SSE stream: Manara AI career coaching chat (uses Anthropic SDK, `claude-sonnet-4-6`)
- `POST /api/manara/lead` — Lead capture: saves email + phone + direction statement

**Logging:** Always use `req.log` inside route handlers, never `console.log`.

### Manara AI career coach

Manara is an AI chatbot embedded as a lead magnet in the hero. She is a warm, structured career coach.

**Conversation flow:**
1. Turn 1: Asks about academic level (bac, bachelor, master) and interests
2. Turn 2: One focused follow-up to understand goals/strengths
3. Turn 3-4: Delivers a `[DIRECTION]` statement — a concise career direction recommending the best-fit program

**`[DIRECTION]` marker:** When Manara's response includes `[DIRECTION]`, the frontend strips the marker and transitions the UI to a lead capture form (email + phone) offering a LinkedIn Skills Report download.

**Lead capture flow:**
- After direction: gold card slides in with "Your personalized report is ready"
- Student fills email + phone → POST /api/manara/lead
- Success screen with "Start your application" CTA

**Manara knows:** All programs, LinkedIn 2026 skill clusters, Horizon differentiators. Responds in French or English matching the student's language.

### Real program catalog

**Preparatory:** Maths-Physics

**Bachelors — Tech:** Automatic and Industrial Computing, Business Computing, Computer Science
**Bachelors — Business:** Finance, Management, Marketing

**Masters — Tech:** Big Data & Data Science, Cybersecurity, DevOps & SRE, Internet of Things (IoT), SE & DevOps
**Masters — Business:** Accounting Control & Audit, Digital Human Resource Management, Digital Corporate Management, Financial Engineering, International Commerce & Marketing

**Engineering (5yr):** Business Computing, Electromechanics, SE DevOps & SRE, Systems Security, Telecommunications

**Double Degree:** France, Beijing Polytechnic, Binzhou Polytechnic, Guizhou College

### Generated images (in public/)

Do not delete — no external CDN:
- `hero-campus.png` — hero background
- `about-campus.png` — campus life / Why Horizon section
- `domain-ai.png` — AI & Data Science domain card
- `domain-cyber.png` — Cybersecurity domain card
- `logo-yellow-blue.png` — primary logo (light backgrounds)
- `logo-yellow-white.png` — reversed logo (dark/navy backgrounds)

### Pending / not yet implemented

- **PDF report download:** Add LinkedIn Skills Report PDF to `public/` and wire the submit response to trigger download.
- **Lead persistence:** `POST /api/manara/lead` logs server-side only — needs CRM/email integration (HubSpot, Mailchimp).
- **Certifications page:** Present on real site, not yet built.
- **International Students page:** Present on real site, not yet built.

### Key conventions

- No `console.log` in server code — use `req.log` (pino)
- Google Fonts `@import url(...)` must be the very first line in `index.css`
- Use `import.meta.env.VITE_*` for frontend env vars (prefix required by Vite)
- API calls from frontend use relative URLs (proxy handles routing)
- CSS custom properties use space-separated HSL: `:root { --primary: 47 100% 49%; }`

---

## Part 2 — Applying this design to a different repository

Use this section when the goal is to transplant the Horizon design system, layout patterns, and/or the Manara chatbot into a **different, existing codebase** — not to modify this repo.

### Step 1 — Understand the target repo first

Before touching anything, read the target repo and answer:
- What framework/bundler? (Next.js, Vite, CRA, plain HTML…)
- Does it already use Tailwind CSS? Which version (v3 vs v4)?
- Does it use shadcn/ui or another component library?
- Does it have an existing API server, or is it frontend-only?
- What is the routing solution? (React Router, Next.js App Router, wouter…)
- What package manager? (npm, pnpm, yarn)

Adjust every step below to match the target stack.

### Step 2 — Install dependencies

Minimum required packages for the design system:

```bash
# Core UI
npm install framer-motion lucide-react

# Tailwind CSS v4 (if not already installed)
npm install -D tailwindcss @tailwindcss/vite

# shadcn/ui (optional but recommended — use their CLI)
npx shadcn@latest init
```

If the target already uses Tailwind v3, keep it — just adapt the CSS variable syntax (see Step 3).

### Step 3 — Copy the design tokens

Add these CSS custom properties to the target's global CSS file. In Tailwind v4, put them in `@layer base` or directly in `:root`. In Tailwind v3, put them in `:root` and reference via `tailwind.config.js`.

```css
/* Must be first line if using Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

:root {
  /* Brand palette — Tailwind v4 space-separated HSL */
  --primary: 47 100% 49%;          /* gold #F8C200 */
  --primary-foreground: 222 47% 18%;
  --secondary: 214 91% 28%;        /* navy #044389 */
  --secondary-foreground: 0 0% 100%;
  --background: 0 0% 100%;
  --foreground: 222 47% 18%;
  --muted: 210 20% 96%;
  --muted-foreground: 215 16% 47%;
  --border: 214 32% 91%;
  --ring: 47 100% 49%;
  --radius: 0.75rem;
}

body {
  font-family: 'Poppins', sans-serif;
}
```

For Tailwind v3, register the tokens in `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'hsl(47 100% 49%)',
        secondary: 'hsl(214 91% 28%)',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
};
```

### Step 4 — Copy the components you need

Copy files from `artifacts/horizon-university/src/` into the target repo. Each component is self-contained. Adapt import paths to match the target structure.

**Navbar** (`src/components/layout/Navbar.tsx`):
- Depends on: `framer-motion`, `lucide-react`, logo image files
- Copy logo files from `artifacts/horizon-university/public/` into the target's public/static folder
- Replace the `Link` component import — swap `wouter` for whatever the target uses (e.g. `react-router-dom`, `next/link`)
- The transparent-to-solid scroll behavior and logo swap are self-contained in the component

**Footer** (`src/components/layout/Footer.tsx`):
- Depends on: `lucide-react`
- Replace `Link` import as above

**Manara chat widget** (`src/components/ManaraChat.tsx`):
- Depends on: `framer-motion`, `lucide-react`
- Replace the `fetch('/api/manara/chat', ...)` URL to match the target's API base path
- The SSE streaming parser, `[DIRECTION]` detection, and lead capture form are all contained in this single file

**Page sections** (Hero, Domains, Why, Testimonials, News, CTA):
- All in `src/pages/Home.tsx` — extract the sections you need as separate components
- Each section uses only Tailwind classes and framer-motion — no other deps

### Step 5 — Add the Manara API backend

If the target repo has a Node.js/Express backend:

1. Install the Anthropic SDK:
   ```bash
   npm install @anthropic-ai/sdk
   ```

2. Copy `artifacts/api-server/src/routes/manara.ts` into the target's routes folder.

3. Mount the router:
   ```typescript
   import manaraRouter from './routes/manara';
   app.use('/api', manaraRouter);
   ```

4. Set the env var:
   ```
   CLAUDE_API_KEY=sk-ant-...
   ```

5. Update the system prompt in `manara.ts` — replace Horizon-specific program names and differentiators with the target institution's content. The conversation structure (3-4 turns → `[DIRECTION]` → lead capture) is universal and can stay as-is.

If the target uses Next.js, convert the route to a Next.js Route Handler (`app/api/manara/chat/route.ts`) using the same Anthropic streaming pattern but with `ReadableStream` and `StreamingTextResponse`.

### Step 6 — Adapt routing

In `ManaraChat.tsx` and page files, replace all `wouter` imports:

| This repo (wouter) | React Router v6 | Next.js App Router |
|---|---|---|
| `import { Link } from 'wouter'` | `import { Link } from 'react-router-dom'` | `import Link from 'next/link'` |
| `import { useLocation } from 'wouter'` | `import { useLocation } from 'react-router-dom'` | `import { usePathname } from 'next/navigation'` |

### Step 7 — Copy the images

Copy from `artifacts/horizon-university/public/`:
- `logo-yellow-blue.png` — replace with the target's logo (same naming convention works)
- `logo-yellow-white.png` — inverted/reversed version of the logo for dark backgrounds
- `hero-campus.png`, `about-campus.png`, domain images — replace with the target's own images, or re-generate with AI using the same prompt style

### Step 8 — What to customize per client

These are the things that change per institution — everything else is reusable:

| What | Where |
|---|---|
| Brand colors (primary + secondary) | CSS `:root` variables |
| Font family | `@import` + `body { font-family }` |
| Logo files | `public/` folder + `Navbar.tsx` image paths |
| Program/course catalog | `Programs.tsx` + Manara system prompt in `manara.ts` |
| Institution differentiators | Manara system prompt in `manara.ts` |
| Nav links | `Navbar.tsx` links array |
| Footer content | `Footer.tsx` |
| Hero headline + subtext | `Home.tsx` hero section |
| Manara's name and persona | Manara system prompt — change "Manara" to any name |
| Lead capture offer (e.g. "LinkedIn Skills Report") | `ManaraChat.tsx` UI strings + `manara.ts` system prompt |
| API base path | `ManaraChat.tsx` fetch URL |
