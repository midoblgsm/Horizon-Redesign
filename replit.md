# Horizon University

Modern React + Vite website redesign for Horizon University (horizon-university.tn) — Tunisia's leading school of digital technologies and AI.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/horizon-university run dev` — run the frontend (dynamic port, proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

Required env vars: `DATABASE_URL`, `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`, `SESSION_SECRET`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18, Vite, Tailwind CSS v4, shadcn/ui, framer-motion, wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- AI: OpenAI via Replit AI Integrations proxy
- Build: esbuild (CJS bundle)

## Where things live

- Frontend pages: `artifacts/horizon-university/src/pages/`
- Navbar + Footer: `artifacts/horizon-university/src/components/layout/`
- Manara AI chat widget: `artifacts/horizon-university/src/components/ManaraChat.tsx`
- API routes: `artifacts/api-server/src/routes/`
- Manara system prompt + lead endpoint: `artifacts/api-server/src/routes/manara.ts`
- Brand logos: `artifacts/horizon-university/public/` (logo-yellow-blue.png, logo-yellow-white.png)
- DB schema: `lib/db/src/schema/`
- OpenAPI spec (source of truth): `lib/api-spec/openapi.yaml`

## Architecture decisions

- **Stateless Manara chat:** Conversation history is passed with each request body — no DB persistence needed for the lead magnet flow. Keeps the feature simple and fast.
- **`[DIRECTION]` SSE marker:** Manara prefixes her final statement with `[DIRECTION]`; the frontend detects it to trigger the lead capture form UI transition without extra API roundtrips.
- **Transparent navbar:** Header transitions from fully transparent (hero pages) to white/frosted on scroll. Logo swaps between yellow/white and yellow/blue versions accordingly.
- **Mega-dropdown programs nav:** Programs menu uses a 4-column hover dropdown matching the real site's structure rather than a separate nav page.
- **Path-based proxy routing:** Replit's shared proxy routes `/api/*` to the Express server and `/` to Vite. Services must handle their full base path; never hardcode ports.

## Product

- **5-page university website:** Home (hero + Manara AI + domains + why + testimonials + news + CTA), Programs, About, Admissions, Contact
- **Manara lead magnet:** AI career coach embedded in the hero — guides students through 3-4 turns to a personalized program recommendation, then captures email + phone for a LinkedIn Skills Report download
- **Full program catalog:** Preparatory, Bachelors (Tech & Business), Masters (Tech & Business), Engineering 5yr, Double Degree partnerships with French and Chinese universities

## User preferences

- Real program names from the actual horizon-university.tn catalog (not invented ones)
- Brand colors: gold `#F8C200` + navy `#044389`, font Poppins
- No emojis in UI copy
- Manara should respond in the student's language (French or English)

## Gotchas

- Google Fonts `@import url(...)` must be the **very first line** of `index.css` — PostCSS fails silently otherwise
- Do not run `pnpm dev` at workspace root — use `pnpm --filter` or restart workflows
- Verify artifacts with `pnpm --filter @workspace/<slug> run typecheck`, not `build` (build needs workflow-provided env vars)
- `AI_INTEGRATIONS_OPENAI_API_KEY` is a dummy string for SDK compat — it works as long as `BASE_URL` is also set

## Pending

- PDF download: Lead capture form is wired, but the LinkedIn Skills Report PDF hasn't been provided. Add to `public/` when ready.
- Lead routing: `POST /api/manara/lead` logs server-side only — needs CRM/email integration
- Certifications and International Students pages (present on real site, not yet built)

## Pointers

- See `CLAUDE.md` for full Claude Code handoff documentation
- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
