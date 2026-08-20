# Pressto — Technical Requirements Document (TRD)

This document is written to be handed directly to an agentic IDE (e.g. Google Antigravity) as build context. It defines the architecture, stack, and per-tool implementation approach so an agent can plan tasks without guessing at decisions.

## 1. Architecture Overview

**Decision: client-side-first.** All file processing (PDF assembly, image compression, format conversion) happens in the user's browser using the Canvas API, File API, and small WASM/JS libraries. No file bytes are sent to a server.

Why:
- **Privacy** is a real differentiator and a marketing point ("your files never leave your device").
- **Cost**: zero processing infrastructure to scale as traffic grows — this is the difference between a $5/month static host and an expensive compute bill.
- **Speed**: no upload/download round trip for typical file sizes.

Trade-off accepted: very large files (hundreds of MB) or exotic formats may be slow or unsupported in v1. A server-side fallback is a Phase 4+ consideration only, not part of MVP.

```
Browser
 ├─ UI (React components)
 ├─ File ingestion (drag/drop, file input)
 ├─ Web Worker(s) — actual processing off the main thread
 │    ├─ Image compression (canvas + encoder)
 │    ├─ PDF assembly (pdf-lib)
 │    └─ Format conversion (canvas re-encode)
 └─ Result — Blob → object URL → download
```

## 2. Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | SSR/SSG needed for SEO landing pages per tool |
| Styling | **Tailwind CSS** + a small set of custom CSS tokens | Utility speed, but design tokens come from `04-DESIGN.md`, not Tailwind defaults |
| UI components | Headless/unstyled primitives (e.g. Radix UI) styled to spec | Avoid generic component-library look |
| PDF creation | **pdf-lib** | Pure JS, no server needed, handles image embedding + page sizing |
| Image compression | **browser-image-compression** or hand-rolled Canvas + `OffscreenCanvas` encoder | Runs in a Web Worker |
| Batch downloads | **JSZip** | Bundle multiple outputs into one .zip |
| State | React state / lightweight store (Zustand) — no global state library needed beyond per-tool session state | Nothing persists beyond the session |
| Hosting | **Vercel** (or any static/edge host) | Static-first, edge-cacheable pages |
| Analytics | Privacy-respecting analytics (e.g. Plausible or Vercel Analytics) | Consistent with the "we don't harvest your data" positioning |

## 3. Processing Pipelines

### 3.1 JPG → PDF
1. User selects/reorders images.
2. For each image: load into an `HTMLImageElement` / `ImageBitmap`, get natural dimensions.
3. Use `pdf-lib`: create a PDF document, embed each image (`embedJpg`/`embedPng`), add a page sized per user's page-size choice, draw the image centered/fit within margins.
4. Save PDF as `Uint8Array` → `Blob` → trigger download.
5. Run inside a Web Worker for files/batches large enough to risk jank (e.g. >3 images or >5MB total).

### 3.2 Image Compressor
1. Load image into an `OffscreenCanvas` inside a Web Worker.
2. Re-encode via `canvas.convertToBlob({ type, quality })`, binary-searching the `quality` parameter if the user specified a **target size** rather than a quality %.
3. Compare original vs. output byte size; report both to the UI for the before/after display.
4. For PNG, quality sliders don't map 1:1 (PNG is lossless); offer palette reduction / re-compression via a library, and be explicit in the UI that PNG compression gains are smaller than JPG.

### 3.3 JPG ↔ PNG
1. Draw source image to canvas.
2. If converting PNG → JPG and the image has transparency, composite onto a solid background color (user-selectable, default white) before encoding, since JPG has no alpha channel.
3. Re-encode via `convertToBlob({ type: 'image/jpeg' | 'image/png', quality })`.

### 3.4 Shared plumbing (build this once, reuse across tools)
- A generic `useFileQueue` hook: handles drag/drop, file validation (type + size), and a processing queue with per-file status (`queued | processing | done | error`).
- A generic `ToolShell` layout component: drop zone, file list, options panel, result panel — every tool page composes this shell with tool-specific options and a tool-specific worker function.
- A `downloadResult(blob, filename)` utility, and a `downloadAllAsZip(results[])` utility for batch.

## 4. Application Structure

```
/app
  /(marketing)
    page.tsx                 → homepage, all tools grid
  /tools
    /jpg-to-pdf/page.tsx
    /compress-image/page.tsx
    /jpg-to-png/page.tsx
    /png-to-jpg/page.tsx
  /layout.tsx
/components
  /ui                         → design-system primitives (Button, Slider, Dropzone, ProgressBar…)
  /tools
    ToolShell.tsx
    ResultCard.tsx
    SavingsCounter.tsx        → the signature "before/after" live counter (see DESIGN.md)
/lib
  /workers
    pdf.worker.ts
    compress.worker.ts
    convert.worker.ts
  /hooks
    useFileQueue.ts
  /utils
    download.ts
    formatBytes.ts
/public
```

## 5. Key Non-Functional Requirements

- **Performance**: first contentful paint under 1.5s on a 4G connection; all processing logic must run off the main thread (Web Workers) so the UI never freezes, even on a 10-image batch.
- **Accessibility**: WCAG 2.1 AA. Drop zones must be keyboard-operable (a visible, focusable "Browse files" control, not drag-only). All progress/result states announced via `aria-live` regions.
- **Responsiveness**: mobile-first layout; drop zone and controls usable one-handed down to ~360px width.
- **Browser support**: last two versions of Chrome, Safari, Firefox, Edge. Feature-detect `OffscreenCanvas`/Worker support and fall back to main-thread processing with a warning if unavailable.

## 6. SEO Requirements

This is a primary growth channel, not an afterthought:
- Each tool lives at its own static, crawlable route (`/tools/jpg-to-pdf`, etc.) with a unique `<title>`, meta description, H1, and ~150–300 words of genuinely useful on-page content (what it does, how to use it, FAQ).
- Use Next.js `generateMetadata` per route; add `FAQPage`/`SoftwareApplication` structured data (JSON-LD) where relevant.
- Fast Core Web Vitals matter directly for ranking — this reinforces the performance requirements above.

## 7. Privacy & Security

- No file ever leaves the browser during processing — this must be true in implementation, not just in copy.
- No third-party scripts that read file contents.
- Object URLs (`URL.createObjectURL`) must be revoked after download to avoid memory leaks.
- Analytics must not log filenames or file contents — page views and tool-usage events only.

## 8. Testing Strategy

- Unit tests for pure logic (byte-size formatting, PDF page-size math, quality binary search).
- Integration tests per tool using sample fixture images (small/large, with/without transparency, corrupted file case).
- Manual cross-browser pass before each release (Web Worker + OffscreenCanvas support varies).
- Visual regression check on the three-five key screens (homepage, tool empty state, tool result state) to protect the design quality bar.

## 9. Deployment

- Vercel (or equivalent static/edge host), preview deployments per PR.
- No backend/database required for MVP — this keeps infra cost near zero.

## 10. Future / Explicitly Deferred

- Server-side processing fallback for very large files (>25MB) or unsupported formats.
- User accounts + history (would require a database + auth — real infra decision, not taken lightly).
- Additional tools reusing the shared plumbing in §3.4 (WebP, HEIC, PDF compression, resize).
