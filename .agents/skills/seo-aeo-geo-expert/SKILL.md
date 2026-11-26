---
name: seo-aeo-geo-expert
description: >-
  Expert guidance and automation for Search Engine Optimization (SEO), Answer Engine Optimization (AEO),
  and Generative Engine Optimization (GEO) for Power Soul Fitness. Use when creating, auditing, or optimizing
  pages, metadata, Next.js 15 App Router configurations, JSON-LD structured data, local search rankings in Lonar
  and Buldhana, and AI citation visibility across Perplexity, ChatGPT Search, Gemini, and Google AI Overviews.
---

# Power Soul Fitness: SEO, AEO & GEO Expert Skill

This skill turns the agent into an elite Search, Answer, and Generative Engine Optimization specialist for **Power Soul Fitness** (`powersoulfitness.com`), located in Lonar, Maharashtra.

---

## 1. Quick Audit & Health Check

Whenever tasked with inspecting or improving search readiness, always execute the built-in audit script first:

```powershell
node .agents/skills/seo-aeo-geo-expert/scripts/audit-seo.js
```

This analyzes:
* Root and page-level metadata in Next.js 15 App Router (`metadataBase`, OpenGraph, Twitter, canonicals).
* JSON-LD schemas (`HealthClub`, `ExerciseGym`, `FAQPage`, `AggregateRating`, `Founder`).
* AI crawler directives in `src/app/robots.ts`.
* Route coverage in `src/app/sitemap.ts`.
* Missing image `alt` tags and semantic heading structures.

---

## 2. Core Pillars & Methodology

### Pillar 1: Technical & On-Page SEO (Next.js 15 App Router)
* **Metadata Base & Canonicals**: Ensure `metadataBase: new URL('https://powersoulfitness.com')` is established in `src/app/layout.tsx`. Each subpage must declare relative or absolute canonical paths.
* **Social Graph Tags**: Every public page must define `openGraph` and `twitter` with `summary_large_image` to ensure rich social previews.
* **Core Web Vitals & Edge Runtime**: Guard LCP (<2.0s) and CLS (<0.1) by avoiding layout shifts in hero carousels and announcement banners. Third-party review widgets (SociableKIT) must load with `strategy="lazyOnload"`.
* **Semantic Hierarchy**: Single `<h1>` per page, logical `<h2>` and `<h3>` tags with localized keyword anchors.

### Pillar 2: Local & Regional SEO (Lonar & Buldhana District)
* **NAP Standard**: Enforce exact consistency:
  > **Power Soul Fitness**, Opposite Limbi Lake, Loni Road, Lonar, Maharashtra 443302 | Tel: +91 9527958899
* **Hyper-Local Keywords**: Target high-intent queries: `gym in lonar`, `best gym in lonar`, `fitness trainer lonar`, `bodybuilding gym in lonar`, `gym near limbi lake`, `gym in mehkar`.
* Read the full [Local SEO Lonar Playbook](./references/local-seo-lonar.md) for regional keyword matrices and Google Business Profile (GBP) synergy.

### Pillar 3: AEO (Answer Engine Optimization)
* **Zero-Click Answers**: Structure H2/H3 question headers followed immediately by concise, 45–60 word definitive factual paragraphs.
* **FAQPage Schema**: Inject Schema.org `FAQPage` markup on the home and services pages to power rich FAQ cards on Google and answer extraction on Perplexity and ChatGPT Search.
* Consult the [AEO & GEO Tactics Playbook](./references/aeo-geo-tactics.md) for direct answer copywriting formulas.

### Pillar 4: GEO (Generative Engine Optimization)
* **Information Density**: Replace vague promotional copy with verifiable facts: machine types, weight ranges (up to 35kg+ dumbbells), batch timings (6:00 AM – 9:00 PM), ladies-only slots, and parking availability.
* **Entity Disambiguation**: Link the business entity (`HealthClub`) with the founder entity (`Shiv Mapari`, `Person`) and local geography (`Lonar`, `Limbi Lake`, `Buldhana District`).
* **Crawler Access**: Grant explicit crawler permissions to `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `Google-Extended` in `src/app/robots.ts`.
* **Server-Side Reviews**: Because generative engines don't reliably execute third-party client JS, provide structured `AggregateRating` and `Review` schema so AI models register Power Soul Fitness's 4.9-star rating.

---

## 3. Standard Operating Procedures (SOPs)

### SOP A: Adding or Updating a Public Page
1. Define page-level metadata with target local keywords in `<title>` and `<description>`.
2. Add OpenGraph and Twitter card metadata.
3. Check and update `src/app/sitemap.ts` to include the route with suitable priority.
4. Embed relevant Schema.org JSON-LD (e.g. `BreadcrumbList` and `Service` or `FAQPage`).
5. Ensure all `<img>` elements have descriptive `alt` tags mentioning equipment or location.
6. Verify via `node .agents/skills/seo-aeo-geo-expert/scripts/audit-seo.js`.

### SOP B: Implementing or Updating Structured Data
1. Refer to [Schema Templates](./references/schema-templates.md) for pre-built, validated JSON-LD blocks.
2. Embed the schema into the page using Next.js safe script rendering:
   ```tsx
   <script
     type="application/ld+json"
     dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaObject) }}
   />
   ```
3. Test against the Google Rich Results Test format.

### SOP C: Conducting a Full Site Audit
1. Run `node .agents/skills/seo-aeo-geo-expert/scripts/audit-seo.js`.
2. Review items against the [50-Point SEO/AEO/GEO Checklist](./references/checklist.md).
3. Resolve any failing tests (Twitter cards, missing schemas, AI bot access).

---

## 4. Reference Library

* **[Schema Templates](./references/schema-templates.md)**: Ready-to-use schemas for HealthClub, FAQPage, Services, Person, and Breadcrumbs.
* **[AEO & GEO Playbook](./references/aeo-geo-tactics.md)**: Rules for optimizing for Perplexity, ChatGPT Search, Gemini, and SGE.
* **[Local SEO Lonar Guide](./references/local-seo-lonar.md)**: Regional targeting for Lonar, Mehkar, and Buldhana.
* **[50-Point Production Checklist](./references/checklist.md)**: Comprehensive quality assurance checklist.
* **[Audit Script](./scripts/audit-seo.js)**: Automated verification script.
