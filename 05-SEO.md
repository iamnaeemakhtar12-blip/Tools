# Pressto — SEO Strategy & Implementation Guide

This continues the doc set from `01-PRD.md` / `02-TRD.md` / `03-PHASES.md` / `04-DESIGN.md`. It's split deliberately into **things you hand to Antigravity as build tasks** and **things no coding agent can do for you** — don't skip the second half.

## 1. SEO Philosophy for This Site

Pressto is a "tool site" — people arrive with a specific, urgent task ("compress this jpg now") rather than browsing. That means:

- **Intent match beats keyword density.** One page, one job, one primary keyword. Never try to rank one page for "jpg to pdf," "compress image," and "png converter" at once.
- **The tool itself is the content**, but it can't be the *only* content. A bare tool with no surrounding text reads as thin content to Google and gives users no reason to trust it. Every tool page needs real explanatory text, not filler.
- **Speed is a ranking factor here twice over** — once directly (Core Web Vitals), and once indirectly (a fast, working tool earns the engagement signals that reinforce rankings).
- **E-E-A-T for a utility site** means: does it work correctly, is it clearly safe/private, is it fast, and does the surrounding content show real understanding of the task (not spun/AI-generic text).

## 2. Keyword Map

Build one page per row. Don't combine rows onto one page.

| Page | Primary keyword | Secondary / long-tail | Intent |
|---|---|---|---|
| `/tools/jpg-to-pdf` | jpg to pdf converter | convert jpg to pdf online, combine jpg into pdf, jpeg to pdf free | Transactional |
| `/tools/compress-image` | compress jpg online | reduce image file size, compress photo without losing quality, image compressor free | Transactional |
| `/tools/jpg-to-png` | jpg to png converter | convert jpg to png free, jpeg to png online | Transactional |
| `/tools/png-to-jpg` | png to jpg converter | convert png to jpg online, png to jpeg free | Transactional |
| `/` (homepage) | online file converter tools | free image tools, convert and compress files online | Navigational/branded |
| `/blog/...` (see §7) | informational long-tail | "how to reduce pdf size", "jpg vs png explained" | Informational — builds topical authority, feeds internal links to the tool pages |

Validate this list yourself before building — pull actual search volume from Google Keyword Planner, Ahrefs, or Ubersuggest. Volume and competitiveness change; don't build a whole content plan on assumed numbers. This is the one step in this doc that genuinely needs you, not the agent.

## 3. On-Page Structure Per Tool Page

Give Antigravity this exact template to apply per tool:

```
<title>: {Primary keyword}, Free & Private | Pressto        (≤60 chars)
<meta description>: {What it does} + {key differentiator: no upload, instant, free} (≤155 chars)
H1: matches the primary keyword closely, phrased naturally (not keyword-stuffed)
```

**Page content blocks, in order:**
1. The tool itself (drop zone) — above the fold, per `04-DESIGN.md`.
2. 2–3 sentences: what the tool does and who it's for.
3. "How to use it" — a short numbered list (this doubles as content depth and matches the genuine 3-step sequence from the design doc).
4. 3–5 question FAQ block, answering real questions people search for (e.g. "Is it safe to convert files here?", "Is there a file size limit?", "Does this work on mobile?"). Mark this up with FAQPage schema (§5).
5. A short "related tools" block linking to the other converters (internal linking, §6).

Example for the compressor page:

```
Title: Compress JPG Online Free & Private | Pressto
Meta: Compress JPG, PNG, and WebP images in your browser — no upload,
      no account, no quality guesswork. Free and instant.
H1: Compress a JPG online, without uploading it anywhere
```

## 4. Technical SEO — build tasks for Antigravity

- [ ] Unique `<title>` and meta description per route, generated via Next.js `generateMetadata()` — never a shared default across tool pages.
- [ ] One `<h1>` per page, matching the keyword map. Heading hierarchy (`h1 > h2 > h3`) must be semantic, not styled-to-look-right with skipped levels.
- [ ] `sitemap.xml` auto-generated from the route list (Next.js `app/sitemap.ts`), resubmitted on every deploy.
- [ ] `robots.txt` allowing all crawl of tool/marketing pages, disallowing nothing that shouldn't be indexed (no admin/debug routes to worry about in this architecture, but keep it explicit).
- [ ] Canonical tags on every page (`<link rel="canonical">`) pointing to itself — prevents duplicate-content issues if the app is ever reachable via multiple URLs (www vs non-www, trailing slash, etc.).
- [ ] Open Graph + Twitter Card meta tags per tool, with a unique preview image per tool (not one shared og-image for the whole site).
- [ ] Core Web Vitals budget: LCP < 2.5s, INP < 200ms, CLS < 0.1 — this is a direct consequence of the client-side, no-upload architecture in `02-TRD.md`, but verify it with Lighthouse/PageSpeed Insights after each phase, not just once at the end.
- [ ] Image assets (icons, previews) served in modern formats (WebP/AVIF) with explicit width/height to avoid layout shift — slightly ironic to get wrong on an image-tools site.
- [ ] HTTPS enforced (default on Vercel, but verify no mixed-content warnings).
- [ ] 404 page that still has navigation back to the tool grid, not a dead end.

## 5. Structured Data (JSON-LD)

Add per tool page. Two schema types cover this site well:

**SoftwareApplication** (tells Google this is a free, usable tool, not just an article about one):
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Compress JPG Online",
  "applicationCategory": "MultimediaApplication",
  "operatingSystem": "Any (runs in browser)",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
}
```

**FAQPage** (matches the FAQ block from §3, and is what earns the FAQ rich result in search):
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is it safe to compress images here?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes — your image is processed entirely in your browser and is never uploaded to a server."
      }
    }
  ]
}
```

Have Antigravity generate these dynamically per page from the same content source as the visible FAQ text — never let the schema and the visible copy drift out of sync, since that's flagged as a spam signal.

## 6. Site Architecture & Internal Linking

- Flat structure: every tool is one level deep (`/tools/x`), never buried under multiple folders — shorter crawl paths rank better and get discovered faster.
- Every tool page links to 2–3 related tools ("Need to go the other way? Try PNG → JPG") — this spreads authority across the site and keeps users (and crawlers) moving instead of bouncing.
- Homepage links to every tool page directly (the tool grid in `04-DESIGN.md` already does this) — don't let any tool page be more than one click from the homepage.
- Blog posts (§7) link back to the relevant tool page with descriptive anchor text ("compress it with this free tool" linking to `/tools/compress-image`, not "click here").

## 7. Content Strategy for Topical Authority

Transactional tool pages alone rank slowly for a new domain — informational content builds the topical authority and backlink magnet that supports them. Suggested first batch (validate volume before writing):

- "JPG vs PNG: which should you use and when"
- "How to reduce a PDF file size without losing quality"
- "What's the best image format for a website in 2026"
- "How to convert HEIC photos from an iPhone to JPG"
- "Why is my photo file so big? Understanding image compression"

Each post: genuinely useful, written by/reviewed by a real person (not spun AI text — this is exactly what recent helpful-content updates target), and links to the relevant tool at the natural point in the article, not just at the top and bottom.

## 8. Off-Page & Things Antigravity Cannot Do For You

Be clear-eyed about this list — no agentic IDE builds these:

- **Backlinks**: submit to relevant directories (AlternativeTo, Product Hunt, free-tools listicles), and reach out to blogs/newsletters in the productivity/design space. Quality over quantity — a handful of relevant links beats a hundred spammy directory links.
- **Google Search Console**: set this up yourself, verify domain ownership, submit the sitemap, and monitor the Coverage and Performance reports weekly once live.
- **Google Business/social presence**: not critical for a pure web tool, but a real Twitter/X or LinkedIn presence helps establish the brand as a genuine entity (an E-E-A-T signal), not just a domain.
- **Launch push**: a Product Hunt or Hacker News launch, if timed well, is one of the fastest ways a new tool site gets its first real backlinks and traffic spike — worth planning deliberately rather than an afterthought.
- **Ongoing content writing**: the blog posts in §7 need a real author voice. Antigravity can draft a scaffold; you (or a writer) should rewrite it into something that doesn't read as generic.

## 9. Measurement

- **Google Search Console** — impressions, clicks, average position per query, indexing status. Check weekly for the first 2 months.
- **Core Web Vitals report** (inside Search Console + PageSpeed Insights) — regressions here silently hurt rankings; check after every deploy that touches a tool page.
- **Analytics** (per `02-TRD.md` §5) — track organic sessions per landing page and, most importantly, **organic → tool-completed conversion rate**. Traffic that doesn't convert to a completed tool use isn't the goal.
- Rankings take time — expect a new domain to need 2–4 months before core-update-driven core keywords show meaningful movement. Don't judge the strategy on week-two numbers.

## 10. How to Prompt Antigravity for This

Feed it one section at a time, same as the phases doc:

> "Using `05-SEO.md` §3 and §4, implement per-page metadata, the FAQ content block, and FAQPage/SoftwareApplication JSON-LD for the four tool pages. Use the keyword map in §2 for titles and H1s. Don't touch anything outside the `/tools` routes."

Then separately:

> "Using `05-SEO.md` §4, generate `sitemap.ts` and `robots.txt`, add canonical tags and Open Graph metadata to every route, and run a Lighthouse audit — report back anything below 90 on Performance or SEO."

Keep the off-page tasks (§8) out of your prompts entirely — those are yours to execute by hand.
