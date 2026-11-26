# 50-Point SEO, AEO & GEO Production Checklist

Use this checklist whenever creating, updating, or reviewing pages in the Power Soul Fitness project.

---

## Section A: Technical SEO & Next.js 15 Foundation (Points 1 - 10)

- [ ] 1. `metadataBase` is set to `https://powersoulfitness.com` in `src/app/layout.tsx`.
- [ ] 2. Root title template (`%s | Power Soul Fitness Lonar`) is properly defined.
- [ ] 3. Canonical URLs configured via `alternates: { canonical: '...' }` on every route.
- [ ] 4. Dynamic `robots.ts` returns clean user-agent rules and points to `sitemap.xml`.
- [ ] 5. Dynamic `sitemap.ts` includes all public pages with correct `lastModified` and `priority`.
- [ ] 6. Image optimization: All public images have explicit dimensions or fill containers properly.
- [ ] 7. All `<img>` tags have descriptive, contextual `alt` attributes with local cues.
- [ ] 8. Core Web Vitals: First Contentful Paint (FCP) < 1.2s, Largest Contentful Paint (LCP) < 2.0s.
- [ ] 9. Cumulative Layout Shift (CLS) < 0.1 (all sliders/banners reserve height).
- [ ] 10. External scripts (e.g. SociableKIT, Google Maps) use `strategy="lazyOnload"`.

---

## Section B: Metadata & Social Sharing (Points 11 - 20)

- [ ] 11. Page titles stay within 50–60 characters and lead with high-intent keywords.
- [ ] 12. Meta descriptions stay within 145–160 characters with clear call-to-action (phone/trial).
- [ ] 13. OpenGraph tags defined on every page (`title`, `description`, `url`, `siteName`, `locale`).
- [ ] 14. OpenGraph image is 1200x630px and loads under 300KB.
- [ ] 15. Twitter Cards set to `summary_large_image`.
- [ ] 16. `viewport` correctly configured with `themeColor`.
- [ ] 17. Apple Web App capable meta tags included.
- [ ] 18. Favicon and Apple Touch icons verified in `/public/images/`.
- [ ] 19. No duplicate or overlapping meta tags between layout and page components.
- [ ] 20. Clean URLs without trailing slashes or duplicate query params.

---

## Section C: Structured Data & Schema.org (Points 21 - 30)

- [ ] 21. `HealthClub` / `ExerciseGym` schema present in root layout.
- [ ] 22. Exact GeoCoordinates (latitude, longitude) matches Google Maps.
- [ ] 23. `openingHoursSpecification` reflects real operating hours (Mon-Sat 6 AM - 9 PM).
- [ ] 24. `priceRange` ("₹₹") and `currenciesAccepted` ("INR") defined.
- [ ] 25. `founder` Person entity links to Shiv Mapari.
- [ ] 26. `sameAs` array includes Instagram, Facebook, and WhatsApp links.
- [ ] 27. `areaServed` includes Lonar, Buldhana District, and Mehkar.
- [ ] 28. `FAQPage` schema provided with minimum 4–6 comprehensive Q&A pairs.
- [ ] 29. `BreadcrumbList` schema included on subpages (`/services`, `/about-us`, `/contact`).
- [ ] 30. Validated through Google Rich Results Test without errors or warnings.

---

## Section D: AEO (Answer Engine Optimization) (Points 31 - 40)

- [ ] 31. Direct Answer Box: H2/H3 question immediately followed by 45-60 word definitive answer.
- [ ] 32. Key questions address pricing, timings, ladies batch, trainer qualifications, trial pass.
- [ ] 33. Bulleted summaries used for multi-step processes or equipment lists.
- [ ] 34. Structured data matches visible on-page text 1:1.
- [ ] 35. Conversational natural language queries addressed (e.g. "What is the best gym near me in Lonar?").
- [ ] 36. Clear contact information (phone +91 9527958899) visible without clicking.
- [ ] 37. WhatsApp direct link with pre-filled consultation message.
- [ ] 38. Voice search optimization (natural phrasing matching spoken inquiries).
- [ ] 39. Explicit mentions of amenities (free parking, changing areas, pure drinking water).
- [ ] 40. Test question answers simulated on Perplexity and ChatGPT Search.

---

## Section E: GEO (Generative Engine Optimization) & Local Dominance (Points 41 - 50)

- [ ] 41. High Information Density: Specific equipment brands, trainer years of experience, sq ft area.
- [ ] 42. Quotable authoritative statements that LLMs can extract as primary sources.
- [ ] 43. Multi-point entity disambiguation (Lonar, Limbi Lake, Loni Road, Buldhana).
- [ ] 44. `robots.ts` explicitly grants access to AI crawlers (`GPTBot`, `PerplexityBot`, `ClaudeBot`).
- [ ] 45. Review summary schema embedded so AI engines see 4.9-star rating without running client JS.
- [ ] 46. NAP (Name, Address, Phone) matches Google Business Profile 100%.
- [ ] 47. Local landmarks cited naturally in page copy.
- [ ] 48. Founder credentials ("Shiv Mapari, Certified Coach") highlighted across About and Home.
- [ ] 49. Internal linking uses descriptive anchor text (e.g. "Explore our Lonar gym services").
- [ ] 50. Automated audit script (`node .agents/skills/seo-aeo-geo-expert/scripts/audit-seo.js`) passes with score > 90%.
