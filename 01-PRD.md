# Pressto — Product Requirements Document (PRD)

> Working title: **Pressto**. A fast, private, browser-based toolkit for everyday file conversion and compression — starting with JPG → PDF, Image Compressor, and JPG ↔ PNG. Rename freely; the docs use "Pressto" as a placeholder.

## 1. Vision

Most "convert my file" sites feel the same: cluttered with ads, slow uploads to a server, and a design that hasn't changed since 2014. Pressto is a small set of single-purpose tools that feel instant, trustworthy, and premium — closer to Linear or Raycast than to a typical converter site. The core promise: **drop a file, get a result in seconds, nothing leaves your device unless you choose to save it.**

## 2. Problem Statement

- People need to convert/compress files constantly (email attachment limits, web uploads, printing, archiving) but existing tools are slow, ad-heavy, and feel unsafe (uploading personal photos/documents to an unknown server).
- Most competitors process files server-side, which is slower, costs the operator money at scale, and raises privacy concerns for the user.
- There's room for a fast, minimal, client-side-first tool that wins on trust, speed, and design.

## 3. Target Users

| Persona | Need | Example task |
|---|---|---|
| Student / job seeker | Quick one-off conversions | Turn 5 scanned JPGs into one PDF for an application |
| Small business owner | Shrink files for web/email | Compress product photos before uploading to a store |
| Designer / marketer | Format conversion | Convert PNG exports to JPG for smaller file size |
| Everyday user | "I just need this done" | Reduce a photo below a 2MB upload limit |

All personas share one trait: they arrive with intent to complete **one task in under a minute**, not to browse a product.

## 4. Goals (v1)

1. Ship three rock-solid tools: **JPG → PDF**, **Image Compressor**, **JPG ↔ PNG**.
2. All processing happens **client-side in the browser** — no file upload to a server, no account required.
3. The experience feels premium: fast, quiet, confident visual design (see `04-DESIGN.md`).
4. Each tool is fully usable on mobile.
5. Each tool has its own indexable landing page (SEO is the primary acquisition channel — see TRD §8).

### Non-Goals (v1)

- No user accounts, file history, or cloud storage.
- No OCR, PDF editing, or PDF → Word conversion (candidates for a later phase).
- No native mobile app.
- No paid tier at launch (monetization strategy is discussed in §10, deferred to Phase 3+).

## 5. Core Tools — Scope

### 5.1 JPG → PDF
- Accept one or many JPG/JPEG (and ideally PNG) files.
- Reorder pages via drag-and-drop before export.
- Choose page size (A4 / Letter / Fit to image) and orientation.
- Output a single downloadable PDF.

### 5.2 Image Compressor
- Accept JPG, PNG, and WebP.
- Compress via quality slider **or** a "target file size" input (e.g. "under 500 KB").
- Show a live before/after comparison: original size vs. compressed size, % saved.
- Support batch compression with a single "Download all as .zip" action.

### 5.3 JPG ↔ PNG (and by extension, a generic image-format converter)
- Convert JPG → PNG and PNG → JPG in one interface (auto-detect input, let the user pick output format).
- Preserve transparency where applicable (PNG → JPG requires flattening onto a background color — expose that as an option).
- Batch conversion supported.

### 5.4 Stretch tools (post-MVP, same pattern)
WebP converter, HEIC → JPG, image resizer, PDF → JPG, PDF compressor, GIF → MP4. These should slot into the same architecture with minimal new plumbing (see TRD §3).

## 6. Core User Flow

1. Land on homepage or a specific tool's landing page (from search).
2. Drag a file onto the drop zone, or click to browse.
3. File processes locally; a progress indicator shows immediately (even fast operations should show *some* motion so it doesn't feel broken).
4. Result is shown with a clear before/after and a **Download** button.
5. Option to process another file or clear and start over.

No sign-up, no email gate, no forced page reload between steps.

## 7. Functional Requirements Summary

| Tool | Input formats | Output | Batch? | Key options |
|---|---|---|---|---|
| JPG → PDF | jpg, jpeg, png | pdf | Yes | page size, orientation, reorder |
| Compressor | jpg, png, webp | same format | Yes | quality slider, target size |
| JPG ↔ PNG | jpg, jpeg, png | jpg or png | Yes | background color (for transparency flattening) |

Common requirements across all tools:
- Max file size per file: 25 MB (soft limit, configurable; browser memory is the real constraint).
- Clear error states for unsupported files, corrupted files, or browser limitations.
- Drag-and-drop **and** click-to-browse on every drop zone.
- Nothing is uploaded to a server; this should be stated explicitly in the UI, not just implied.

## 8. Non-Functional Requirements (summary — detail in TRD)

- Processing should feel instant for files under ~5 MB (under 1–2 seconds).
- Fully responsive, usable one-handed on mobile.
- WCAG 2.1 AA accessibility baseline.
- Works on the last two versions of Chrome, Safari, Firefox, Edge.

## 9. Success Metrics

- **Task completion rate**: % of visitors who land on a tool page and successfully download a result.
- **Time to first result**: from page load to first successful download.
- **Organic search traffic** per tool landing page (primary growth channel).
- **Return usage** (do people come back / bookmark it, even without an account).

## 10. Monetization & Growth (deferred, not required for MVP)

- **Growth**: SEO-first. Each tool gets its own URL, title, and content optimized for its exact search intent ("compress jpg online", "jpg to pdf converter"). No login wall, since that kills conversion for this kind of intent-driven traffic.
- **Monetization options to consider later**: a single unobtrusive ad placement, a "Pro" tier (no ads, batch limits removed, priority support for larger files via optional server-side processing), or simply leaving it free as a portfolio/traffic asset. This is explicitly **out of scope for the MVP build**.

## 11. Competitive Landscape (context, not a build requirement)

Products like iLovePDF, TinyPNG, Squoosh, and CloudConvert already serve this space well. Pressto's differentiation is **not** "more tools" — it's a tighter, faster, more private, better-designed experience for a focused set of the most common tasks. Design and speed are the product.

## 12. Risks & Assumptions

- **Assumption**: client-side processing (Canvas API / WebAssembly libraries) is sufficient for target file sizes and formats. Very large files or exotic formats (e.g. RAW, multi-hundred-MB PDFs) may need a server-side fallback later — explicitly deferred, see TRD §13.
- **Risk**: browser memory limits on low-end mobile devices when batch-processing many large images. Mitigate with chunked/sequential processing and clear progress feedback.
- **Risk**: SEO takes time to compound; don't expect meaningful organic traffic in the first weeks.

## 13. Out of Scope for v1

- Accounts, saved history, cloud sync.
- Team/collaboration features.
- Any format requiring server-side heavy lifting (video transcoding, OCR).
- Localization (ship English-only first; structure content so i18n can be added later).
