# SEO Action Plan — Peel Excavation Services
**Generated:** April 17, 2026
**Current Score:** 39 / 100
**Target Score:** 75+ / 100 (achievable with Critical + High items)

---

## Priority Legend
- **CRITICAL** — Blocks indexing, rich results, or has severe ranking impact. Fix immediately.
- **HIGH** — Significant ranking or conversion impact. Fix within 1 week.
- **MEDIUM** — Optimization opportunity. Fix within 1 month.
- **LOW** — Incremental improvement. Backlog.

---

## CRITICAL — Fix Today (Est. 3–4 hours total)

### C1. Add robots.txt
**File:** Create `src/app/robots.ts`
**Time:** 15 min
**Impact:** Crawlability, AI crawler access, sitemap discovery

```ts
import { MetadataRoute } from 'next'
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://peelexcavationservices.netlify.app/sitemap.xml',
  }
}
```

---

### C2. Add sitemap.xml
**File:** Create `src/app/sitemap.ts`
**Time:** 15 min
**Impact:** Google URL discovery, crawl efficiency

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

---

### C3. Add LocalBusiness + FAQPage + Service JSON-LD Schema
**File:** Create `src/components/SchemaMarkup.tsx`, import into `src/app/layout.tsx`
**Time:** 1.5 hours
**Impact:** Rich results eligibility, Google AI Overview, Bing Copilot, local Knowledge Panel

Create `src/components/SchemaMarkup.tsx` as a server component with four JSON-LD `<script>` tags:
1. `HomeAndConstructionBusiness` — includes name, telephone, email, areaServed (Mississauga/Brampton/Caledon), foundingDate, priceRange, openingHoursSpecification
2. `@graph` of 5 `Service` nodes — each linked to business via `provider: { "@id": "...#business" }`
3. `FAQPage` — all 12 FAQ questions with full answer text
4. `WebSite` — name, url, publisher reference

Then add to `src/app/layout.tsx`:
```tsx
import SchemaMarkup from "@/components/SchemaMarkup";
// Inside <html> tag, add:
<head>
  <SchemaMarkup />
</head>
```

**Prerequisites before deploying:**
- Resolve "EST. 2009" vs "15+ Years" inconsistency
- Have a real logo image hosted at a stable URL
- Use `@type: HomeAndConstructionBusiness` (not bare LocalBusiness)

---

### C4. Fix Hero Video LCP
**File:** `src/components/sections/Hero.tsx`
**Time:** 45 min (includes ffmpeg compression)
**Impact:** LCP improvement from >4s to ~2s on mobile — single largest performance win

Step 1 — Extract poster frame:
```bash
ffmpeg -i public/excavation.mp4 -vframes 1 -q:v 5 -vf scale=1920:-2 public/images/hero-poster.jpg
```

Step 2 — Compress to WebM + MP4:
```bash
ffmpeg -i public/excavation.mp4 -c:v libvpx-vp9 -b:v 0 -crf 33 -vf scale=1280:-2 -an public/excavation.webm
ffmpeg -i public/excavation.mp4 -c:v libx264 -crf 28 -preset slow -vf scale=1280:-2 -an public/excavation-compressed.mp4
```

Step 3 — Update `Hero.tsx` video element:
```tsx
<video autoPlay muted loop playsInline preload="none" poster="/images/hero-poster.jpg">
  <source src="/excavation.webm" type="video/webm" />
  <source src="/excavation.mp4" type="video/mp4" />
</video>
```

---

## HIGH — Fix Within 1 Week (Est. 4–5 hours total)

### H1. Add OG Tags, Twitter Card, and Canonical to layout.tsx
**File:** `src/app/layout.tsx`
**Time:** 20 min
**Impact:** Social share previews, canonical URL, SEO score +5–8 pts

Update the `metadata` export:
```ts
export const metadata: Metadata = {
  title: "Peel Excavation Services | Professional Excavation in Peel Region",
  description: "Expert excavation, demolition, foundation digging, and grading services across Mississauga, Brampton, and Caledon. Call (647) 501-9444 for a free quote.",
  alternates: {
    canonical: 'https://peelexcavationservices.netlify.app/',
  },
  openGraph: {
    title: "Peel Excavation Services | Mississauga · Brampton · Caledon",
    description: "Professional excavation, demolition, foundation digging, and grading. Call (647) 501-9444.",
    url: "https://peelexcavationservices.netlify.app/",
    siteName: "Peel Excavation Services",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Peel Excavation Services" }],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peel Excavation Services | Peel Region, Ontario",
    description: "Expert excavation, demolition & grading. Mississauga, Brampton, Caledon. Free quotes.",
    images: ["/images/og-image.jpg"],
  },
};
```

Create `public/images/og-image.jpg` — 1200×630px branded image with logo + "Peel Region's Excavation Specialists" text.

---

### H2. Fix 404 Sub-Pages with Netlify Redirects
**File:** `netlify.toml`
**Time:** 10 min
**Impact:** No broken links from directories/GBP, preserves link equity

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

---

### H3. Remove "use client" from Footer.tsx
**File:** `src/components/layout/Footer.tsx`
**Time:** 5 min
**Impact:** First SSR-rendered content on the page, improves crawlability score

Delete the `"use client"` directive at the top of `Footer.tsx`. The component uses no browser APIs, event handlers, or hooks — it's pure markup.

---

### H4. Convert Services Images to next/image
**File:** `src/components/sections/Services.tsx`
**Time:** 30 min
**Impact:** CLS improvement, automatic WebP/AVIF, lazy loading

Replace bare `<img>` tags with `next/image` `<Image fill>`. The GSAP parallax ref still works — just adjust TypeScript typing for the ref:
```tsx
import Image from "next/image";
// Replace <img ref={imgRef} ...> with:
<Image
  ref={imgRef as React.Ref<HTMLImageElement>}
  src={service.image}
  alt={`${service.name} services in Peel Region, Ontario`}
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover scale-[1.2]"
  loading="lazy"
/>
```

---

### H5. Register a Custom .ca Domain
**Action:** External (not a code change)
**Time:** 15 min + $15/year
**Impact:** Domain authority, brand credibility, citation consistency, GEO score +6–10 pts

Register `peelexcavationservices.ca` at any Canadian registrar (Hover, Namecheap, Google Domains). Point it as the primary custom domain in Netlify (Site Settings → Domain Management). Update canonical, sitemap, schema, and OG URLs to use the custom domain.

This is one of the highest-ROI actions on the list. The `netlify.app` subdomain has zero domain authority. Everything else in this action plan has more impact once built on an owned domain.

---

### H6. Claim and Optimize Google Business Profile
**Action:** External (business.google.com)
**Time:** 1 hour
**Impact:** Local pack rankings (GBP is the #1 local factor), Google AI Overview eligibility

Steps:
1. Go to business.google.com → Add or claim business
2. Set as Service Area Business (hide physical address)
3. Primary category: "Excavation Contractor"
4. Secondary categories: "Demolition Contractor", "Land Clearing Service"
5. Service area: Mississauga, Brampton, Caledon
6. Add all 5 services
7. Upload 10+ project photos
8. Write 750-char keyword-rich description including city names
9. Add phone, website URL, hours
10. Once verified, add GBP profile URL to schema `sameAs` array

---

### H7. Add Security Headers to netlify.toml
**File:** `netlify.toml`
**Time:** 10 min
**Impact:** Security audit pass, minor trust signal

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"

[[headers]]
  for = "/_next/static/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/images/*"
  [headers.values]
    Cache-Control = "public, max-age=2592000"
```

---

## MEDIUM — Fix Within 1 Month (Est. 6–8 hours total)

### M1. Expand About Section to 300+ Words
**File:** `src/components/sections/About.tsx`
**Time:** 1.5 hours (writing + implementation)
**Impact:** E-E-A-T improvement, AI citability, trust signals

Expand `bodyText` (currently 51 words) to include:
- Named founder / operator and their background
- Founding story — why 2009, what the company started doing
- Fleet mention — types of equipment operated
- Regulatory compliance — Ontario Ministry of Labour, liability insurance specifics
- Service area explanation — why Peel Region
- Key differentiator — compact excavators for tight lots, emergency mobilization

Target 150–200 words of actual prose (the GSAP word-by-word animation works with longer text).

---

### M2. Add Client Testimonials Section
**File:** Create `src/components/sections/Testimonials.tsx`, add to `src/app/page.tsx`
**Time:** 2 hours
**Impact:** E-E-A-T, conversion rate, social proof for AI citation

Build a testimonials section with:
- 3–5 real client quotes
- Format: "First Name L., City (e.g., David M., Mississauga)" + project type
- Once you have 3+ Google reviews, add `aggregateRating` to the LocalBusiness schema block

---

### M3. Add Project Narratives to Projects Section
**File:** `src/components/sections/Projects.tsx`
**Time:** 1 hour
**Impact:** E-E-A-T (demonstrates experience), local keyword co-occurrence, AI citability

Each of the 6 project cards needs 2–3 sentences added below the title. Example format:
> "Residential basement excavation on a 40ft lot with clay soil. Completed in 2 days including debris removal and grading. Brampton, ON."

---

### M4. Add prefers-reduced-motion Support
**File:** `src/app/globals.css` + GSAP guard in `About.tsx` and `Services.tsx`
**Time:** 30 min
**Impact:** Accessibility (WCAG 2.1), potential CLS improvement on motion-disabled devices

In `globals.css`:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

In GSAP components, wrap with:
```ts
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  // GSAP animation code
}
```

---

### M5. Deduplicate GSAP Plugin Registration
**File:** Create `src/lib/gsap.ts`
**Time:** 15 min
**Impact:** INP improvement, cleaner hydration

```ts
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
export { gsap, ScrollTrigger };
```

Update `About.tsx` and `Services.tsx` to import from `@/lib/gsap` instead of re-registering.

---

### M6. Compress About Background Video
**File:** `public/videos/about-bg.mp4` (currently 8.3MB)
**Time:** 20 min
**Impact:** Faster About section load on mobile scroll

```bash
ffmpeg -i public/videos/about-bg.mp4 -c:v libvpx-vp9 -b:v 0 -crf 33 -vf scale=1280:-2 -an public/videos/about-bg.webm
ffmpeg -i public/videos/about-bg.mp4 -c:v libx264 -crf 28 -preset slow -vf scale=1280:-2 -an public/videos/about-bg-compressed.mp4
```

Update `About.tsx` to use `<source>` elements with WebM primary.

---

### M7. Create HomeStars Business Profile
**Action:** External (homestars.com)
**Time:** 30 min
**Impact:** Canada's #1 home services directory; feeds Google's local knowledge graph for Ontario contractors

Create a complete HomeStars profile. Even 3–5 early reviews will materially improve GBP local pack positioning. Also create Yelp Canada and BBB profiles for NAP citation consistency.

---

### M8. Create llms.txt
**File:** `public/llms.txt`
**Time:** 15 min
**Impact:** AI crawler welcome signal, Perplexity + ChatGPT indexation

```
# Peel Excavation Services

> Professional excavation, demolition, foundation digging, grading, and land clearing in Peel Region, Ontario, Canada.

Peel Excavation Services is a licensed and insured contractor serving Mississauga, Brampton, and Caledon since 2009.

## Services
- Excavation (site prep, trenching, basement, pool)
- Demolition (structural, concrete, interior strip-out)
- Foundation Digging (basements, footings, waterproofing prep)
- Grading (rough and finish, drainage, slope stabilization)
- Land Clearing (tree removal, brush, lot preparation)

## Service Area
Peel Region, Ontario: Mississauga, Brampton, Caledon.

## Contact
Phone: (647) 501-9444
Email: contracta2172@outlook.com
```

---

### M9. Improve Image Alt Text and Filenames
**Files:** `src/components/sections/Services.tsx`, `src/components/sections/Projects.tsx`
**Time:** 30 min
**Impact:** Image SEO, accessibility, local keyword signals

- Services: Change `alt={service.name}` to `alt={`${service.name} services in ${city}, Ontario`}`
- Projects: Rename `IMG_8778.JPG` → `residential-basement-excavation-mississauga.jpg` etc.
- Add descriptive alt text to each project image referencing the service type and city

---

## LOW — Backlog

### L1. Register branded email address
Register `info@peelexcavationservices.ca`. Update Contact section, API route, Footer, and all schema `email` fields.

### L2. Remove unused npm packages
```bash
npm uninstall three @react-three/fiber @react-three/drei @splinetool/react-spline @splinetool/runtime
```
Re-install when Phase 4 (3D layer) begins.

### L3. Add IndexNow protocol
Generate a key at indexnow.org. Drop the `.txt` key file in `public/`. Add a Netlify deploy hook to auto-ping Bing/Yandex on deploy.

### L4. Move large videos to CDN
Per `CLAUDE.md`'s own instructions, large video assets should not be committed to git. Move `public/excavation.mp4` and `public/videos/about-bg.mp4` to Cloudflare R2 or Vercel Blob. Update video `src` attributes to CDN URLs.

### L5. FAQ anchor IDs for deep linking
Add `id` attributes to each FAQ item (e.g., `id="faq-how-long-does-excavation-take"`). This creates citable, linkable URLs (`/#faq-how-long-does-excavation-take`) that AI platforms prefer over single-page root URLs.

### L6. Add ON1Call hyperlink in FAQ
The FAQ answer mentions `on1call.ca` by name but does not link to it. Adding `<a href="https://on1call.ca">on1call.ca</a>` demonstrates topical authority with a relevant government resource.

---

## Expected Score Improvements by Phase

| After completing... | Est. Score |
|--------------------|------------|
| Current state | 39/100 |
| All CRITICAL items | 52/100 |
| + All HIGH items | 64/100 |
| + All MEDIUM items | 74/100 |
| + Custom domain + GBP + reviews (ongoing) | 80+/100 |

---

## Architecture Recommendation (Phase 5+)

The current single-page architecture is the binding constraint on long-term local SEO performance. After completing the above fixes, migrate to a multi-page structure:

```
/                           (homepage — current)
/services/excavation/       (keyword: excavation Mississauga/Brampton/Caledon)
/services/demolition/
/services/foundation-digging/
/services/grading/
/services/land-clearing/
/mississauga/               (city landing page)
/brampton/
/caledon/
/blog/                      (local content hub)
/blog/how-to-prepare-for-excavation/
/blog/foundation-digging-guide-ontario/
```

Each location page needs unique content referencing that specific city, neighborhood-level detail, a local testimonial if available, and its own LocalBusiness schema instance with the city in `addressLocality`.

This architecture alone could triple organic traffic within 6–12 months of publishing.
