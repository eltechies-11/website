# ELtechies Phase 3A — Website Architecture Audit

**Date:** 2 December 2026  
**Mode:** Read-only audit (no source code changes)  
**Repository path inspected:** `/Users/mahrshiyoganandi/Documents/ELtechies/website`  
**Working branch observed:** `phase-2/homepage-seo` (Phase 2 homepage SEO work present locally)  
**Stack confirmed:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4

### Scope of this document

This report prepares Phase 3 service-page architecture. It does **not** implement pages, change routing, edit SEO config, or alter dependencies.

**Legend used below**

- **Finding** — confirmed from repository inspection  
- **Recommendation** — suggested approach for later implementation  
- **Business confirmation needed** — requires owner input before build

---

## Executive summary

ELtechies currently has a **small App Router marketing site** with three public content pages (`/`, `/portfolio`, `/careers`) plus a contact API route. There is **no** `/services` hub and **no** `/services/[slug]` routes in the codebase or on production (live `/services` returns 404).

Service marketing exists only as a **homepage section** (`/#services`) driven by `src/content/site.ts` and rendered by `src/components/Services.tsx`. Those cards currently link to `/#contact`, not to dedicated service URLs.

Phase 1 technical SEO foundations are present (`robots.ts`, `sitemap.ts`, apex canonicals). Phase 2 homepage SEO work adds stronger commercial metadata, FAQ, Organization/WebSite JSON-LD, and seven homepage services—but still no service landing pages.

**Architecture implication:** The proposed `/services…` tree is greenfield. The project already has reusable chrome (Header/Footer/SiteAtmosphere), section primitives (`SectionHeading`, `Container`, `Reveal`, `Button`), FAQ and CTA/enquiry patterns that can be extended without changing frameworks.

**Key constraint for later content:** describe ELtechies as a founding team plus a tested specialist network engaged per project—not a large permanent in-house team.

---

## Existing route inventory

### Confirmed findings

| Route | Source | Type | Notes |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | Static marketing homepage | Hero, services, portfolio teaser, about, approach, process, FAQ, CTA, contact |
| `/portfolio` | `src/app/portfolio/page.tsx` | Static page | Reuses `Portfolio` standalone + `CTA` |
| `/careers` | `src/app/careers/page.tsx` | Static page | `CareersPageContent` + apply form |
| `/api/contact` | `src/app/api/contact/route.ts` | API | FormSubmit proxy; not for indexing |
| `/robots.txt` | `src/app/robots.ts` | Metadata route | Allow `/`, disallow `/api/` |
| `/sitemap.xml` | `src/app/sitemap.ts` | Metadata route | Lists `/`, `/portfolio`, `/careers` only |
| `/_not-found` | `src/app/not-found.tsx` | 404 UI | `noindex` metadata |

**Homepage in-page anchors (not separate routes):**

- `/#home`, `/#services`, `/#work`, `/#about`, `/#approach`, `/#process`, `/#faq`, `/#contact`  
  (wired via `src/content/site.ts` nav + section `id`s in components)

**Absent routes (confirmed):**

- No `src/app/services/` directory  
- No dynamic `[slug]` service routes  
- Live check: `https://eltechies.com/services` → **404**  
- Live check: `https://eltechies.com/services/custom-software-development` → **404**

**Standalone about/contact pages:** do not exist. About and contact are homepage sections only (`About.tsx`, `Connect.tsx`).

---

## Existing service-related content

### Confirmed findings

Central config: `src/content/site.ts` → `services` array (7 items):

| `id` | Title on homepage |
| --- | --- |
| `custom-software` | Custom Software Development |
| `web-application` | Web Application Development |
| `mobile-app` | Mobile App Development |
| `saas` | SaaS Development |
| `ai` | AI Development |
| `cloud-devops` | Cloud & DevOps |
| `mvp` | MVP Development |

Renderer: `src/components/Services.tsx`

- Cards are links to **`/#contact`** with accessible labels (`Discuss {title} with ELtechies`)
- One-sentence descriptions only (overview, not commercial landing depth)
- Mobile copy mentions “iOS and Android” but does **not** currently spell out Native Android, Native iOS, Flutter, React Native in `site.ts`

**Not present in homepage services config (but listed in Phase 3 business capabilities):**

- Dedicated development teams  
- Software maintenance and support  
- QA / software testing  
- UI/UX design  
- Desktop application development  

These appear nowhere as dedicated pages or service cards in `src/`.

FAQ (`src/content/site.ts` → `faq`, rendered by `src/components/Faq.tsx`) mentions SaaS/MVP and general project types at homepage level only.

---

## Reusable components

### Confirmed findings

**Page chrome / atmosphere**

| Component | Path | Reuse potential for service pages |
| --- | --- | --- |
| Header | `src/components/Header.tsx` | High — already used on portfolio/careers |
| Footer | `src/components/Footer.tsx` | High |
| SiteAtmosphere | `src/components/SiteAtmosphere.tsx` | High |
| BrandLogo / ThemeToggle / ThemeProvider | `src/components/*` | High |

**Section / UI primitives**

| Component | Path | Notes |
| --- | --- | --- |
| `Container` | `src/components/ui/Container.tsx` | Layout width wrapper |
| `SectionHeading` | `src/components/ui/SectionHeading.tsx` | Eyebrow + H2 + description |
| `Reveal` | `src/components/ui/Reveal.tsx` | Scroll reveal (client) |
| `Button` | `src/components/ui/Button.tsx` | Primary/secondary CTAs |

**Marketing sections**

| Component | Path | Notes |
| --- | --- | --- |
| Hero | `src/components/Hero.tsx` | Homepage-specific |
| Services | `src/components/Services.tsx` | Homepage grid; good pattern for hub cards |
| Portfolio | `src/components/Portfolio.tsx` | Homepage + standalone via `standalone` prop |
| About / Approach / Process | respective files | Homepage narrative |
| Faq | `src/components/Faq.tsx` | Driven by `siteConfig.faq`; **homepage-coupled** today |
| CTA | `src/components/CTA.tsx` | Mid-page enquiry panel |
| Connect | `src/components/Connect.tsx` | Live contact section + `InquiryForm` |
| Contact | `src/components/Contact.tsx` | Alternate contact layout — **unused** by `page.tsx` |
| InquiryForm | `src/components/InquiryForm.tsx` | Sales/career forms |
| JsonLd | `src/components/JsonLd.tsx` | Sitewide Organization + WebSite |

**Layout pattern for secondary pages (confirmed):**

Portfolio/careers manually compose:

`skip link → SiteAtmosphere → Header → main → Footer`

There is **no** nested `src/app/(marketing)/layout.tsx` shared shell. Service pages would likely follow the same composition pattern unless a shared marketing layout is introduced later.

**Styling conventions (confirmed):**

- Global tokens/utilities: `src/app/globals.css` (navy/cyan theme, light/dark, section padding, animations)
- Fonts via `next/font` in `src/app/layout.tsx` (Plus Jakarta Sans, JetBrains Mono)
- Responsive grids already used (`sm:`, `lg:` breakpoints) in Services/Portfolio/Process
- Dark default + light theme toggle supported

---

## Current SEO implementation

### Confirmed findings

**Root metadata** — `src/app/layout.tsx`

- `metadataBase`: `https://eltechies.com` (`siteConfig.url`)
- Default title: `siteConfig.seoTitle`  
  (`ELtechies | Custom Software, Web & Mobile App Development`)
- Title template: `%s | ELtechies`
- Description: `siteConfig.description`
- Canonical default: `/` (homepage)
- Open Graph + Twitter configured with shared OG image `/images/og-default.jpg` (1200×630)
- `robots: { index: true, follow: true }` on normal pages

**Per-page metadata overrides**

| Page | File | Canonical | Title |
| --- | --- | --- | --- |
| Portfolio | `src/app/portfolio/page.tsx` | `/portfolio` | `Portfolio` (+ template) |
| Careers | `src/app/careers/page.tsx` | `/careers` | `Careers` (+ template) |
| 404 | `src/app/not-found.tsx` | — | `Page not found` + `noindex` |

**robots.txt** — `src/app/robots.ts` (inspected only; not changed)

- Allow `/`
- Disallow `/api/`
- Sitemap: `https://eltechies.com/sitemap.xml`
- Host: apex URL

**sitemap.xml** — `src/app/sitemap.ts` (inspected only; not changed)

- Only `/`, `/portfolio`, `/careers`
- No `lastModified` values
- Comment already notes extension when service/blog pages ship

**Structured data** — `src/components/JsonLd.tsx` included from root layout

- Organization (+ PostalAddress with official Ahmedabad office fields from `siteConfig.location`)
- WebSite (publisher → Organization `@id`)
- No Service schema
- No FAQPage schema
- No BreadcrumbList
- No Review/AggregateRating
- No LocalBusiness

### Recommendations (not implemented)

1. When service pages ship, extend `sitemap.ts` `publicRoutes` (or generate from a services content registry).  
2. Give each service page its own `metadata` (title/description/canonical/OG url).  
3. Consider FAQPage JSON-LD only where FAQ content is page-specific and factual.  
4. Consider Service + BreadcrumbList on service pages; keep Organization/WebSite as sitewide entities (avoid duplicate conflicting Organization definitions).  
5. Root layout currently sets `alternates.canonical: "/"`. Child pages override successfully today; keep overriding carefully for every new route.

---

## Navigation and internal-linking observations

### Confirmed findings

**Primary nav** (`siteConfig.nav` in `src/content/site.ts`, rendered in `Header.tsx` / `Footer.tsx`):

| Label | Target |
| --- | --- |
| Home | `/#home` |
| Services | `/#services` (homepage hash, **not** `/services`) |
| Portfolio | `/portfolio` |
| About | `/#about` |
| Careers | `/careers` |
| Contact | `/#contact` |

**Homepage service cards** → `/#contact` (`Services.tsx`)

**CTAs**

- Header / Hero primary / mid-page CTA → `/#contact` (“Discuss your project”)  
  Files: `Header.tsx`, `Hero.tsx` + `siteConfig.hero`, `CTA.tsx` + `siteConfig.cta`
- Hero secondary / portfolio teaser → `/portfolio`  
- Contact block: email, phone, WhatsApp, careers link (`Connect.tsx`, `InquiryForm.tsx`)

**Portfolio ↔ homepage**

- Homepage teaser + “View full portfolio” (`Portfolio.tsx` + `siteConfig.work.homeCta`)
- No reverse links from portfolio projects into services

**About**

- Only as `/#about` section; no `/about` route

### Recommendations

1. When `/services` exists, change nav “Services” from `/#services` to `/services` (keep homepage `#services` as optional teaser).  
2. Retarget homepage service cards from `/#contact` to matching `/services/{slug}` URLs.  
3. Add cross-links: service pages → related portfolio projects → contact CTA.  
4. Avoid leaving both thin homepage service essays and thin service pages competing without clear depth hierarchy.

---

## Proposed route conflict analysis

### Confirmed findings vs proposed routes

| Proposed route | Exists today? | Conflict / coverage note |
| --- | --- | --- |
| `/services` | No | Greenfield hub |
| `/services/custom-software-development` | No | Aligns with homepage `custom-software` |
| `/services/web-application-development` | No | Aligns with homepage `web-application` |
| `/services/mobile-app-development` | No | Aligns with homepage `mobile-app`; business now adds Native Android/iOS/Flutter/React Native detail |
| `/services/saas-development` | No | Aligns with homepage `saas` |
| `/services/mvp-development` | No | Aligns with homepage `mvp` |
| `/services/ai-development` | No | Aligns with homepage `ai` |
| `/services/cloud-devops` | No | Aligns with homepage `cloud-devops`; business notes scope depends on project |
| `/services/dedicated-development-team` | No | **New** capability vs current homepage list |
| `/services/software-maintenance` | No | **New** |
| `/services/software-testing-qa` | No | **New** |
| `/services/ui-ux-design` | No | **New** |
| `/services/desktop-application-development` | No | **New** |

**No filename/route collisions** with existing App Router segments (`portfolio`, `careers`, `api`).

**Soft content conflicts (not route collisions):**

1. Homepage `/#services` vs future `/services` and child pages — manage with short homepage summaries + deep service pages.  
2. Root layout default canonical `/` — must be overridden on every new page.  
3. Sitemap currently omits services — must be extended or new URLs stay undiscovered via sitemap.  
4. Creating all 12 child pages at once with thin duplicate copy risks cannibalisation and weak UX.

### Business confirmation needed (priority / inclusion)

Confirm which proposed services should ship in first implementation wave:

- Dedicated teams, maintenance, QA, UI/UX, desktop — currently absent from homepage services.  
- Cloud & DevOps positioning: “as required by project” — wording must stay accurate.  
- Mobile stack public claims (Flutter/RN/native) — confirm for service-page content.  
- Delivery model wording: founding team + specialist network (required messaging constraint).

---

## Recommended architecture

### Recommendations

**1. App Router structure (suggested)**

```text
src/app/services/page.tsx                 → /services hub
src/app/services/[slug]/page.tsx         → individual service pages
src/content/services.ts                   → service registry (slug, title, SEO, sections, FAQ)
src/components/services/...               → ServiceHero, ServiceSections, ServiceFaq, etc.
```

Alternatively, static folders per slug if preferred for simplicity; a `[slug]` + content registry scales better for 12 pages.

**2. Shared marketing shell (optional but useful)**

Introduce `src/app/(marketing)/layout.tsx` wrapping Header/Footer/SiteAtmosphere to avoid repeating portfolio/careers composition—or keep current manual composition for consistency with existing secondary pages.

**3. Content model**

Extend beyond homepage one-liners:

- Unique title + meta description  
- H1 + problem/solution narrative  
- Capabilities / engagement model (founding team + specialist network)  
- Related services links  
- Optional page FAQ  
- Strong CTA to contact  

Do **not** invent team size, client logos, ratings, or case metrics.

**4. Internal linking model**

```text
Nav → /services
Homepage service cards → /services/{slug}
/services hub → all child pages
Child pages → related services + /portfolio + /#contact (or future /contact)
Sitemap includes hub + children
```

**5. Schema model**

- Keep sitewide Organization + WebSite in `JsonLd.tsx`  
- Add per-service `Service` (and optional `BreadcrumbList`) on service pages only  
- Optional `FAQPage` where FAQs are substantive  
- Still avoid Review/LocalBusiness inventions

**6. Preserve Phase 1 constraints**

Do not weaken robots allow rules; extend sitemap rather than replacing apex strategy; keep `https://eltechies.com` canonical host.

---

## Risks and recommendations

| Risk | Type | Detail | Recommendation |
| --- | --- | --- | --- |
| Launching 12 thin service pages at once | Recommendation | Duplicate intros + weak differentiation | Prioritise commercial pages first; expand later |
| Homepage vs service cannibalisation | Finding + Recommendation | Same seven topics already summarised on `/` | Homepage stays overview; pages own depth |
| Overstating team model | Business confirmation | Specialist network model must be clear | Standardise approved wording before copywriting |
| Cloud/DevOps over-promising | Business confirmation | Scope depends on project | Keep conditional language |
| Unused `Contact.tsx` | Finding | Dead alternate contact component | Prefer `Connect`/`InquiryForm` for CTAs; clean up later if desired |
| Faq component coupled to `siteConfig.faq` | Finding | Not parameterized for per-page FAQs | Refactor Faq to accept items prop when building service pages |
| Root canonical default `/` | Finding | Easy to forget override | Checklist for every new page metadata |
| Sitemap lag | Finding | Only 3 URLs today | Add services when pages ship |
| No shared marketing layout | Finding | Repeated chrome on secondary pages | Optional layout refactor during Phase 3 |

---

## Suggested implementation order

### Wave A — Foundation (architecture only, after approval)

1. Define approved service inventory + slug list (business confirmation).  
2. Create `src/content/services` registry and shared service page template components.  
3. Build `/services` hub.  
4. Update nav Services link to `/services`.  
5. Extend sitemap helper to include hub (and later children).

### Wave B — Core commercial pages (highest enquiry intent)

1. `/services/custom-software-development`  
2. `/services/web-application-development`  
3. `/services/mobile-app-development`  
4. `/services/mvp-development`  
5. `/services/saas-development`  

Then rewire homepage cards for these slugs to the real URLs.

### Wave C — Capability pages already on homepage

1. `/services/ai-development`  
2. `/services/cloud-devops`  

### Wave D — Newly disclosed capabilities (after confirmation)

1. `/services/dedicated-development-team`  
2. `/services/software-maintenance`  
3. `/services/software-testing-qa`  
4. `/services/ui-ux-design`  
5. `/services/desktop-application-development`  

### Wave E — SEO hardening

1. Service schema + breadcrumbs  
2. Related internal links + portfolio mapping  
3. Optional per-page FAQs  
4. QA for canonicals, OG, mobile, light/dark theme, CTA forms  

---

## Items requiring business confirmation

1. Final Phase 3 service list: ship all 12 proposed routes, or a smaller first wave?  
2. Approved public wording for **founding team + specialist network** delivery model.  
3. Confirm mobile stacks to publish (Native Android, Native iOS, Flutter, React Native).  
4. Confirm desktop application development should be a public commercial page.  
5. Confirm dedicated team / maintenance / QA / UI-UX positioning and boundaries.  
6. Cloud & DevOps: what can be promised vs “project-dependent”?  
7. Whether nav should keep homepage `/#services` teaser after `/services` exists.  
8. Whether a dedicated `/contact` page is desired later, or continue `/#contact`.  
9. LinkedIn company URL for Organization `sameAs` (still absent).  
10. Any real case studies/outcomes allowed on service pages (none should be invented).

---

## Inspection summary (what was reviewed)

**Inspected (read-only):**

- `src/app/**` route tree (`page.tsx`, `portfolio`, `careers`, `api/contact`, `robots.ts`, `sitemap.ts`, `layout.tsx`, `not-found.tsx`, `globals.css`)
- `src/components/**` marketing and UI components (including Services, Faq, JsonLd, Connect, CTA, Header, Footer, Portfolio, unused Contact)
- `src/content/site.ts` navigation, services, FAQ, contact, SEO fields, location
- Live existence checks for `/services` and one child slug (404)
- Grep for service-related terms (dedicated/maintenance/QA/UI-UX/desktop/Flutter, etc.)

**Not modified:**

- No source files edited, created, deleted, renamed, or reformatted  
- No packages installed  
- No dependency/config changes  
- No commits, pushes, branches, or PRs created for this audit  

**Only deliverable created:** this report file  
`PHASE3A-WEBSITE-ARCHITECTURE-AUDIT.md`

---

*End of Phase 3A website architecture audit.*
