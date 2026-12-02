# ELtechies Website & SEO Audit Report

**Date:** 30 November 2026  
**Website:** https://www.eltechies.com / https://eltechies.com  
**Scope:** Audit only — no code was modified during this audit.  
**Source of evidence:** Local codebase inspection + live HTTP/HTML checks against the production site.

**Bottom line:** The site is a clean, small Next.js marketing site with solid UX bones — but it is **not yet built to win commercial Google enquiries**. Biggest blockers: expired `www` SSL, no sitemap/robots, an ~8MB hero/OG image, no service landing pages, no analytics, and content that underplays hire-intent keywords.

---

## Business context (as provided)

ELtechies provides software development services to startups, entrepreneurs, and established businesses.

**Target markets:** India, United States, United Kingdom, Canada, Australia, and other international markets.

**Priority services:**

1. Custom Software Development  
2. Web Application Development  
3. Mobile App Development  
4. SaaS Development  
5. AI Development  
6. Cloud & DevOps  
7. MVP Development  

**Business objective:** Generate qualified leads and software development enquiries through organic Google search and LinkedIn — relevant visitors who may hire a software development company, not random traffic.

---

## 1. Existing website architecture

| Layer | What exists |
| --- | --- |
| Framework | **Next.js 16.3.0** (App Router) + **React 19.2.8** + **TypeScript** |
| Styling | **Tailwind CSS v4** (`@tailwindcss/postcss`) |
| Icons | `lucide-react` only (lean dependency set — good) |
| Hosting | **Vercel** (`server: Vercel`, `x-nextjs-prerender: 1`) |
| Domain config in code | `https://eltechies.com` in `src/content/site.ts` |
| Content source of truth | Almost all copy lives in **`src/content/site.ts`** |
| Forms | Browser → **FormSubmit.co** (`src/lib/formsubmit.ts`); optional API proxy at `src/app/api/contact/route.ts` |
| Git remote | `https://github.com/eltechies-11/website.git` |

### Routing (file-based App Router under `src/app/`)

| Route file | URL | Rendering |
| --- | --- | --- |
| `src/app/page.tsx` | `/` | Static / prerendered (server components + some client islands) |
| `src/app/portfolio/page.tsx` | `/portfolio` | Same |
| `src/app/careers/page.tsx` | `/careers` | Same |
| `src/app/api/contact/route.ts` | `/api/contact` | Server API route |
| *(none)* | `/robots.txt`, `/sitemap.xml`, `/blog`, `/services`, etc. | **404** |

### Metadata

- Central defaults in `src/app/layout.tsx` (`metadata` + `metadataBase`).
- Portfolio and Careers override title/description/canonical in their page files.
- Root layout sets `robots: { index: true, follow: true }`.
- Fonts: Plus Jakarta Sans + JetBrains Mono via `next/font/google` with `display: "swap"`.

### Layouts / reusable UI

Shared chrome is composed per page (Header + Footer + SiteAtmosphere), not a nested section layout. Reusable pieces include:

- `Header`, `Footer`, `Hero`, `Services`, `Portfolio`, `Testimonials`, `About`, `Approach`, `Process`, `CTA`, `Connect`, `InquiryForm`, `BrandLogo`
- UI helpers: `ui/Button`, `ui/Container`, `ui/Reveal`, `ui/SectionHeading`
- Theme: `ThemeProvider`, `ThemeToggle`, `lib/theme-script.ts`

**Plain-language summary:** This is a one-page brochure homepage plus two extra pages (portfolio, careers). There is no blog CMS and no dedicated service pages. Most text is edited in one content file (`src/content/site.ts`).

### Key config files

- `package.json` — Next 16.3, React 19, Tailwind 4, Lucide  
- `next.config.ts` — turbopack root + allowedDevOrigins for tunnels; no image format/CDN customizations  
- `.env.example` — `SALES_EMAIL`, `CAREER_EMAIL`, `NEXT_PUBLIC_SITE_URL=https://eltechies.com`  
- `README.md` — documents Vercel + GoDaddy DNS hosting path and FormSubmit activation  

---

## 2. Complete list of existing URLs and pages

### Indexed marketing URLs (intended)

| URL | Purpose | Live status (apex) |
| --- | --- | --- |
| `https://eltechies.com/` | Homepage (multi-section) | 200, ~166 KB HTML |
| `https://eltechies.com/portfolio` | Full portfolio | 200 |
| `https://eltechies.com/careers` | Careers + BDE apply form | 200 |

### Homepage in-page anchors (not separate pages)

- `/#home`
- `/#services`
- `/#work`
- `/#testimonials`
- `/#about`
- `/#approach`
- `/#process`
- `/#contact`

### Confirmed missing / 404

- `/robots.txt`
- `/sitemap.xml`
- `/blog`
- `/services`
- `/about` (as a standalone page)

### Host variants

- Apex `eltechies.com` → HTTPS works; SSL valid until **10 Jan 2027**
- `www.eltechies.com` → intended **307 → apex**, but **SSL cert expired 10 Nov 2026** (critical; see section 3)
- HTTP → HTTPS 308 redirect works for both hosts

---

## 3. Technical SEO findings

### Critical

#### 3.1 `www` SSL certificate is expired

- **Problem:** Certificate for `CN=www.eltechies.com` expired **10 November 2026**. Browsers and crawlers hit certificate errors before they can follow the 307 redirect to the apex domain.
- **Why it matters:** Users typing `www` see a security warning; Google may treat `www` as unhealthy or inconsistently crawlable.
- **Severity:** Critical
- **Where:** External (Vercel / domain SSL), not a code bug
- **Evidence:** `openssl` showed `notAfter=Nov 10 12:01:19 2026 GMT` for www; apex cert valid until Jan 10 2027. With SSL verification ignored, www returns `307 Location: https://eltechies.com/`.
- **Recommended solution:** Renew/reissue SSL for `www` in Vercel Domains; keep a single preferred host (`eltechies.com` matches code). Confirm Search Console covers both host variants and preferred host is consistent.
- **Implementation:** External configuration

#### 3.2 No `robots.txt`

- **Problem:** `https://eltechies.com/robots.txt` returns **404 HTML** (Next.js not-found page). There is no `src/app/robots.ts` and no `public/robots.txt`.
- **Why it matters:** No crawl guidance and no sitemap pointer for Google.
- **Severity:** Critical
- **Where:** Missing `src/app/robots.ts` (recommended for Next App Router)
- **Recommended solution:** Add `robots.ts` allowing crawl of public pages and pointing to the sitemap URL.
- **Implementation:** Code changes

#### 3.3 No XML sitemap

- **Problem:** `/sitemap.xml` is **404**. No `src/app/sitemap.ts`.
- **Why it matters:** Even with only 3 URLs, a sitemap matters for Search Console submission and becomes essential as service pages are added.
- **Severity:** Critical
- **Where:** Missing `src/app/sitemap.ts`
- **Recommended solution:** Generate sitemap for `/`, `/portfolio`, `/careers`, then future service/blog URLs. Submit in Google Search Console.
- **Implementation:** Code + external Search Console configuration

#### 3.4 Conflicting robots signals on 404 pages

- **Problem:** 404 HTML includes both `noindex` (Next.js default for not-found) and inherited `index, follow` from root layout metadata.
- **Why it matters:** Messy crawl signals on error URLs.
- **Severity:** Medium (becomes higher if soft-404 URLs get indexed)
- **Where:** `src/app/layout.tsx` metadata applied to the not-found shell
- **Recommended solution:** Add a dedicated `not-found.tsx` with clean noindex-only metadata.
- **Implementation:** Code changes

### High

#### 3.5 Host consistency depends on SSL / redirect health

- **Problem:** Code and canonicals prefer **non-www** (`siteConfig.url = https://eltechies.com`). The www→apex redirect exists when SSL is ignored, but broken www SSL undermines that path.
- **Why it matters:** Duplicate/host-split risk in Search Console and inconsistent crawl access.
- **Severity:** High
- **Where:** Vercel Domains + `src/content/site.ts` + `src/app/layout.tsx`
- **Recommended solution:** Fix SSL; keep apex primary; ensure www always 301/308 to apex.
- **Implementation:** External configuration + verify code canonicals

#### 3.6 Canonicals on real pages look correct

Live confirmed:

- Home → `https://eltechies.com`
- Portfolio → `https://eltechies.com/portfolio`
- Careers → `https://eltechies.com/careers`
- Robots on real pages: `index, follow`

**No accidental noindex on primary pages** — confirmed.

#### 3.7 HTTPS for apex is fine

- `Strict-Transport-Security` present
- HTTP upgrades correctly to HTTPS

### Medium / Low

#### 3.8 No hreflang

- Acceptable for an English-only site (see section 7).

#### 3.9 Internal linking

- Mostly hash links + `/portfolio` + `/careers`.
- Service cards are **not links** — weak crawl paths for future service URLs.

#### 3.10 Dead code

- `src/components/Contact.tsx` is unused; live contact UI is `Connect.tsx`.

---

## 4. On-page SEO findings

### Homepage `/`

| Element | Current | Assessment |
| --- | --- | --- |
| Title | `ELtechies \| Web, Mobile & Custom Software` (41 chars) | Brand-led; weak vs commercial queries like “custom software development company” |
| Meta description | Positions as “IT startup…” (159 chars) | Readable but soft commercially; “startup” can reduce hire-intent trust |
| H1 | `Software built carefully for the way you work.` | Clear UX line; **not** search-aligned for company/service intent |
| H2s | Services, portfolio, testimonials, about, approach, process, CTA, contact | Structure OK |
| H3s | ~22; process steps **duplicated** in HTML (mobile + desktop lists both in DOM) | Duplicate headings for crawlers |
| Images | Hero/logo alts present; portfolio alts good | Hero performance is the issue, not alt text |
| Internal links | Nav + CTAs to contact/portfolio | No deep service silos |

**Keywords in `layout.tsx`:** generic (`web development`, `IT startup`) — low commercial value; Google largely ignores meta keywords anyway.

**Live homepage heading counts:** 1× H1, 8× H2, 22× H3.

### `/portfolio`

- Title: `Portfolio | ELtechies` — thin
- Description: browsing instruction, not commercial (“hire us / apps we built for clients”)
- **No `<h1>`** — page title is an `<h2>` via `SectionHeading`
- Content largely duplicated with the homepage portfolio section → cannibalization risk once rankings start

### `/careers`

- Title/description OK for careers intent
- **No `<h1>`** — “Careers at ELtechies” is `<h2>`
- Useful for hiring, not for software-lead SEO

### Structured data

- **None** found (`application/ld+json` absent on live HTML).

**Recommended structured data (fact-based only):**

- `Organization`
- `WebSite`
- `Service` (per future service page)
- `BreadcrumbList`
- Optional `ContactPoint`
- `Article` later for blog posts

**Do not** use `LocalBusiness` with invented NAP. City is Ahmedabad only — Organization with `address` / `areaServed` is safer than fake LocalBusiness richness.

**Do not** mark up Review / AggregateRating from unverifiable testimonials.

**Do not invent:** addresses beyond what is in the codebase, ratings, awards, or review counts.

---

## 5. Content quality findings

### What the site communicates well

- Builds web, mobile, custom software, cloud/DevOps, AI/ML
- Process and communication style (clarity, iteration)
- Real portfolio apps with store/website links (strong asset)

### Gaps vs business goals / priority services

| Priority service | On site today | Gap |
| --- | --- | --- |
| Custom Software Development | Short card only | No landing page / commercial depth |
| Web Application Development | “Web Development” card | Same |
| Mobile App Development | “App Development” card | Same |
| SaaS Development | **Missing** | Not in `siteConfig.services` |
| AI Development | “AI / ML Solutions” card | Thin |
| Cloud & DevOps | Card only | Thin |
| MVP Development | **Missing** | Not listed |

### Positioning issues

- Repeated “IT startup / new IT startup” framing undercuts “hire a development company” intent.
- Differentiation is generic (clear engineering, transparent communication) — competitors say the same.
- Ideal customer is vague (“teams”, “startups and growing teams”) — not decision-maker / problem specific enough.
- **No FAQs**, privacy/terms, tech stack proof, engagement models, or timelines.
- **No LinkedIn** or social proof links despite LinkedIn being a stated lead channel.
- Homepage portfolio vs `/portfolio` nearly identical → thin duplication.

### Testimonials risk (important)

In `src/content/site.ts`, testimonials cite:

- Ananya Mehta — Northline Logistics
- Daniel Okonkwo — Haven Care Clinics
- Priya Shah — Ledgerly Finance
- Marcus Ellison — Orbit Retail Group

**None of these companies appear in the portfolio projects.** If these are not real, they harm trust and E-E-A-T and can backfire commercially.

**Recommendation:** Keep only verifiable quotes, or remove the section until real testimonials exist. Do not invent replacements.

### Search-term readiness

The site does **not** adequately target commercial head terms such as:

- Custom Software Development Company
- Web Application Development Company
- Mobile App Development Company
- SaaS Development Company
- AI Development Company
- MVP Development Company
- Cloud and DevOps Services

Ranking for “X development company” requires dedicated, useful service pages — not keyword stuffing on the homepage H1.

### Keyword cannibalization / thin content risks

- Homepage services section vs future service pages (if pages are thin copies of cards)
- Homepage portfolio block vs `/portfolio`
- Process section renders duplicate H3 text for mobile and desktop layouts in the same HTML document

---

## 6. Performance and mobile optimization findings

**Note:** No fabricated Google PageSpeed or Lighthouse scores. Findings are from code + asset inspection + live response headers.

### Evidence-based Core Web Vitals risks

| Issue | Evidence | CWV risk |
| --- | --- | --- |
| Hero dark banner **~8.05 MB PNG** (`hero-banner-4k.png`, 3840×2560) served with `priority` + **`unoptimized`** | `src/components/Hero.tsx`; live `Content-Length: 8050256` | **LCP — Critical** |
| Light hero also large (~1.4 MB) + also `unoptimized` | same | LCP |
| Logo marks ~350–380 KB each, `unoptimized` | `src/components/BrandLogo.tsx` | LCP / weight |
| OG/Twitter image = same 8 MB PNG; declared size 1024×408 ≠ real dims | `src/app/layout.tsx` + live OG tags | Social previews, crawl waste |
| ~**37 MB** under `public/images`; several hero/logo duplicates **not referenced in `src`** | filesystem | Deploy bloat |
| Homepage HTML ~**166 KB** | live | Parse/weight; not catastrophic alone |
| Portfolio images use Next `/_next/image` | good | Better than hero |
| Fonts via `next/font` + `display: swap` | `layout.tsx` | Good |
| Dependencies lean | `package.json` | Good for JS weight |
| `Reveal` opacity/transform + atmosphere blurs/animations | `Reveal.tsx`, `SiteAtmosphere.tsx` | Minor CLS/INP/GPU; reduced-motion handled |
| Process double-render (mobile + desktop) | `Process.tsx` | Extra DOM |
| Responsive layout patterns | containers, mobile nav | Mobile-friendly structurally |

### Unused / duplicate heavy assets in `public/images` (not referenced in `src`)

- `hero-banner.png` (~7.7 MB)
- `hero-banner-hd.png` (~7.7 MB)
- `hero-banner-v2.png` (~7.7 MB)
- `hero-banner-light-source.png`
- `hero-banner-light-upscaled.png` (~2.1 MB)
- `logo.png`, `logo-v2.png`

### Mobile

- Viewport `device-width` set
- Header has mobile menu
- Forms stack on small screens
- Design appears mobile-ready structurally
- Mobile performance will still suffer from the hero PNG

---

## 7. International SEO findings

| Check | Finding |
| --- | --- |
| Language | `lang="en"` — correct for India + English-speaking markets |
| Hreflang | None — **not needed** for a single-language site |
| Locale | `og:locale: en_US` — fine |
| Geo signals | Ahmedabad + `+91` phones; English copy for global buyers |
| Country landing pages | None — **do not create** US/UK/CA/AU clone pages |

### Practical international SEO strategy

1. Keep **one English website**.
2. Build strong commercial service pages.
3. Use Organization schema with India base + `areaServed` for target countries **only if factually true**.
4. Do not create duplicate country landing pages merely to target locations.
5. Use LinkedIn and outreach for geo-specific lead gen; do not rely on thin geo pages for SEO.
6. Currency localization is not required until packaged public pricing exists.

---

## 8. Conversion and UX findings

### Strengths

- Clear primary CTA (“Let’s Talk”) in header and hero
- Contact form + email + call + WhatsApp
- Portfolio with live product links is persuasive for capability
- Careers enquiry path is clear
- Skip-to-content link and focus styles present

### Weaknesses

| Issue | Severity | Notes |
| --- | --- | --- |
| Hero H1 is craft-focused, not “we are a software development company you can hire” | High | 5-second clarity for buyers is only partial |
| Service cards are non-clickable dead ends | High | Misses intent → enquiry path |
| Sales form fields: name, email, company, message only | Medium | No phone, service interest, budget/timeline → weaker qualification |
| No thank-you page / conversion event | High (for measurement) | Form success is in-form only |
| Trust: testimonials may be unverifiable; no client logos, metrics, or case outcomes | High | |
| “IT startup” copy | Medium | Softens commercial confidence |
| FormSubmit reliability / activation | Medium | Known flaky activation path in README; third-party dependency |
| No privacy notice near form | Medium | Especially for international enquiries |
| Contact process is simple | — | Good baseline |

### Mobile enquiry

WhatsApp links help India and international mobile users — keep them.

### Form technical notes

- Sales submissions go client-side to FormSubmit (`src/lib/formsubmit.ts`)
- Careers support resume upload (PDF/DOC/DOCX, max 2 MB)
- Optional FormSubmit hash IDs via env vars if activation loops occur
- API route `src/app/api/contact/route.ts` exists but browser-side submit is preferred for Vercel

---

## 9. Analytics and tracking findings

| Tool | In codebase? |
| --- | --- |
| Google Analytics 4 | **No** |
| Google Tag Manager | **No** |
| Conversion events | **No** (`InquiryForm` has no `gtag` / `dataLayer`) |
| Google Search Console | Stated as set up by owner — not visible in code |

### Recommended cleanest GA4 implementation

1. Prefer **Google Tag Manager** container in `src/app/layout.tsx` (one snippet).
2. Configure GA4 inside GTM.
3. Fire events:
   - `generate_lead` on successful sales form submit
   - `apply_career` on successful careers submit
   - outbound WhatsApp / click-to-call
   - portfolio outbound clicks
4. Optional later: LinkedIn Insight Tag via GTM.

### Configuration required from the business owner (do not invent)

- GA4 Measurement ID (`G-XXXXXXXX`)
- Optional GTM Container ID (`GTM-XXXX`)
- Confirmation of primary domain for tagging (`eltechies.com`)
- Whether LinkedIn Insight Tag is desired (partner ID)
- Confirmation that FormSubmit is activated for the production domain

---

## 10. Missing website pages

Commercially important gaps:

1. `/services` hub (optional but useful)
2. `/services/custom-software-development`
3. `/services/web-application-development`
4. `/services/mobile-app-development`
5. `/services/saas-development`
6. `/services/ai-development`
7. `/services/cloud-devops`
8. `/services/mvp-development`
9. Deeper case studies (e.g. `/portfolio/racquet-heroes`) — after outcome facts exist
10. `/about` standalone (optional; currently a homepage section)
11. Blog index + articles (Phase 5 — only after service pages exist)
12. `/privacy` (and maybe `/terms`) for form/compliance trust
13. `/robots.txt` + `/sitemap.xml` (technical, not marketing)

---

## 11. Recommended website architecture

Keep the current stack and visual identity. Expand information architecture like this:

```text
/                                 → Brand + commercial positioning + proof + CTA
/services                         → Hub linking all services
/services/[service]               → One commercial landing page each
/portfolio                        → Index of work
/portfolio/[project]              → Case studies (when facts exist)
/about                            → Optional deeper about / team (real only)
/careers                          → Keep
/blog                             → Later: problem/solution content → services
/contact                          → Optional dedicated page (or keep /#contact)
/privacy
/robots.txt + /sitemap.xml
```

### Internal linking rule

Homepage service cards → service pages → related portfolio → contact CTA.

Blog posts should link to **one primary service page** to avoid cannibalization.

### Content ownership

Continue using `src/content/site.ts` (or split into `content/services/*.ts`) so copy can be edited without hunting through components.

---

## 12. Prioritized SEO improvement plan

### Problem register

| # | Problem | Severity | Path / URL | Solution | Code vs config |
| --- | --- | --- | --- | --- | --- |
| 1 | www SSL expired | Critical | `www.eltechies.com` | Reissue SSL; verify 308→apex | Config |
| 2 | No robots.txt | Critical | missing `robots.ts` | Add App Router robots | Code |
| 3 | No sitemap | Critical | missing `sitemap.ts` | Add + submit in GSC | Code + config |
| 4 | ~8MB hero/OG image, unoptimized | Critical | `Hero.tsx`, `public/images/hero-banner-4k.png` | Compress to WebP/AVIF, responsive sizes, enable Next Image optimization; separate ~1200px OG image | Code + assets |
| 5 | No commercial service pages | High | N/A | Build 7 service landers | Code + content |
| 6 | Homepage under-sells hire intent | High | `site.ts`, `Hero.tsx` | Rewrite title/H1/support for company + outcomes without stuffing | Code/content |
| 7 | No schema | High | `layout.tsx` / pages | Organization + WebSite; Service on landers | Code |
| 8 | Missing H1 on portfolio/careers | High | `SectionHeading` / pages | Add true H1 per page | Code |
| 9 | Unverifiable testimonials | High | `site.ts` testimonials | Verify or remove | Content |
| 10 | No GA4 / conversion events | High | layout + `InquiryForm` | GTM + GA4 + lead events | Code + owner IDs |
| 11 | SaaS + MVP absent | High | `site.ts` services | Add services + pages | Content/code |
| 12 | Thin portfolio meta + duplicate block | Medium | portfolio page + home | Differentiate titles/intros; homepage teaser → full page | Code |
| 13 | Duplicate process headings in DOM | Medium | `Process.tsx` | One semantic list; CSS for layout | Code |
| 14 | Form weak qualification | Medium | `InquiryForm` | Add phone/service interest (optional budget) | Code |
| 15 | Unused ~30MB image variants | Medium | `public/images/*` | Remove unused assets from deploy | Code/assets |
| 16 | No privacy page | Medium | missing | Add privacy + form link | Code/content |
| 17 | No LinkedIn on site | Medium | Footer/Connect | Add company LinkedIn URL when ready | Content |
| 18 | 404 metadata conflict | Medium | layout / not-found | Clean noindex not-found | Code |
| 19 | Dead `Contact.tsx` | Low | components | Remove or wire deliberately later | Code |
| 20 | Meta keywords noise | Low | `layout.tsx` | Can drop; focus on titles/content | Code |

### Competitor and market positioning (no fabricated SERP claims)

**Types of competitors to study:**

- Mid-size product engineering / custom software firms serving startups and SMBs
- Specialized MVP and SaaS development agencies (India-export and Western product studios)
- Strong mobile app development company sites with clear case studies

**What strong software development websites typically do better:**

- Dedicated service pages with clear ICP, process, tech, FAQs, and CTA
- Case studies with problem → solution → outcome
- Strong proof (logos, metrics, named clients only when real)
- Obvious “hire us” framing within five seconds

**What the ELtechies homepage should communicate:**

1. Who you help
2. What you build
3. Proof you’ve shipped
4. Why you’re safer than a random freelancing shop
5. One primary CTA

**Commercially important pages first:**

1. Custom Software Development  
2. Web Application Development  
3. Mobile App Development  
4. MVP Development  
5. SaaS Development  
6. Then AI Development and Cloud & DevOps  

**Differentiation opportunity based on real assets:**

Shipped consumer/mobile products with public store listings (Racquet Heroes, Intrsting, Soothify, Inspire IDP). Most generic agency sites lack live apps. Lean into that — honestly, without inventing outcomes.

**Missing trust signals today:**

- Verified testimonials / logos
- Case study outcomes
- Engagement model clarity
- Privacy policy
- Schema Organization entity clarity
- Analytics-proven conversion path

---

## Implementation roadmap

### Phase 1 — Critical technical SEO fixes

- Fix www SSL
- Add `robots.ts` + `sitemap.ts`
- Compress/replace hero + OG images
- Enable optimized images (remove unnecessary `unoptimized`)
- Clean not-found metadata
- Remove unused heavy assets
- Confirm apex as canonical host in Google Search Console

### Phase 2 — Homepage optimization

- Commercial title/description
- Clearer hire-intent H1/support
- Service cards link to future pages
- Tighten about positioning (less “new startup,” more capable partner)
- Verify or remove testimonials
- Stronger CTAs
- Privacy link

### Phase 3 — Service landing pages

- Seven priority service pages + optional hub
- Service schema
- FAQs
- Internal links
- Sitemap update
- Add SaaS + MVP to the service model (if accurately sold)

### Phase 4 — Portfolio and case studies

- Differentiate portfolio SEO
- Optional project pages with **real** outcomes only
- Link from services

### Phase 5 — Blog and content strategy

- Only after service pages exist
- Topics that map to buyer questions → one primary service
- No thin AI spam posts

### Phase 6 — Analytics and conversion optimization

- GTM + GA4
- Form lead events
- Optional thank-you state/page
- Form field upgrades
- LinkedIn tag if desired
- WhatsApp click tracking

---

## Information required from business owner before implementation

1. Approval to start, and which phase to start with (recommended: **Phase 1**).
2. Confirm primary domain: **`eltechies.com`** (matches code) vs www.
3. Confirm testimonials are real **or** authorize removal/replacement with verified quotes only.
4. Confirm SaaS + MVP are services actually sold (for copy accuracy).
5. GA4 / optional GTM / LinkedIn IDs when ready for Phase 6.
6. Any real company facts allowed in schema (legal name, founding year, full address) — only what is true.
7. Company LinkedIn URL if it should appear in footer/schema.

---

## Important restrictions observed during audit

This audit did **not**:

- Modify any files
- Rewrite components
- Install packages
- Change routing or design
- Invent business information, testimonials, ratings, or awards
- Claim live Google rankings or Lighthouse scores that were not measured

Future implementation should preserve the existing visual identity and functional behavior unless explicitly approved otherwise.

---

## Appendix A — Current live metadata snapshot (apex)

### Homepage

- Title: `ELtechies | Web, Mobile & Custom Software`
- Description: `ELtechies is an IT startup that designs and builds web applications, mobile apps, and custom software for teams that need clear thinking and reliable delivery.`
- Canonical: `https://eltechies.com`
- Robots: `index, follow`
- OG image: `https://eltechies.com/images/hero-banner-4k.png` (~8 MB)
- Structured data: none
- Analytics: none

### Portfolio

- Title: `Portfolio | ELtechies`
- Description: `Browse live apps and websites we've built—open any project for the website or store listing.`
- Canonical: `https://eltechies.com/portfolio`
- H1: missing (uses H2)

### Careers

- Title: `Careers | ELtechies`
- Description: `Browse open roles and apply with your resume. We're transparent about how each role works—including pay model and expectations.`
- Canonical: `https://eltechies.com/careers`
- H1: missing (uses H2)

---

## Appendix B — Key source files inspected

- `package.json`
- `next.config.ts`
- `.env.example`
- `README.md`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/portfolio/page.tsx`
- `src/app/careers/page.tsx`
- `src/app/api/contact/route.ts`
- `src/app/globals.css`
- `src/content/site.ts`
- `src/components/*` (Hero, Header, Footer, Services, Portfolio, Testimonials, About, Approach, Process, CTA, Connect, Contact, InquiryForm, BrandLogo, CareersPageContent, Reveal, etc.)
- `src/lib/formsubmit.ts`
- `public/images/*`

---

*End of audit report.*
