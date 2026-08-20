# Pressto — UI/UX Design System

A companion file to this doc, `mockup.html`, is a static reference build of the homepage — open it in a browser to see these tokens applied. Use it as the visual ground truth when building; if code and doc ever disagree, match the mockup.

## Design Direction

Pressto is a **precision instrument**, not a marketing site. The personality reference is closer to a lab scale or an oscilloscope than to a typical "convert your file" site: quiet, confident, exact. The one place we allow ourselves a flourish is the moment a file gets smaller or transforms — that's the product working, and it should feel satisfying to watch.

Concretely, this means:
- No stock-photo hero, no "trusted by 10,000 companies" logo strip. The hero **is** the tool — a working drop zone above the fold.
- Numbers matter here (file sizes, percentages saved) — treat them as first-class typographic citizens, set in monospace, not squeezed into body text.
- Restraint everywhere except one signature moment: the before/after "savings" readout.

## Color Tokens

| Token | Hex | Usage |
|---|---|---|
| `--color-canvas` | `#F6F7F9` | Page background — cool, soft white, not warm cream |
| `--color-surface` | `#FFFFFF` | Cards, panels, the drop zone |
| `--color-border` | `#E3E6EC` | Hairline borders, dividers |
| `--color-ink` | `#12141A` | Primary text |
| `--color-ink-muted` | `#5B6472` | Secondary text, captions |
| `--color-primary` | `#2E5CFF` | Primary actions, links, active states — "Signal Blue" |
| `--color-primary-ink` | `#0F2FB0` | Hover/pressed state of primary |
| `--color-accent` | `#FF4D3D` | Sparingly: "before" state, savings badges — "Compress Coral" |
| `--color-success` | `#17B583` | "After" / success / completed states — "Fresh Mint" |
| `--color-canvas-dark` | `#0E1116` | Optional dark-mode background (Phase 2) |

Do not introduce additional accent colors without updating this table. Two accents (blue + coral) plus one success green is the full palette — that constraint is deliberate.

## Typography

| Role | Typeface | Notes |
|---|---|---|
| Display / headings | **Space Grotesk** | Geometric, slightly technical character. Used for H1–H3 only. |
| Body / UI | **Inter** | All body copy, labels, buttons — optimized for legibility at small sizes. |
| Data / numeric | **IBM Plex Mono** | File sizes, percentages, the savings counter. This is what makes numbers feel like a precision readout instead of decoration. |

Type scale (rem, 16px base):
`--text-xs: 0.75` · `--text-sm: 0.875` · `--text-base: 1` · `--text-lg: 1.25` · `--text-xl: 1.75` · `--text-2xl: 2.5` · `--text-3xl: 3.5`

Headings use Space Grotesk at `500`–`600` weight (never bolder — restraint). Body text uses Inter `400`/`500`. Numeric readouts use IBM Plex Mono `500`, always with tabular figures.

## Spacing, Radius, Shadow

- Spacing scale: 4px base unit — 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Radius: `--radius-sm: 8px` (buttons, inputs), `--radius-md: 16px` (cards), `--radius-lg: 24px` (the drop zone — deliberately the largest radius on the page, so it reads as the primary object).
- Shadow: one soft, low-opacity shadow token for elevated surfaces — `0 8px 24px rgba(18, 20, 26, 0.06)`. Avoid heavy drop shadows; they read as dated.

## Signature Element: the Live Savings Counter

The one bold, memorable moment on the page. When a compression or conversion finishes:

1. A large monospace number **ticks down** from the original file size to the final size over ~600ms (respecting `prefers-reduced-motion` — if set, jump straight to the final value).
2. Beneath it, a thin horizontal bar fills from left (original) to a shorter length (final), like an oscilloscope trace or a VU meter settling.
3. A small coral-to-mint badge shows the percentage saved (e.g. "↓ 68%"), transitioning color from coral to mint as the animation completes.

This component (`SavingsCounter.tsx` per the TRD's file structure) is reused across the Compressor and, in a simpler static form, the format converters (there it just shows the final size, no "savings" framing since format conversion doesn't always shrink a file).

## Layout Concept

### Homepage / Hero
```
┌──────────────────────────────────────────┐
│  Pressto                          [About] │  ← thin header, logo + minimal nav
├──────────────────────────────────────────┤
│   "Drop a file. Get it done. No upload."  │  ← H1, Space Grotesk
│   Convert and compress files entirely      │  ← subhead, Inter, muted
│   in your browser — nothing leaves it.     │
│                                            │
│   ┌────────────────────────────────────┐  │
│   │                                    │  │  ← the drop zone IS the hero,
│   │        ⬆  Drop a file here         │  │     large radius, dashed border,
│   │        or click to browse          │  │     centered, unmistakably primary
│   │                                    │  │
│   └────────────────────────────────────┘  │
│                                            │
│   01 Drop it   02 It processes   03 Done  │  ← genuine 3-step sequence,
│                                            │     numbering is earned here
├──────────────────────────────────────────┤
│  [JPG→PDF] [Compressor] [JPG↔PNG]  cards  │  ← tool grid, quiet cards
└──────────────────────────────────────────┘
```

### Tool page (after a file is dropped)
```
┌──────────────────────────────────────────┐
│  ← Back            Compress Image         │
├──────────────────────────────────────────┤
│  [thumbnail]   original.jpg               │
│                4.8 MB → 1.5 MB   ↓ 69%    │  ← IBM Plex Mono readout
│                ▬▬▬▬▬▬▬▬▬▬▬▬░░░░░░         │  ← savings bar
│                                            │
│  Quality: ●━━━━━━━━━━━ 80%                │  ← slider, primary blue track
│                                            │
│  [ Download ]      [ Compress another ]   │
└──────────────────────────────────────────┘
```

## Component States

Every interactive tool component needs explicit design for:
- **Empty** — drop zone at rest, clear instruction, both drag and click affordance visible.
- **Drag-over** — drop zone border/background shifts to primary blue, subtle scale-up (2–4%).
- **Processing** — indeterminate or determinate progress, never a frozen UI; use the mono font for any live percentage.
- **Result** — the savings counter / result card, with a clearly primary Download action.
- **Error** — plain language, in the interface's voice ("This file couldn't be read — try a JPG, PNG, or WebP under 25MB"), never a raw error code.
- **Batch (multiple files)** — a compact list with per-file status icons, not N separate full result cards.

## Motion Guidelines

- One orchestrated moment (the savings counter) carries the motion budget. Everything else is subtle: 150–200ms ease-out on hover/focus, no bouncing, no parallax.
- Page-load: a single, quick fade/slide-up (~300ms) on the hero content. Don't stagger more than 2–3 elements or it starts to feel like a template.
- Always respect `prefers-reduced-motion: reduce` — disable the ticking counter and any decorative animation, keep instant state changes.

## Accessibility & Responsive

- All drop zones have a real, keyboard-focusable "Browse files" button/input — drag-and-drop is an enhancement, not the only path.
- Color is never the only signal (pair the coral/mint state change with an icon and text, not color alone).
- Minimum tap target 44×44px on mobile.
- Contrast: body text on canvas must meet 4.5:1 minimum; verify `--color-ink-muted` on `--color-canvas` specifically, as muted grays are the most common place this silently fails.
- Layout collapses to a single column under 640px; the drop zone remains the first thing in the viewport.
