# EVARA Healthcare Consultancy — PRD

## Problem Statement
Build a website for EVARA, a healthcare consultancy company in India. Content sourced from two user-supplied documents: `EVARA_Presentation.pptx` and `EVARA_Healthcare_Transformation_Framework_Updated.docx`, plus the EVARA brand logo.

## Brand Snapshot
- Name: EVARA
- Tagline: Empowering Healthcare Through Excellence
- Mission: Empower healthcare institutions through data-driven insights, capability building and sustainable transformation.
- Vision: Become the most trusted healthcare transformation partner across healthcare ecosystems.
- Palette: **REDESIGNED (June 2026)** — Dark premium theme: deep forest green bg (#07130E), bright emerald accent (#3DDC97), no navy/blue (user requirement: logo colors only)
- Typography: **REDESIGNED (June 2026)** — Cabinet Grotesk (headings, via Fontshare) + Manrope (body)

## User Choices (recorded)
- Contact info: placeholder (contact@evara.in, +91 99999 00000, Bengaluru, India) — to be replaced by client.
- Scope: marketing site + Book a Consultation form with date/time scheduling.
- Design: Match logo palette, lighter sage tones.
- CTA: "Book a Consultation".

## User Personas
1. Hospital / IVF center COO or Quality head exploring transformation partners.
2. Healthcare startup founder seeking operating model & analytics support.
3. EVARA admin reviewing inbound consultation requests and contact messages.

## Architecture
- Backend: FastAPI (`/app/backend/server.py`) with MongoDB via Motor. Routes prefixed `/api`.
- Frontend: React + react-router-dom + Tailwind + shadcn/ui. Editorial sage palette via CSS variables in `index.css`.
- Auth: simple `X-Admin-Token` header for admin endpoints (token in `/app/backend/.env`).

### Routes
Backend:
- `GET /api/health`, `GET /api/`
- `POST /api/consultations` (public), `GET /api/consultations` (admin), `PATCH /api/consultations/{id}?status=` (admin)
- `POST /api/contacts` (public), `GET /api/contacts` (admin)
- `POST /api/admin/login`, `GET /api/admin/stats` (admin)

Frontend:
- `/` Home (hero, industries marquee, promise, HETS framework, services, outcomes, engagement models, team, final CTA)
- `/about`, `/services`, `/framework`, `/industries`, `/contact`
- `/book` Book a Consultation (shadcn Calendar + time select + form, POSTs to /api/consultations)
- `/admin` Admin dashboard (login → stats + Consultations tab w/ status select + Contacts tab)

## Implemented (Dec 2025)
- Full marketing site with 8 routes, editorial Playfair + Manrope typography, sage/cream palette.
- HETS framework displayed as 4-phase deep-dive on dedicated page + summary on home.
- Industries marquee using `react-fast-marquee`.
- Booking form with date picker (shadcn Calendar in Popover) + time slot select + service interest + validation toasts (sonner).
- Contact form storing submissions to MongoDB.
- Admin panel with token-gated dashboard, stats, status workflow (new/contacted/scheduled/completed/archived), refresh + sign-out.
- Browser tab title + meta description branded for EVARA.

## Testing
- `testing_agent_v3` iteration 1: 20/20 backend tests passed, all frontend flows passed. Report: `/app/test_reports/iteration_1.json`.

## June 2026 Updates
- Added dedicated Operational Assessment page at `/operational-assessment` (click-and-go pill tabs: Overview, Methodology (6 clickable steps), What We Assess (5 area chips), Deliverables & Benefits (with at-a-glance table), Why EVARA). CTA links to /book.
- Added "Flagship Diagnostic" teaser card on Services page linking to the new page.
- Added "Operational Assessment" to SERVICE_OPTIONS in booking form.
- Content lives in `OPERATIONAL_ASSESSMENT` export in `/app/frontend/src/data/evara.js`; new icons (ClipboardCheck, Lightbulb, Route, Users, Cpu) added to Icon.jsx.
- Verified via screenshots: all 5 tabs, methodology step switching, assess area switching, teaser render correctly.

## Backlog
- P1: Replace placeholder contact info with client's real email/phone/address.
- P1: Add a Resend/SendGrid integration to email EVARA on every new consultation request (currently only stored in DB).
- P2: Case studies / client testimonials section.
- P2: Insights/blog with admin authoring UI.
- P2: NABH/JCI service detail subpages.
- P2: Replace placeholder admin shared-token with proper email/password admin auth (call integration_playbook_expert_v2 when implementing).
- P3: SEO — sitemap, robots, JSON-LD organization schema.

## Test Credentials
See `/app/memory/test_credentials.md`.

## Changelog
- **June 2026 — Full modern dark redesign** (user: "site looks too old, make it modern"). User chose dark & premium theme, logo-green colors only (no navy/blue). Implemented: dark forest-green palette via CSS vars in `index.css` (single source of truth), Cabinet Grotesk headings replacing Cormorant serif (`.font-serif` class remapped), glassmorphic navbar, emerald pill CTAs with glow, dark shadcn tokens, dark Recharts palettes (per-file `C` objects in all 4 CaseStudy pages, chart cards #0C211A), dark inputs/datepicker/admin badges, logo in white rounded chip, hero watermark inverted with screen blend. Tested by testing_agent iteration_3: 14/14 pages pass, 100% frontend.

## Pending / Backlog
- P1: Resend email integration for Contact & Consultation forms — **user chose to SKIP for now**; needs Resend API key + destination inbox email when resumed. Playbook was fetched in earlier session.
- P2: Replace placeholder contact info in `/app/frontend/src/data/evara.js` — ON HOLD by user, wait for real details.
- **June 2026 — Mona Sans × b-egg.farm redesign layer** (user: combine github.com/mona-sans + b-egg.farm, "give me what is best"). Kept dark emerald theme. Added: global Mona Sans Variable font (@fontsource-variable/mona-sans standard.css, .font-serif = wght 800 wdth 112), Preloader.jsx (0→100% counter with weight-morphing EVARA wordmark, once per session via sessionStorage 'evara_loaded'), Marquee.jsx (solid emerald rotated band + ghost outline reverse band on Home), massive hero headline with type-cycle weight pulse, floating hero stat cards, TypeSpecimen section (scroll-driven variable weight 'Excellence'). Tested iteration_4: 100% pass, 11/11 routes font regression clean, mobile OK.
- **June 2026 — Light professional redesign + GitHub-style mega menu** (user: GitHub mega-menu pattern for every page, remove Case Studies completely, add Operational Assessment as Practice 7, professional light look, no dark bg). Implemented: light theme (white bg, deep green #17694A primary, Mona Sans kept) via index.css rewrite; Navbar.jsx rebuilt with click-to-open mega-menu panels (About/Services/Framework/Industries with columned links + footer strips, outside-click/Escape close, mobile accordion); deleted CaseStudies*.jsx (5 pages), Preloader.jsx, Marquee.jsx, PageTransition.jsx + routes/links; SERVICES now 7 items (key 'assessment'); Services & Industries support deep-links ?practice= / ?sector=; added NotFound.jsx catch-all 404 with site chrome. Tested iteration_5: 100% pass (frontend flows + 21/21 backend pytest); optional items (dedupe OA label, 404 page) also fixed and self-verified.
- **June 2026 — Focused deep-link views** (user: clicking a particular service/framework phase in mega menu should open ONLY that item, not all). Services: ?practice=key now renders focused mode (hero = practice title, single detail card full-width, '← View all practices' back link; tab list/OA teaser/engagement hidden). Framework: mega links now /framework?phase=N; focused mode shows only that phase (hero = phase title, single detail card, '← View all phases'; timeline picker/prev-next/outcomes hidden). Self-tested via Playwright screenshots: focused + back-to-all + mega-menu deep click all pass.
- **Feb 2026 — Sample Dashboards per service** (user: "can we add some dashboards or something in all the services"). Implemented illustrative data-driven dashboard previews for all 7 services using Recharts (already in package.json). New file `/app/frontend/src/data/dashboards.js` holds sample KPI + chart data per service (mix of bar/line/area charts, before/after comparisons, benchmarks, trends). New component `/app/frontend/src/components/ServiceDashboard.jsx` exposes `ServiceDashboardPreview` (inline mini card: 3 KPIs + primary chart) and `ServiceDashboardModal` (shadcn Dialog with all 4 KPIs + primary + secondary chart + "Illustrative sample" note). Integrated inline into every service panel on `/services` (below Capabilities). Added new `SampleDashboards` section on Home between Services and WhoWeServe: pill tab switcher across 4 showcase practices (analytics/quality/experience/dashboards), single card render, "Explore this practice" deep-link CTA using ?practice=. All previews carry an "Illustrative" pill badge. Self-tested via screenshots: services panel preview, modal open, home section tab switching all render correctly.
- **Feb 2026 — Rich service page content** (user supplied full detailed content per practice). Expanded `SERVICES[]` in `/app/frontend/src/data/evara.js` with `overview`, `whoItsFor`, `deliverables[]`, `process[]` (6 steps: Analyze/Design/Align/Implement/Measure/Sustain), `outcomes[]`, and `flagship: true` on the Operational Assessment entry. Rebuilt the service detail panel in `Services.jsx` to render: header with icon + tagline (blurb, italic) + optional Flagship pill → Overview → mint "Who it's for" callout → Deliverables (2-col checkmark grid) → 6-step process cards (numbered 01–06) → Outcomes bullet list → existing Sample Dashboard preview + modal → CTAs. Removed the old `items[]` capability list (superseded by richer sections). Added lucide `Check` icon to `/app/frontend/src/components/Icon.jsx`. Self-tested via screenshots across multiple services (transformation, analytics, assessment/flagship) — all sections + focused-mode + dashboard preview render correctly.
- **Feb 2026 — Framework + Services animated redesign** (user: modern, animated, interactive; deep green primary, no gradients/neon, motion earns its place, respect prefers-reduced-motion). New reusable pieces: `/app/frontend/src/components/PhaseStepper.jsx` (single component used across Framework hub, Framework phase footer nav, Services mini-stepper — variants: full/mini/compact, animates rail draw-in + staggered nodes on scroll, hover to expand tagline) and `/app/frontend/src/components/CountUp.jsx` (rAF-based count-up on scroll into view, fires once, honors prefers-reduced-motion). Added global `@media (prefers-reduced-motion: reduce)` fallback in index.css. **Framework.jsx** rewritten: hub view = animated hero + connected 6-node timeline (desktop) / vertical list (mobile) + phase card grid + outcomes; focused view = animated hero + What happens / Key activities two-column + "Services drawing on this phase" chips (linking to `/services?practice=`) + bottom nav card with mini stepper + Prev/Next phase buttons. **Services.jsx** rewritten to 4-section animated structure: (1) Overview + "Who it's for" mint callout, (2) Deliverables 2-col animated card grid, (3) Outcomes with 3 count-up stat cards + full outcomes list + sample dashboard preview, (4) Framework link-out mini-stepper (highlights the specific frameworkPhases this practice touches, hover shows service-specific process body for that phase, click navigates to `/framework?phase=X`). Services hub restructured: flagship Operational Assessment card with 2px accent border + "Flagship Diagnostic" pill sits above a 2-col grid of the other six practices; staggered fade+rise on scroll, hover translateY(-4px). Extended `SERVICES` in evara.js with `frameworkPhases[]` (which phases each practice touches) and `stats[]` (three count-up KPIs per practice); remapped each service's `process[]` step labels to the 6 framework phase names (Analyze/Diagnose/Design/Implement/Train/Sustain) with fresh service-specific bodies. Self-tested via 15+ screenshots across hub + focused views on both pages, including phase card click-through, framework mini-stepper on services, count-up stat cards.
- **Feb 2026 — Dashboard removed from service pages + copy humanised** (user: "remove the dashboard representation in each services and also make it humanised and remove em dashes too"). Removed the `ServiceDashboard` preview+modal from the individual service detail page in `Services.jsx` (Home page `SampleDashboards` showcase kept intact since it's a hub-level section, not per-service). Swept every em dash (—) out of user-visible marketing prose across `evara.js` (7 service overviews, whoItsFor fields), Services.jsx tooltip label and Framework.jsx description sentence. Rewrote each service `overview` in warmer, more conversational language (shorter sentences, direct voice, first-person plural "we", removed consultant-y hedging). Humanised the 6 `HETS_PHASES` summaries similarly. En dashes (–) used correctly for number ranges (e.g. "20–40%") were preserved as correct typography. Self-tested via screenshots on `/services?practice=transformation` and `/framework` — humanised copy renders correctly, dashboard section is gone, framework mini-stepper still highlights the practice's phases as before.
- **Feb 2026 — Industries section animated redesign** (user supplied full 6-sector content). Expanded `INDUSTRIES` in evara.js with per-sector `key`, `overview`, `understand[]` (What We Understand About You), `services[]` (list of practice keys for cross-links), `outcomes[]`, and `stats[]` (3 count-up KPIs each). Content is humanised, no em dashes. Added lucide `Hospital`, `HeartPulse`, `Pill` icons to Icon.jsx. Rewrote **Industries.jsx** with two views: (1) Hub — animated hero + 3-col responsive tile grid (6 sectors, staggered fade+rise, hover shows italicised first "understand" line as a preview, click navigates via key-based URL); (2) Sector view — animated hero (back link, sector chip, name, overview), "What we understand about you" staggered checklist with check-icon rows, "Relevant EVARA services" card grid cross-linking to `/services?practice=`, "Outcomes" section with 3 CountUp stat cards + full outcomes bullet list, and a sector switcher card at bottom (current sector shown as filled green pill, other 5 as clickable outline pills + Schedule CTA). Updated Navbar mega-menu Industries column to use `?sector=<key>` instead of numeric index; kept numeric back-compat in page routing. Reused existing `CountUp.jsx` from the Services redesign for stat count-ups. Respects prefers-reduced-motion via framer-motion + global CSS. Self-tested via screenshots on `/industries` + `/industries?sector=hospitals`.
- **Feb 2026 — Homepage animated card redesign** (user: distinct animated modules, reuse shared components, no copy changes). Rewrote `/app/frontend/src/pages/Home.jsx` with framer-motion driven section reveals throughout, all original copy preserved verbatim. Section-by-section: **About** heading animates line-by-line with color shift on the italic accent; description block fades in ~350ms after. **Framework teaser** replaced 6 flat text blocks with the shared `PhaseStepper` (full variant, hover-to-expand tagline, click navigates to `/framework?phase=NN`). **Services** converted to responsive 4-col (desktop) / 2-col / 1-col card grid with staggered fade+rise and hover lift; practice 07 (Operational Assessment) styled with 2px accent border + "Flagship" pill so it visually anchors the row of 8. **Sample dashboards** got an animated sliding underline indicator (framer-motion `layoutId`) between tabs and an `AnimatePresence mode="wait"` cross-fade on tab switch; existing `ServiceDashboardPreview` reused so numbers already count up via `CountUp`. **Who We Serve** converted to the same interactive sector tiles used in the Industries hub (hover reveals the first italicised "understand" line, click deep-links to `/industries?sector=<key>`, staggered reveals). **Business Impact** parses each `IMPACT.stat` string ("+38%", "3×", "20–40%", "↑ NABH", etc.) and wires numeric ones through the shared `CountUp` component while non-numeric ones render as-is with the same fade+rise motion for visual consistency; the "EVARA Promise" quote fades in ~600ms after the last stat as a separate typographic moment. **Final CTA** fades+rises as one calm unit with a subtle scale(1.02) hover on the primary button. All animations honor `prefers-reduced-motion` via `useReducedMotion`. Hero, About, Impact and CTA kept image-free for now (existing sage gradient + card design already gives strong visual identity; skipping speculative stock imagery). Self-tested via 8-position full-scroll screenshot pass — all sections render correctly, no regressions elsewhere.
