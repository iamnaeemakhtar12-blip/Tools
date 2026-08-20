# Pressto — Advanced SEO Playbook (Post-Launch)

Picks up after `05-SEO.md` is live: metadata, schema, sitemap, and keyword-mapped tool pages are shipped. This is the layer that separates "technically correct" from "actually ranks."

## 1. Title Tags & Meta Descriptions — do this properly, not just "add one"

The base doc says "unique title per page." Here's how to make them work:

- **Front-load the primary keyword, but write for a human first.** `Compress JPG Online Free & Private | Pressto` beats `Pressto - Image Tools - JPG Compressor Page` — the first reads naturally and still contains the keyword.
- **Every title and meta description must be unique, site-wide.** Duplicate titles/descriptions are one of the most common issues Search Console flags on tool sites with similar pages — audit with a free crawl (Screaming Frog, 500-URL free tier) before and after every batch of new pages.
- **Meta descriptions should sell the click, not just describe the page.** Include the differentiator (no upload, instant, free) and a soft call to action: *"Compress a JPG in your browser — no upload, no account. Free and instant."* Keep it under ~155 characters so it doesn't truncate.
- **Treat titles as testable.** Once you have Search Console data (a few weeks post-launch), find pages with high impressions but low CTR — that's a title/description problem, not a rankings problem. Rewrite and compare CTR over the following weeks.
- **Don't keyword-stuff the title.** `Compress JPG Online | JPG Compressor | Image Compressor Free` reads as spam to both users and Google's spam systems. One keyword, phrased naturally, wins.

## 2. Keyword Strategy Beyond the Basic Map

- **Cluster, don't obsess over exact-match.** Modern Google (and every LLM-based answer engine) understands synonyms and semantic intent — "shrink image size," "reduce photo file size," and "compress jpg" can all be served by one well-written page. Don't fragment into near-duplicate pages chasing exact-match variants.
- **Check the SERP before committing to a keyword.** Search each target term yourself. If the results are all "10 best tools" listicles, a standalone tool page will struggle to outrank them without strong backlinks. If actual converter tools rank, you're in the right lane.
- **Mine "People Also Ask" and "related searches"** for each target keyword — these map almost directly onto the FAQ block content from `05-SEO.md` §3, and FAQ content is exactly what AI Overviews like to extract (§7 below).
- **Run a competitor content-gap analysis** (Ahrefs, Semrush, or even free tools like Ubersuggest) against iLovePDF, TinyPNG, Squoosh, and CloudConvert — find keywords they rank for that you don't have a page for yet.
- **Only build programmatic long-tail pages** (e.g. "compress jpg to under 100kb") **if each one has genuinely distinct content and real search volume** — thin, near-identical pages built purely to catch long-tail traffic are treated as doorway pages and can hurt the whole domain. Quality bar stays the same regardless of how the page was generated.

## 3. Header Structure for Extractability

This matters for both classic featured snippets and AI Overview extraction:

- Write H2s as the actual questions people search ("Is it safe to compress images here?" not "Security").
- Put the direct answer in the **first sentence or two** after each H2, then elaborate. Answer-first writing is what gets pulled into snippets and AI-generated summaries — burying the answer in paragraph three loses both.
- Keep one clear H1 per page; never skip heading levels for styling reasons — style with CSS, not by choosing the wrong tag.

## 4. Image SEO (worth nailing — the whole site is about images)

- Descriptive, hyphenated filenames: `compress-jpg-before-after.webp`, not `IMG_2931.png`.
- Alt text describes function/content, not a keyword dump: `"Before and after file size comparison after compressing a JPG"`.
- Serve your own marketing/screenshot images compressed and responsive (`srcset`) — a slow image-tools site undermines its own pitch.
- Add `ImageObject` schema on any page showcasing example results.

## 5. Structured Data — expand beyond `05-SEO.md` §5

- **BreadcrumbList** schema on every tool page — reinforces the flat site architecture to crawlers.
- **Organization** + **WebSite** schema on the homepage (enables a sitelinks searchbox and helps establish the brand as a real entity, an E-E-A-T signal).
- **HowTo** schema for the 3-step "drop → process → download" block — Google's rich-result display for HowTo has been scaled back, but the structured markup still helps AI crawlers parse the process, which matters for GEO (§7).
- Validate everything regularly with Google's Rich Results Test — a broken schema block silently disqualifies the page from rich results, and nothing in the UI tells you.

## 6. E-E-A-T Signals to Add

Google's ranking systems (and AI Overviews, which lean on the same trust signals) reward sites that look like a real, accountable entity — not just a bare tool:

- A real **About** page: who built this, why, and what "no upload" actually means technically. First-hand explanation beats generic marketing copy.
- **Privacy Policy** and **Terms** pages — required for trust, and for AdSense/monetization later if you go that route.
- A visible way to give feedback or report a bug — engagement signal, and it makes the site feel maintained.
- If you publish the blog content from `05-SEO.md` §7, put a real name/bio on it. Anonymous or clearly AI-generated-sounding content is exactly what recent helpful-content updates target.

## 7. Generative Engine Optimization (GEO) — new territory in 2026

AI Overviews and AI Mode now answer a large share of queries without a click, and that share is growing. The click isn't guaranteed even at #1 anymore — but being the *cited source* still drives brand visibility and the traffic that does click through.

- **Traditional SEO is still the base.** Pages that rank well organically are disproportionately the ones pulled into AI Overviews — this isn't a separate discipline that replaces §1–6, it's built on top of them.
- **Write extractable, quotable answers.** A clean, factual 1–2 sentence answer near the top of a section is what gets lifted into an AI-generated summary. Hedge-y, marketing-toned copy doesn't quote well.
- **Keep facts consistent across the whole page** (and across your own pages) — AI summarizers penalize sources that contradict themselves.
- **Diversify beyond organic clicks.** Since zero-click search is only growing, build a direct channel too — even something as simple as a "get notified about new tools" email capture reduces total dependence on search-referred traffic.
- Bing Webmaster Tools has started surfacing AI-citation data; Google Search Console doesn't fully yet, but check back — this reporting is actively evolving.

## 8. Off-Page & Authority Building — deepen `05-SEO.md` §8

- **Pitch the privacy angle as a story.** "We built a file-conversion tool that never uploads your files" is a genuine, newsworthy differentiator for privacy-conscious tech press and newsletters — better than a generic launch pitch.
- **Resource-page link building**: search `"best free image tools"`, `"useful web tools list"` and request inclusion — low effort, real relevant links.
- **Open-source a small piece** (e.g. the compression logic as a standalone npm package) — developer backlinks and GitHub stars are a real, credible growth channel for tools like this, and they compound.
- **Guest content on productivity/web-dev blogs** that genuinely features the tool as a resource, not a thinly-veiled ad — this is what earns a link Google actually trusts.

## 9. Ongoing Technical Hygiene (monthly cadence)

- Crawl the site for broken links, duplicate titles/meta, and orphaned pages (Screaming Frog free tier covers a site this size).
- Check the Core Web Vitals trend in Search Console — regressions creep in quietly as features get added; catch them before they compound.
- Watch for **keyword cannibalization** — two pages accidentally competing for the same query. Merge or clearly differentiate them.
- Any time a URL changes, add a proper 301 redirect — never let a previously-ranking URL 404.

## 10. Priority Order for the First 90 Days

| Timeframe | Focus |
|---|---|
| Week 1–2 | Verify `05-SEO.md` is fully live: metadata, schema, sitemap submitted in Search Console, Core Web Vitals passing |
| Week 3–4 | Title/meta copy pass using §1 above; add the About/Privacy/Terms pages from §6 |
| Month 2 | First 2–3 blog posts from the content strategy, internal-linked to tool pages; begin resource-page outreach (§8) |
| Month 3 | Review Search Console CTR data, rewrite underperforming titles; run competitor gap analysis (§2); check for cannibalization |

Don't judge any of this on week-two traffic — a new domain typically needs a few months before rankings reflect the work. Track leading indicators (indexing status, Core Web Vitals, CTR) in the meantime, not just position.
