# Full SEO Audit Report — Peel Excavation Services
**URL:** https://peelexcavationservices.netlify.app/
**Audit Date:** April 17, 2026
**Audited By:** Claude Code SEO Suite (6 parallel specialist agents)
**Business Type:** Service Area Business (SAB) — Excavation / Demolition Contractor
**Region:** Peel Region, Ontario, Canada (Mississauga / Brampton / Caledon)

---

## Overall SEO Health Score: 39 / 100

| Category | Weight | Score | Weighted |
|----------|--------|-------|---------|
| Technical SEO | 22% | 38/100 | 8.4 |
| Content Quality | 23% | 52/100 | 12.0 |
| On-Page SEO | 20% | 45/100 | 9.0 |
| Schema / Structured Data | 10% | 0/100 | 0.0 |
| Performance (CWV) | 10% | 50/100 | 5.0 |
| AI Search Readiness | 10% | 31/100 | 3.1 |
| Images | 5% | 35/100 | 1.75 |
| **Total** | 100% | | **39 / 100** |

**Grade: D+ — Major remediation needed before site can compete in local search.**

---

## Executive Summary

Peel Excavation Services has a visually impressive, well-coded Next.js 14 site. The design quality and animation craft are clearly above competitors. However, the site is effectively invisible to search engines and AI platforms due to a combination of foundational technical omissions.

The most critical finding: **zero structured data, no robots.txt, no sitemap, and the entire visible page content is client-side rendered.** These four issues alone prevent reliable indexing and eliminate eligibility for rich results, local pack rankings, and AI Overview citations.

The good news: the content quality foundations are solid. The FAQ section (12 questions, good local specifics), the services descriptions, and the project gallery photography are genuine assets. The site is 6–8 focused hours of work away from being indexable and competitive.

### Top 5 Critical Issues
1. No LocalBusiness structured data (JSON-LD) — zero schema anywhere
2. No robots.txt and no sitemap.xml — both return 404
3. Hero video (7.5MB uncompressed, no poster) — LCP likely >4 seconds on mobile
4. All components are `"use client"` — entire visible content is CSR, not SSR
5. Hosted on `netlify.app` subdomain — no branded domain, zero domain authority

### Top 5 Quick Wins
1. Add `src/app/robots.ts` and `src/app/sitemap.ts` — 30 minutes, immediate crawl improvement
2. Add video `poster` attribute to `Hero.tsx` — 10 minutes, LCP improvement of 2–4 seconds
3. Add OG + canonical metadata to `layout.tsx` — 15 minutes, social sharing + indexation fix
4. Remove `"use client"` from `Footer.tsx` — 5 minutes, first SSR content fix
5. Add Netlify `[[redirects]]` for `/services`, `/about`, `/contact` — 10 minutes, no more 404s

---

## 1. Technical SEO

**Score: 38 / 100**

### Crawlability

| Check | Status | Severity |
|-------|--------|----------|
| robots.txt | FAIL — 404 | Critical |
| sitemap.xml | FAIL — 404 | Critical |
| IndexNow protocol | FAIL — missing | Low |

**robots.txt** returns 404. No `/public/robots.txt` and no `src/app/robots.ts`. Without explicit directives, crawlers operate on default allow, but the absence blocks AI crawlers from having explicit permission signals and prevents sitemap URL declaration.

**sitemap.xml** returns 404. No `/public/sitemap.xml` and no `src/app/sitemap.ts`. Google has no URL map for the site.

**Fix — Create `src/app/robots.ts`:**
```ts
import { MetadataRoute } from 'next'
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://peelexcavationservices.netlify.app/sitemap.xml',
  }
}
```

**Fix — Create `src/app/sitemap.ts`:**
```ts
import { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: 'https://peelexcavationservices.netlify.app/',
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1.0,
  }]
}
```

### Indexability

| Check | Status | Severity |
|-------|--------|----------|
| noindex tag | PASS — none present | — |
| Canonical tag | FAIL — missing | High |
| Title tag | PASS — well structured | — |
| Meta description | PASS — 160 chars, CTA included | — |
| lang attribute | PASS — `en` set | — |

**Canonical tag** is missing from `layout.tsx` metadata. Netlify deploy preview URLs (`deploy-preview-*.netlify.app`) could be indexed as duplicates.

**Fix — Add to `layout.tsx` metadata:**
```ts
alternates: { canonical: 'https://peelexcavationservices.netlify.app/' }
```

### URL Structure

| Check | Status | Severity |
|-------|--------|----------|
| /services | FAIL — 404 | High |
| /about | FAIL — 404 | High |
| /contact | FAIL — 404 | High |
| /blog | FAIL — 404 | High |
| Hash-based navigation | WARNING — single-page only | Medium |

All sub-pages return 404. This wastes any link equity from business directories pointing to these paths. Add Netlify redirects in `netlify.toml`:
```toml
[[redirects]]
  from = "/services"
  to = "/#services"
  status = 301
[[redirects]]
  from = "/about"
  to = "/#about"
  status = 301
[[redirects]]
  from = "/contact"
  to = "/#contact"
  status = 301
[[redirects]]
  from = "/blog"
  to = "/"
  status = 301
```

### Security Headers

| Header | Status | Severity |
|--------|--------|----------|
| HTTPS | PASS | — |
| HSTS | PASS | — |
| x-content-type-options | PASS | — |
| X-Frame-Options | FAIL — missing | Medium |
| Content-Security-Policy | FAIL — missing | Medium |

**Fix — Add to `netlify.toml`:**
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"
```

### JavaScript Rendering (SSR vs CSR)

**ALL sections are `"use client"` — entire visible body is client-side rendered.** This is the most structurally significant technical issue. Googlebot requires a second-wave JavaScript execution pass to see any content, delaying initial indexing by days to weeks.

Components safe to convert to Server Components:
- `Footer.tsx` — zero browser APIs, pure markup
- Services section wrapper (not the animated `ServiceRow`)
- Stats section wrapper (not the counter component)

### Mobile

| Check | Status |
|-------|--------|
| Viewport meta | PASS (Next.js auto-inject) |
| Mobile-first layout | PASS |
| Touch targets | PASS |
| `prefers-reduced-motion` | FAIL — not implemented |

---

## 2. Content Quality & E-E-A-T

**Score: 52 / 100**

### E-E-A-T Breakdown

| Dimension | Score | Key Gap |
|-----------|-------|---------|
| Experience | 8/20 | No named individuals, no project narratives |
| Expertise | 14/25 | Good service descriptions, but no certifications named |
| Authoritativeness | 7/25 | No reviews, no GBP, no external citations |
| Trustworthiness | 14/30 | No physical address, non-branded email |

### Content Depth

Total estimated indexable word count: **~1,535 words**

| Section | Words | Assessment |
|---------|-------|------------|
| Hero | ~35 | Intentionally thin — acceptable |
| About | ~51 | **Critical** — needs 5× expansion |
| Services (5 services) | ~400 | Moderate — good bullet points |
| Stats | ~30 | Labels only |
| Projects (6 entries) | ~50 | Labels only — no narrative |
| FAQ (12 Q&As) | ~850 | **Strong** — site's best content asset |
| Contact + Footer | ~110 | Functional |

**The FAQ section is doing 55% of the content work.** The About section at 51 words is critically thin for a company claiming 15+ years of operation.

### Critical Content Gaps

**No reviews or testimonials.** A 15-year company claiming "100% Client Satisfaction" with zero supporting social proof is a direct E-E-A-T failure. Google's Quality Raters Guidelines explicitly flag unsubstantiated superlatives.

**About section is 51 words.** Minimum target: 300 words including a named founder, founding story, and specific milestones.

**Projects have no narrative.** Each of the 6 project entries has a title and location tag only. Two to three sentences per project (scope, challenge, outcome) would create citable, local E-E-A-T content.

**Non-branded email.** `contracta2172@outlook.com` signals a non-established business to both users and automated quality systems. Register `info@peelexcavationservices.ca`.

### Local SEO Content Signals

**Present:**
- "Mississauga · Brampton · Caledon" in Hero, FAQ, About, Contact, Footer — good density
- H1 contains geo + service terms
- Project cards include city location tags
- FAQ mentions ON1Call (Ontario-specific regulatory detail) — strong expertise signal

**Missing:**
- Service headings have no geo modifier ("PRECISION EXCAVATION" → should be "Excavation Services in Peel Region")
- No neighbourhood-level specificity (Port Credit, Heartlake, Heart Lake, Bolton)
- No embedded Google Maps or service area map
- Stats ("500+ Projects", "15+ Years") have no narrative context

---

## 3. On-Page SEO

**Score: 45 / 100**

| Element | Status | Notes |
|---------|--------|-------|
| Title tag | PASS | 67 chars, brand + keyword + geo |
| Meta description | PASS | 160 chars, phone + cities + CTA |
| H1 | PASS | Geo + service in H1 |
| H2/H3 hierarchy | FAIL | Section labels, not keyword-rich headings |
| Internal links | FAIL | Hash anchors only, no page-to-page links |
| OG tags | FAIL — missing | No social share preview |
| Twitter Card | FAIL — missing | No preview card |
| Canonical URL | FAIL — missing | Duplicate indexation risk |
| Favicon (branded) | FAIL | Default Next.js favicon |

**OG / Twitter Card fix — Add to `layout.tsx`:**
```ts
openGraph: {
  title: "Peel Excavation Services | Mississauga · Brampton · Caledon",
  description: "Professional excavation, demolition, foundation digging, and grading. Call (647) 501-9444 for a free quote.",
  url: "https://peelexcavationservices.netlify.app/",
  siteName: "Peel Excavation Services",
  images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Peel Excavation Services" }],
  locale: "en_CA",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Peel Excavation Services | Peel Region, Ontario",
  description: "Expert excavation, demolition & grading. Free quotes.",
  images: ["/images/og-image.jpg"],
}
```

Note: Create a 1200×630px branded OG image at `public/images/og-image.jpg` before deploying.

---

## 4. Schema / Structured Data

**Score: 0 / 100 — Zero schema of any kind found.**

| Schema Type | Status | Priority |
|-------------|--------|----------|
| HomeAndConstructionBusiness | FAIL — Missing | Critical |
| Service (×5) | FAIL — Missing | High |
| FAQPage | FAIL — Missing | High (AI benefit) |
| WebSite | FAIL — Missing | Medium |
| AggregateRating | N/A — No reviews yet | Low |

The site has 12 well-written FAQ answers, five detailed service descriptions, and consistent NAP data — none of it is machine-readable. This is the single highest ROI fix available.

**Implementation:** Create `src/components/SchemaMarkup.tsx` as a server component with four JSON-LD script tags (LocalBusiness, Services @graph, FAQPage, WebSite) and import it into `layout.tsx` inside `<head>`.

Full ready-to-use JSON-LD code is available — see the Schema Markup agent findings for complete blocks.

**FAQPage note:** Since August 2023, Google restricts FAQPage rich results to government/healthcare sites. However, FAQPage schema directly benefits AI Overviews (Google SGE), ChatGPT, and Perplexity — implement it for GEO value.

**Three prerequisites before deploying schema:**
1. Verify "EST. 2009" founding date is accurate (Stats say "15+ Years" which from 2026 = ~2010–11; inconsistency needs resolution)
2. Create a real logo image at a stable URL (minimum 512×512px PNG)
3. Add `sameAs` links once GBP and any directory profiles are created

---

## 5. Performance (Core Web Vitals)

**Estimated Mobile Score: ~45–55 / 100**
**Estimated Desktop Score: ~70–80 / 100**

| Metric | Estimate | Status |
|--------|----------|--------|
| LCP (mobile) | >4 seconds | POOR |
| INP (mobile) | 200–400ms | NEEDS IMPROVEMENT |
| CLS | 0.1–0.2 | NEEDS IMPROVEMENT |
| TTFB | <200ms | GOOD (Netlify edge) |

### LCP — Hero Video (Critical)

`excavation.mp4` at **7.5MB** with `preload="metadata"` and **no `poster` attribute** is the single largest performance issue on the site. Without a poster, the browser has no paint candidate until video frames buffer over the network.

**Two-step fix (highest performance ROI on the site):**

Step 1 — Extract and add poster (10 minutes):
```bash
ffmpeg -i public/excavation.mp4 -vframes 1 -q:v 5 -vf scale=1920:-2 public/images/hero-poster.jpg
```

Step 2 — Compress video to WebM + MP4 (30 minutes):
```bash
ffmpeg -i public/excavation.mp4 -c:v libvpx-vp9 -b:v 0 -crf 33 -vf scale=1280:-2 -an public/excavation.webm
ffmpeg -i public/excavation.mp4 -c:v libx264 -crf 28 -preset slow -vf scale=1280:-2 -an public/excavation-compressed.mp4
```

Then update `Hero.tsx`:
```tsx
<video autoPlay muted loop playsInline preload="none" poster="/images/hero-poster.jpg">
  <source src="/excavation.webm" type="video/webm" />
  <source src="/excavation.mp4" type="video/mp4" />
</video>
```

`about-bg.mp4` at **8.3MB** needs the same compression treatment (already uses `preload="none"` which is correct).

### CLS — Services Images

`Services.tsx` uses bare `<img>` tags (not `next/image`) with no explicit dimensions. Switch to `<Image fill>` from `next/image` — this also enables automatic WebP/AVIF conversion via `next.config.ts` which already has these formats configured.

### INP — GSAP Double Registration

Both `About.tsx` and `Services.tsx` call `gsap.registerPlugin(ScrollTrigger)` at module level. Consolidate into a single `src/lib/gsap.ts` module. See action plan for implementation.

### Bundle Size — Unused Packages

`package.json` includes `three`, `@react-three/fiber`, `@react-three/drei`, `@splinetool/react-spline`, `@splinetool/runtime` — none imported anywhere. Remove until Phase 4 of the roadmap:
```bash
npm uninstall three @react-three/fiber @react-three/drei @splinetool/react-spline @splinetool/runtime
```

---

## 6. AI Search Readiness (GEO)

**Score: 31 / 100**

| Platform | Score | Primary Barrier |
|----------|-------|----------------|
| Google AI Overviews | 12/100 | No FAQPage schema, no LocalBusiness schema |
| ChatGPT Browse | 18/100 | No brand authority, Netlify subdomain |
| Perplexity | 22/100 | FAQ hidden in JS accordion, no schema |
| Bing Copilot | 20/100 | No schema, no sitemap, no robots.txt |

**llms.txt:** MISSING — create `/public/llms.txt` to signal AI crawler welcome and describe site content.

**Citability assessment:**
- FAQ answers (60–100 words each) are the only sections approaching AI-citable length and structure
- ON1Call reference, day-range timelines, soil type list — genuinely quotable facts
- All other sections are marketing copy, not informational passages
- Stats are animated JS counters — not extractable as text claims by all crawlers

**The highest-impact GEO action:** Add FAQPage JSON-LD schema. The FAQ content already exists and is good. Schema is the missing bridge that makes it visible to Google AI Overview and Perplexity as structured Q&A pairs.

---

## 7. Local SEO

**Score: 31 / 100**

| Dimension | Score |
|-----------|-------|
| GBP Signals | 0/100 |
| Reviews & Reputation | 5/100 |
| Local On-Page SEO | 52/100 |
| NAP Consistency | 50/100 |
| Local Schema | 0/100 |
| Local Authority Signals | 12/100 |

### Critical Gaps

**No Google Business Profile signals.** No GBP link, no Maps embed, no review widget anywhere on the site. GBP is the #1 local ranking factor per Whitespark 2026. Claim and optimize immediately.

**No custom domain.** `peelexcavationservices.netlify.app` builds zero domain authority. Register `peelexcavationservices.ca` (~$15/year). All SEO and citation authority must accumulate on an owned domain.

**No reviews or testimonials.** Not a single quote, star rating, or client name anywhere on the site.

**No citation presence.** The footer has zero social media links or directory citations. For Ontario contractors, HomeStars is the Tier 1 priority, followed by Google Business Profile, BBB, and Yelp Canada.

**No location pages.** The single biggest structural local SEO gap. A multi-page architecture with dedicated `/mississauga-excavation/` and `/brampton-demolition/` pages is required to compete for city-specific keywords.

### NAP Consistency

Phone `(647) 501-9444` and business name "Peel Excavation Services" are internally consistent across all on-page appearances. No discrepancies. However, NAP exists nowhere in machine-readable form (no schema, no hCard, no OG business tags).

---

## 8. Images

**Score: 35 / 100**

| Check | Status |
|-------|--------|
| Alt text present | PARTIAL — generic (`alt="Excavation"`) |
| Alt text descriptive | FAIL — no geo modifier in alt text |
| Image filenames | FAIL — `IMG_8778.JPG` not descriptive |
| next/image usage | FAIL — Services uses bare `<img>` |
| OG image | FAIL — no `og:image` file exists |
| Hero poster image | FAIL — no video poster |

**Quick fix for alt text in Services.tsx:** Change `alt={service.name}` to `alt={${service.name} services in Peel Region, Ontario}`.

**Recommended image filename convention:** Rename `IMG_8778.JPG` → `residential-foundation-excavation-mississauga.jpg`, etc. for the project photos used in the gallery.

---

## Site Architecture Summary

The site is currently a **single-page application** with all content rendered as client-side JavaScript. This means:

- Google indexes exactly 1 URL for the entire business
- Each service competes with every other on the same page
- No dedicated URLs exist for any keyword target
- Anchor links (`#services`, `#about`) are not crawlable as distinct pages

The Phase 5/6 roadmap should include migrating to proper multi-page architecture with:
- `/services/excavation/`
- `/services/demolition/`
- `/services/foundation-digging/`
- `/services/grading/`
- `/services/land-clearing/`
- `/mississauga/`
- `/brampton/`
- `/caledon/`
- `/blog/` (with actual posts)

---

## Files Requiring Changes

| File | Changes Needed |
|------|----------------|
| `src/app/layout.tsx` | Add canonical, OG, Twitter Card, schema import |
| `src/app/page.tsx` | Move schema to layout or SchemaMarkup component |
| `src/app/robots.ts` | CREATE — missing |
| `src/app/sitemap.ts` | CREATE — missing |
| `src/components/SchemaMarkup.tsx` | CREATE — LocalBusiness + Service + FAQ + WebSite JSON-LD |
| `src/components/sections/Hero.tsx` | Add video poster + WebM source |
| `src/components/sections/Services.tsx` | Replace `<img>` with `next/image`, improve alt text |
| `src/components/sections/About.tsx` | Expand body copy to 300+ words |
| `src/components/layout/Footer.tsx` | Remove `"use client"` — not needed |
| `src/lib/gsap.ts` | CREATE — deduplicate GSAP plugin registration |
| `netlify.toml` | Add security headers + 301 redirects |
| `src/app/globals.css` | Add `prefers-reduced-motion` override |
| `public/` | ADD: `hero-poster.jpg`, `og-image.jpg`, `llms.txt` |
| `public/excavation.mp4` | REPLACE with compressed WebM + MP4 |
| `public/videos/about-bg.mp4` | COMPRESS — currently 8.3MB |
