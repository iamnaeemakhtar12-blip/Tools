# Pressto — Build Phases

This is written as a task-oriented roadmap so it can be pasted directly into Google Antigravity (or any agentic IDE) as a mission brief. Work through phases in order; each has a clear exit criteria before moving on. Reference `01-PRD.md`, `02-TRD.md`, and `04-DESIGN.md` for detail behind each task.

## How to use this with Google Antigravity

- Feed it `01-PRD.md`, `02-TRD.md`, and `04-DESIGN.md` as context first, then give it one phase at a time as a task list — agentic IDEs do better with a scoped, checkable unit of work than one giant prompt.
- Ask the agent to propose a plan for the phase before executing, and review it against the exit criteria below.
- After each phase, actually open the app and check it against `mockup.html` / the design doc before moving on — don't just trust a description of "done."

---

## Phase 0 — Foundations
**Goal:** an empty but correctly-configured project, ready for feature work.

- [ ] Scaffold Next.js + TypeScript project (App Router).
- [ ] Install and configure Tailwind CSS with the design tokens from `04-DESIGN.md` (colors, fonts, spacing scale) as custom theme values — not defaults.
- [ ] Set up ESLint/Prettier, basic CI (lint + typecheck on push).
- [ ] Add base layout: header (logo/name, nav), footer, global fonts loaded.
- [ ] Build the shared `ToolShell` layout component (empty state only — no logic yet).
- [ ] Deploy a "hello world" version to Vercel to confirm the pipeline works end to end.

**Exit criteria:** an empty Pressto shell is live at a URL, styled with the correct fonts/colors, deployable on every push.

## Phase 1 — MVP: Three Core Tools
**Goal:** JPG → PDF, Image Compressor, and JPG ↔ PNG all work end-to-end, client-side, on desktop and mobile.

- [ ] Build `useFileQueue` hook (drag/drop + click-to-browse + validation).
- [ ] Build the Web Worker plumbing (`pdf.worker.ts`, `compress.worker.ts`, `convert.worker.ts`).
- [ ] Implement **JPG → PDF**: multi-file, reorder, page size/orientation options, download.
- [ ] Implement **Image Compressor**: quality slider + target-size mode, before/after display, batch + zip download.
- [ ] Implement **JPG ↔ PNG**: format auto-detect, background-color option for transparency flattening.
- [ ] Build the **Live Savings Counter** signature component (see `04-DESIGN.md`) and wire it into the Compressor result state.
- [ ] Error states: unsupported file type, corrupted file, file too large.
- [ ] Mobile pass: verify all three tools are fully usable on a small screen.

**Exit criteria:** a real user can complete all three tools' core flows on both desktop and mobile with no server dependency, matching the PRD's functional requirements table (PRD §7).

## Phase 2 — UX Polish & Depth
**Goal:** the app stops feeling like an MVP and starts feeling premium.

- [ ] Motion pass: page-load and result-reveal animations per `04-DESIGN.md` motion guidelines.
- [ ] Empty/error/loading states get real illustration or iconography, not placeholder text.
- [ ] Keyboard navigation + focus states audited across every interactive element.
- [ ] Batch UX refinement: per-file progress, ability to remove a file mid-queue, retry on error.
- [ ] Homepage: tool grid with clear entry points, short explainer copy per tool.
- [ ] Add 1–2 stretch tools using the shared plumbing (e.g. image resizer, WebP converter) to prove the architecture generalizes.

**Exit criteria:** the app matches the visual quality bar in `04-DESIGN.md` and `mockup.html` — not just functionally complete, but polished.

## Phase 3 — SEO & Growth
**Goal:** each tool is independently discoverable and ranks for its intent.

- [ ] Dedicated landing-page content per tool (title, meta description, H1, ~150–300 words, FAQ) per TRD §6.
- [ ] JSON-LD structured data on tool pages.
- [ ] Sitemap.xml + robots.txt.
- [ ] Core Web Vitals audit (Lighthouse) — fix anything below "Good."
- [ ] Add privacy-respecting analytics; define the core events to track (tool started, tool completed, download clicked).
- [ ] Open Graph / social preview images per tool.

**Exit criteria:** every tool page passes Lighthouse SEO/Performance checks and is submitted to Search Console.

## Phase 4 — Scale & Monetization (optional, later)
**Goal:** decide, deliberately, whether/how to monetize and scale — not required to consider the product "done."

- [ ] Evaluate adding a light, non-intrusive ad placement vs. staying ad-free.
- [ ] Evaluate a server-side fallback path for large files (>25MB) as an opt-in "Pro" feature.
- [ ] Revisit accounts/history only if usage data shows real demand for it.
- [ ] Expand tool catalog based on which SEO landing pages are gaining traction (double down on what's working).

**Exit criteria:** N/A — this phase is intentionally open-ended and demand-driven rather than date-driven.
