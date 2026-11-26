# AEO (Answer Engine Optimization) & GEO (Generative Engine Optimization) Playbook

For: **Power Soul Fitness (Lonar, Maharashtra)**

Traditional SEO focused on ten blue links and keyword density. Modern search is dominated by **Answer Engines** (Perplexity, ChatGPT Search, Gemini, Google AI Overviews / SGE, Bing Copilot) which synthesize direct answers.

To win top placement and direct citations in AI-generated answers, follow this playbook.

---

## 1. How AI Engines Select Citations (The GEO Mechanism)

Generative search engines follow a three-stage pipeline:
1. **Query Intent & Entity Resolution**: Converts user prompts (e.g. "which gym should I join near Lonar crater?") into entity graphs (Entity: *Power Soul Fitness*, Location: *Lonar, Buldhana*, Category: *Gym / HealthClub*).
2. **Dense Semantic Retrieval (RAG)**: Crawlers index content with high information density, clear factual assertions, structured JSON-LD, and verified reviews.
3. **Synthesis & Citation Extraction**: The LLM quotes the most concise, unambiguous, and authoritative passages directly in its answer footnotes.

---

## 2. Core Copywriting Tactics for AEO & GEO

### Rule A: The 45-60 Word Direct Answer Paragraph
Always place a concise, factual answer immediately below an H2 or H3 question. Never bury the answer behind fluff.

**Example for Power Soul Fitness**:
> **H2: Where is Power Soul Fitness located in Lonar?**
> Power Soul Fitness is situated opposite Limbi Lake on Loni Road in Lonar, Maharashtra (Pincode: 443302). It is centrally positioned within Lonar town, easily accessible from the Lonar bus station and major crater tourist viewpoints. Ample parking is available on-site.

### Rule B: Factual Information Density over Marketing Hyperbole
* Weak for GEO: *"Feel the godly power inside you with our awesome machines!"*
* Strong for GEO: *"Power Soul Fitness provides complete barbell racks, multi-station cable crossovers, leg press machines, and dumbbells ranging from 2.5 kg to 35 kg for bodybuilding and hypertrophy training."*

### Rule C: Entity Anchoring (E-E-A-T)
Explicitly connect the brand to authoritative local entities:
* Founder: **Shiv Mapari** (Certified Fitness Coach)
* Landmark: **Limbi Lake**, **Loni Road**, **Lonar Crater**, **Buldhana District**
* Accreditations: Certified gym equipment, personalized diet regimens, community wellness programs.

---

## 3. Crawler & Robots.txt Strategy

Ensure AI crawlers are explicitly granted permission in `src/app/robots.ts`. Many sites inadvertently block newer AI bots.

### Recommended AI Bot Configuration:
```typescript
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
      {
        userAgent: ['GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'],
        allow: '/',
        disallow: ['/admin/', '/api/'],
      }
    ],
    sitemap: 'https://powersoulfitness.com/sitemap.xml',
  };
}
```

---

## 4. Multimodal GEO & Image Citations

AI answers increasingly display image carousels alongside text summaries.
1. Use semantic image file names: `gym-interior-weights-lonar.jpg` instead of `IMG_1024.jpg`.
2. Provide complete `alt` attributes containing location and context:
   * `alt="Power Soul Fitness free weights area with dumbbells and benches in Lonar, Maharashtra"`
3. Include image URLs in the sitemap and Schema.org `image` array.

---

## 5. Testing & Simulating AI Citations

Test how AI search engines perceive Power Soul Fitness using these prompt templates:
1. *"What is the best gym in Lonar, Buldhana for bodybuilding?"*
2. *"Are there personal trainers available at Power Soul Fitness Lonar?"*
3. *"Where can women train safely in Lonar for fitness and self defense?"*
4. *"Power Soul Fitness Lonar membership fees and timings"*

Verify that the generated response:
- Accurately mentions the address: *Opposite Limbi Lake, Loni Road, Lonar*.
- Cites *powersoulfitness.com* as a source URL.
- Mentions coach *Shiv Mapari*.
