# ELtechies Phase 3C — Implementation Planning

**Date:** 2 December 2026  
**Mode:** Planning only (no website source changes)  
**Source of truth:** `/Users/mahrshiyoganandi/Documents/ELtechies/website/PHASE3B-SERVICE-PAGE-STRATEGY.md`  
**Deliverable only:** this Markdown plan

### Legend

| Label | Meaning |
| --- | --- |
| **Finding** | Verified from current repository inspection |
| **Plan** | Proposed implementation approach for a later build phase |
| **Approval needed** | Owner decision required before or during implementation |

This plan does **not** change Phase 3B decisions, priorities, keyword mapping, business positioning, or claims.

---

## 1. Executive summary

Phase 3 first release should add **eight indexable App Router pages**: `/services` plus seven detail pages, using unique content and metadata from Phase 3B.

**Recommended architecture (plan):** a **content registry + dynamic `src/app/services/[slug]/page.tsx`** route, with a separate static hub at `src/app/services/page.tsx`. One content module per service keeps copy unique; one route template keeps chrome/metadata wiring consistent. Second-release pages can be added later as new registry entries without a route rewrite.

**Final implementation sequence:**

1. Shared service-page architecture + typed content registry  
2. Custom Software Development page  
3. Services overview (`/services`)  
4. Review overview + Custom together  
5. Remaining six service pages  
6. Final technical, SEO, and responsive validation  
7. Review complete preview deployment before production merge  

The Services hub must **not** be published (production) with broken links to unfinished service pages. Incomplete work may exist on a feature branch or preview during build; production merge waits until all eight routes are ready (see §5 / §10).

**Integration (per Phase 3B + approved hub decisions):** nav “Services” → `/services`; homepage cards for six matching services → their URLs; Cloud & DevOps homepage card remains `/#contact`; Dedicated Development Teams discoverable on the hub only (no homepage card this release). Hub mentions Cloud & Desktop as available capabilities without first-release dedicated SEO pages.

**Preserve Phase 1–2:** do not change `robots.ts` rules, apex canonical host, sitewide Organization/WebSite JSON-LD, homepage metadata/copy, or optimized assets—except **extend** `sitemap.ts` when service URLs are ready for production (required discovery impact).

---

## 2. Current repository findings

Inspected on 2 December 2026. Do not assume Phase 3A still matches without verification—findings below are current.

### 2.1 Stack and commands (finding)

| Item | Evidence |
| --- | --- |
| Next.js | `16.3.0` (`package.json`) |
| React | `19.2.8` |
| TypeScript | `^5` |
| Tailwind | v4 (`@tailwindcss/postcss`) |
| Scripts | `dev`, `build`, `start`, `lint` (`eslint`), `share` — **no** dedicated `tsc` script |
| Validation for later | Prefer `npm run lint` and `npm run build` (Next typechecks during build) |

### 2.2 App Router routes (finding)

| Route | File | Notes |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Homepage composition |
| `/portfolio` | `src/app/portfolio/page.tsx` | Metadata + shell + `Portfolio` + `CTA` |
| `/careers` | `src/app/careers/page.tsx` | Metadata + shell + `CareersPageContent` |
| `/api/contact` | `src/app/api/contact/route.ts` | Enquiry API |
| `/robots.txt` | `src/app/robots.ts` | Allow `/`, disallow `/api/` |
| `/sitemap.xml` | `src/app/sitemap.ts` | `/`, `/portfolio`, `/careers` only |
| 404 | `src/app/not-found.tsx` | Present |

**Confirmed absent:** `src/app/services/` does **not** exist. No `/services` or `/services/[slug]` routes in the App Router tree.

### 2.3 Homepage services and navigation (finding)

| Concern | File(s) | Current behavior |
| --- | --- | --- |
| Nav items | `src/content/site.ts` → `nav` | Services → `/#services` |
| Service cards | `src/content/site.ts` → `services` (7) + `src/components/Services.tsx` | All cards `href="/#contact"`; CTA text “Discuss this service →” |
| Homepage sections | `src/app/page.tsx` | Hero → Services → Portfolio → About → Approach → Process → Faq → CTA → Connect |
| Header active state | `src/components/Header.tsx` | Treats standalone pages as `/careers` and `/portfolio` only; hash sections on homepage |
| Footer nav | `src/components/Footer.tsx` | Uses `siteConfig.nav` |

Homepage service ids today: `custom-software`, `web-application`, `mobile-app`, `saas`, `ai`, `cloud-devops`, `mvp`.  
**No** homepage card for Dedicated Development Teams (aligns with Phase 3B presentation default).

### 2.4 Reusable UI and marketing components (finding)

| Component | Path | Reuse for services |
| --- | --- | --- |
| Header / Footer / SiteAtmosphere | `src/components/*` | Yes — same secondary-page pattern as portfolio/careers |
| Container, SectionHeading, Reveal, Button | `src/components/ui/*` | Yes |
| CTA | `src/components/CTA.tsx` | Yes — mid/end enquiry panel (copy from `siteConfig.cta` today) |
| Connect / InquiryForm | `src/components/Connect.tsx`, `InquiryForm.tsx` | Prefer linking to `/#contact` rather than duplicating full form on every service page initially |
| Faq | `src/components/Faq.tsx` | Homepage-coupled to `siteConfig.faq` — **not** parameterized; needs a props-capable variant or new service FAQ component |
| JsonLd | `src/components/JsonLd.tsx` | Sitewide Organization + WebSite only — **preserve** |
| Contact | `src/components/Contact.tsx` | Unused by `page.tsx` — do not revive unless needed |
| Marketing layout | — | **No** shared `(marketing)/layout.tsx`; portfolio/careers repeat skip-link + atmosphere + header/main/footer manually |

### 2.5 Metadata conventions (finding)

- Root `src/app/layout.tsx`: `metadataBase` = `siteConfig.url`; title template `` `%s | ${siteConfig.name}` ``; **default** `alternates.canonical: "/"`; shared OG/Twitter defaults; robots index/follow.
- Child pages must **override** `alternates.canonical` and page OG `url`/`title`/`description` (portfolio/careers already do).
- Shared OG image: `siteConfig.assets.ogImage` (`/images/og-default.jpg`) — acceptable for first release.

### 2.6 Sitemap / robots / structured data (finding)

| File | Plan impact |
| --- | --- |
| `src/app/robots.ts` | **Do not change** rules/host/sitemap pointer unless a genuine defect appears (none found) |
| `src/app/sitemap.ts` | **Extend** `publicRoutes` when hub/children ship (comment already anticipates this) |
| `src/components/JsonLd.tsx` | **Preserve** Organization + WebSite; do not duplicate conflicting Organization on service pages |

### 2.7 Styling / responsive (finding)

- Global tokens/utilities: `src/app/globals.css` (navy/cyan, light/dark, `section-pad`, motion helpers)
- Fonts: Plus Jakarta Sans + JetBrains Mono via `layout.tsx`
- Breakpoints already used in Services (`sm:`, `lg:`) — follow same patterns

### 2.8 Content source (finding)

- Single content module: `src/content/site.ts`
- No `src/content/services/` yet

---

## 3. Approved route and page architecture

### 3.1 First-release URLs (from Phase 3B — do not change)

| Page | URL |
| --- | --- |
| Services overview | `/services` |
| Custom Software Development | `/services/custom-software-development` |
| Web Application Development | `/services/web-application-development` |
| Mobile App Development | `/services/mobile-app-development` |
| SaaS Development | `/services/saas-development` |
| MVP Development | `/services/mvp-development` |
| Dedicated Development Teams | `/services/dedicated-development-team` |
| AI Development | `/services/ai-development` |

Second-release and conditional URLs remain planned in Phase 3B but are **out of scope** for this first implementation wave (except ensuring architecture can accept them later).

### 3.2 Rendering requirements (plan)

- App Router pages, **server components by default**
- Unique body copy + unique `metadata` (title, description, canonical, OG)
- Static generation preferred (`generateStaticParams` for known slugs)
- Invalid slug → `notFound()` (existing `not-found.tsx`)

### 3.3 Dynamic `[slug]` vs individual page files (decision)

| Option | Pros | Cons |
| --- | --- | --- |
| A. One folder per slug (`services/custom-software-development/page.tsx`, …) | Very explicit | Seven near-duplicate page shells; more files to touch for shell/metadata pattern changes |
| B. **`services/[slug]/page.tsx` + content registry** | One route template; add pages by content modules; fits second release; matches “simple maintainable” for a small Cursor team | Must keep TypeScript types strict so pages cannot silently share generic copy |

**Chosen approach: Option B (registry + `[slug]`).**

**Reasoning:** This repo already centralises marketing copy in `src/content/`. Portfolio/careers show the cost of repeating chrome. Seven first-release pages plus future Maintenance/QA/UI/UX need unique outlines (Phase 3B) but shared SEO plumbing. A typed registry with **one content file per service** keeps uniqueness without seven route shells. Hub stays a dedicated `services/page.tsx` (not forced through `[slug]`).

**Second-release readiness:** add `software-maintenance`, `software-testing-qa`, `ui-ux-design` modules + registry entries + sitemap paths—no App Router restructure.

---

## 4. Recommended component and content architecture

### 4.1 Content model (plan)

```text
src/content/services/
  types.ts                 # ServicePageContent, sections, FAQ, SEO fields
  index.ts                 # registry, getService(slug), getServiceSlugs(), related helpers
  custom-software-development.ts
  web-application-development.ts
  mobile-app-development.ts
  saas-development.ts
  mvp-development.ts
  dedicated-development-team.ts
  ai-development.ts
  hub.ts                   # /services overview content
```

Each detail module should include at least:

- `slug`, `title`, `seoTitle`, `metaDescription`, `h1`, `intro`
- Ordered `sections[]` (heading level, heading text, body blocks) so Mobile/SaaS/MVP/Dedicated/AI can differ structurally
- `capabilities` / `deliverables` / `technologies` (only confirmed items)
- `engagementNotes` (founding team + specialist network — approved wording)
- `faqs[]`
- `relatedSlugs[]`
- `cta` labels
- Optional `portfolioProjectIds[]` **only if** mapping is approved

Homepage `siteConfig.services` remains the **short teaser** list (Phase 2 preserved). Optionally add a `href` field per homepage card (plan) without expanding card copy.

### 4.2 Presentational components (plan — avoid over-engineering)

Prefer a **small** set under `src/components/services/`:

| Component | Role |
| --- | --- |
| `ServicePageShell` | **Service-specific** wrapper only: skip link + `SiteAtmosphere` + `Header` + `main` + `Footer`, composing existing components |
| `ServicePageHero` | H1, support, primary CTA |
| `ServiceSections` | Renders ordered sections from content |
| `ServiceFaq` | Props-driven FAQ (do not couple to `siteConfig.faq`) |
| `RelatedServices` | Internal links to other service pages |
| `ServiceCta` | Reuse `CTA` with page-specific props **or** thin wrapper; default href `/#contact` |
| `ServiceBreadcrumbs` | Optional visual breadcrumbs; enable when approved |

**Existing pages stay untouched:** Do **not** refactor `src/app/portfolio/page.tsx`, `src/app/careers/page.tsx`, or `src/app/page.tsx` merely to introduce a shared shell. Do **not** rename or force Portfolio/Careers onto `ServicePageShell`. The wrapper is for **new service routes only**, reusing Header/Footer/SiteAtmosphere/UI primitives without changing existing page behaviour.

**Do not** build a mini-CMS, MDX pipeline, or heavy section builder for first release.

### 4.3 Shared page structure (plan)

Common blocks for detail pages (order may vary by content module):

1. Hero (H1 + intro + CTA)  
2. Problems / who it’s for  
3. Capabilities & deliverables  
4. Service-specific deep sections (from Phase 3B outlines)  
5. Technologies / expertise (**confirmed only**)  
6. Process / how we work remotely  
7. Engagement model (founding team coordinates; specialists by need)  
8. Related services  
9. FAQ  
10. CTA → `/#contact`  
11. Optional portfolio pointers (approval-gated)

### 4.4 Business accuracy constraints (must enforce in copy)

From Phase 3B / Phase 3C brief — non-negotiable:

- Core founding team + specialist network; **no** large permanent in-house team language  
- Remote India + international clients OK  
- Mobile: Native Android, Native iOS, Flutter, React Native  
- SaaS and MVP are priority services  
- AI: conservative; Python confirmed; no invented specializations  
- Cloud & DevOps: project-dependent (homepage card stays contact-linked)  
- No invented testimonials, client names, awards, certifications, metrics, guarantees, outcomes  
- Founders’ prior individual client work ≠ ELtechies deliveries  
- SEO services excluded  

---

## 5. Stage-by-stage implementation plan

**Final sequence (approved):**

| Step | Work |
| --- | --- |
| 1 | Shared service-page architecture + typed content registry |
| 2 | Custom Software Development page |
| 3 | Services overview page |
| 4 | Review overview + Custom together |
| 5 | Remaining six service pages |
| 6 | Final technical, SEO, and responsive validation |
| 7 | Review complete preview deployment before production merge |

**Broken-link rule:** The Services hub must not be **production-published** while any of its seven first-release detail links 404. On a feature branch or preview, incomplete pages may exist during development; production merge requires all eight routes implemented, reviewed, and internally linked without broken targets (see Production release gate below).

### Stage 1 — Shared service-page architecture

**Goal:** Typed content contracts + service-specific shell/components + `[slug]` route scaffolding with `generateStaticParams` for first-release slugs (Custom content may be the first fully populated module).

**Include support for:** page-specific headings/content, capabilities/deliverables, technologies, process, engagement models, FAQs, internal links, CTAs, unique metadata, optional breadcrumbs.

**Wrapper:** `ServicePageShell` for service routes only—compose existing Header/Footer/SiteAtmosphere; do not touch Portfolio, Careers, or homepage layouts.

### Stage 2 — First service page (Custom Software Development)

**URL:** `/services/custom-software-development`  
**Content source:** Phase 3B §4.1  
**Goal:** Prove template, styling, metadata, FAQ, related links, CTA, desktop/mobile before building the hub and remaining pages.

### Stage 3 — Services overview (`/services`)

**Goal:** Indexable hub linking to all seven first-release detail URLs. On the feature/preview branch, prefer implementing the hub when Custom already exists and remaining six are in progress or shortly follow—**never** merge to production with hub links pointing at unfinished 404s.

**Sections (from Phase 3B §4.0 + approved presentation decisions):**

1. H1 + intro (remote delivery; founding team + specialists)  
2. What we help you build — cards/links to **seven** first-release services (includes Dedicated Development Teams)  
3. Additional capabilities (not first-release SEO landing pages):  
   - **Cloud & DevOps** — mention as an additional capability; explain that scope depends on project requirements  
   - **Desktop Application Development** — mention as an available standalone or bundled service  
4. How we work remotely  
5. Engagement options (project vs dedicated roadmap support — high level)  
6. Related proof → `/portfolio`  
7. Short hub FAQ  
8. CTA → `/#contact`  

Do **not** describe Cloud or Desktop as unavailable. Neither requires a dedicated SEO landing page in the first release.

**Nav:** change Services href to `/services` when the hub is introduced on the feature branch (production only with the full eight-route release).

### Stage 4 — Review overview and Custom together

Human review of `/services` and `/services/custom-software-development` against checklist in §9 / Stage 4 acceptance. Fix shared components and hub/Custom copy before multiplying pages.

### Stage 5 — Remaining six first-release pages

Implement **unique** content modules (not generic clones), per Phase 3B:

1. Web Application Development  
2. Mobile App Development (distinct Native Android / iOS / Flutter / React Native sections)  
3. SaaS Development (tenancy, permissions, billing themes — only confirmed providers named)  
4. MVP Development (validation → prioritisation → plan → design → build → test → launch → iterate)  
5. Dedicated Development Teams (founding-team coordination wording)  
6. AI Development (practical/conservative; Python)

Also in this stage (or end of Stage 5): rewire homepage card hrefs for the six matching services; keep Cloud → `/#contact`. Do **not** add a Dedicated Teams homepage card.

### Stage 6 — Final technical, SEO, and responsive validation

Full eight-route QA: metadata, canonicals, OG, sitemap, nav/internal links, no 404s, optional structured data if approved, responsive, `lint` + `build`. Confirm Phase 1–2 SEO intact.

### Stage 7 — Preview review before production merge

Review the **complete** preview deployment (all eight routes). Production merge only after Stage 6–7 pass.

### Production release gate (explicit)

| Allowed on feature branch / preview | Required before production merge |
| --- | --- |
| Incomplete pages while building | All **eight** routes implemented and reviewed |
| Temporary WIP links among WIP pages | All internal links resolve (no production 404s) |
| Draft sitemap on branch | Sitemap entries match pages actually ready for production |
| Iterative metadata fixes | All eight routes have correct metadata and canonical URLs |
| — | Existing Phase 1 and Phase 2 SEO work remains intact |

---

## 6. Exact expected files to create or modify

### 6.1 New files (plan)

| File | Purpose |
| --- | --- |
| `src/content/services/types.ts` | Shared TypeScript types for hub + detail pages |
| `src/content/services/index.ts` | Registry, slug lists, getters, related-link helpers |
| `src/content/services/hub.ts` | `/services` copy, FAQs, grouping |
| `src/content/services/custom-software-development.ts` | Stage 3 content |
| `src/content/services/web-application-development.ts` | Stage 5 |
| `src/content/services/mobile-app-development.ts` | Stage 5 |
| `src/content/services/saas-development.ts` | Stage 5 |
| `src/content/services/mvp-development.ts` | Stage 5 |
| `src/content/services/dedicated-development-team.ts` | Stage 5 |
| `src/content/services/ai-development.ts` | Stage 5 |
| `src/app/services/page.tsx` | Hub route + metadata |
| `src/app/services/[slug]/page.tsx` | Detail route, `generateStaticParams`, `generateMetadata`, `notFound` |
| `src/components/services/ServicePageShell.tsx` | Service-routes-only chrome wrapper (does not refactor Portfolio/Careers/home) |
| `src/components/services/ServicePageHero.tsx` | Hero block |
| `src/components/services/ServiceSections.tsx` | Section renderer |
| `src/components/services/ServiceFaq.tsx` | Props-driven FAQ |
| `src/components/services/RelatedServices.tsx` | Internal service links |
| `src/components/services/ServiceBreadcrumbs.tsx` | Optional |
| `src/components/services/ServicesHubContent.tsx` | Hub layout/sections (keeps `page.tsx` thin) |

Exact component filenames may be consolidated slightly during implementation if two components end up trivial—**do not** expand beyond this set without need.

### 6.2 Existing files to modify (plan)

| File | Change |
| --- | --- |
| `src/content/site.ts` | Nav Services → `/services`; add per-service `href` (or parallel map) for homepage cards |
| `src/components/Services.tsx` | Use per-card href; update aria-label/CTA label (“Learn more” / service name) when linking to pages; Cloud remains `/#contact` |
| `src/components/Header.tsx` | Treat `/services` and `/services/*` as standalone; mark Services nav active on those paths |
| `src/app/sitemap.ts` | Append `/services` + seven child paths when live |
| `src/components/Footer.tsx` | No structural change if it only maps `siteConfig.nav` — verify after nav update |

### 6.3 Files intentionally not modified (plan)

| File | Why |
| --- | --- |
| `src/app/robots.ts` | Phase 1 rules already correct |
| `src/components/JsonLd.tsx` | Preserve Organization/WebSite; optional page-level schema is additive elsewhere if approved |
| `src/app/layout.tsx` | Keep title template, metadataBase, default homepage canonical |
| `src/app/page.tsx` | Keep section composition; services section stays concise |
| Homepage hero/FAQ/about copy in `site.ts` | Phase 2 preserved except nav + service hrefs |
| `package.json` / lockfile | No new dependencies required for this plan |
| Images/assets | Reuse existing OG image unless new assets are later approved |

### 6.4 Stage → file mapping

| Stage | Create | Modify |
| --- | --- | --- |
| 1 (architecture) | `types.ts`, `index.ts`, `ServicePageShell` + other `components/services/*`, `[slug]/page.tsx` scaffold | — (do not change Portfolio/Careers/home layouts) |
| 2 (Custom page) | `custom-software-development.ts` | Optionally wire Custom card href on branch only; sitemap may wait until production-ready set |
| 3 (hub) | `hub.ts`, `services/page.tsx`, hub content component | `site.ts` nav → `/services`; `Header.tsx` active state for `/services` and `/services/*` |
| 4 (review) | — | Shared components / hub / Custom content fixes as needed |
| 5 (six pages) | Remaining six content modules | `site.ts` hrefs for six cards; `Services.tsx`; full first-release sitemap when production-ready |
| 6–7 (validate + preview) | Optional page JSON-LD helpers **if approved** | Final sitemap/nav QA; production sitemap must match the eight ready routes only |

---

## 7. Homepage and navigation integration plan

### 7.1 Navigation (plan)

| Item | From | To | File |
| --- | --- | --- | --- |
| Services nav | `/#services` | `/services` | `src/content/site.ts` |
| Active highlight | hash `#services` on home | also `/services` and `/services/[slug]` | `src/components/Header.tsx` |

Homepage `#services` section **remains** as concise introduction (Phase 3B). Users can still land on it from in-page links if any remain; primary nav goes to the hub.

### 7.2 Homepage cards (plan)

| Card id | Target after pages exist |
| --- | --- |
| `custom-software` | `/services/custom-software-development` |
| `web-application` | `/services/web-application-development` |
| `mobile-app` | `/services/mobile-app-development` |
| `saas` | `/services/saas-development` |
| `mvp` | `/services/mvp-development` |
| `ai` | `/services/ai-development` |
| `cloud-devops` | `/#contact` (unchanged until conditional Cloud page) |

**Dedicated Development Teams:** discoverable via `/services` hub only this release. **Do not** add a homepage card.

**Hub Cloud & Desktop (approved):** Mention both on `/services` as available capabilities (Cloud: project-dependent scope; Desktop: standalone or bundled). No dedicated first-release SEO landing pages for either.

### 7.3 CTA endpoints (plan)

- Service page primary CTAs → `/#contact` (existing `Connect` / `InquiryForm` on homepage)
- Reuse mid-page `CTA` pattern where helpful
- Do not require a new `/contact` route for first release (**Approval needed** only if changing later)

---

## 8. Metadata, sitemap and structured-data plan

### 8.1 Per-page metadata (plan)

Use Phase 3B Appendix A titles + meta descriptions.

**Root title template (finding):** `src/app/layout.tsx` defines:

```ts
title: {
  default: siteConfig.seoTitle, // homepage default already includes brand
  template: `%s | ${siteConfig.name}`, // → `%s | ELtechies`
}
```

Phase 3B SEO titles are the segment **before** `| ELtechies` (e.g. `Custom Software Development`, `Software Development Services`). Portfolio/careers already pass short titles (`Portfolio`, `Careers`) and rely on the template.

**How to supply `metadata.title` (required):**

| Do | Don’t |
| --- | --- |
| Set `title` to the Phase 3B SEO title **only** (e.g. `"Custom Software Development"`) | Set `title` to `"Custom Software Development \| ELtechies"` (would render **ELtechies twice**) |
| Or use Next absolute title object only if intentionally bypassing the template—and then the string must already be the full final browser title with a **single** brand suffix | Mix template mode and a pre-suffixed string |

**Resulting browser titles (must match Phase 3B exactly):**

| Route | `metadata.title` value | Final document title |
| --- | --- | --- |
| `/services` | `Software Development Services` | `Software Development Services \| ELtechies` |
| `/services/custom-software-development` | `Custom Software Development` | `Custom Software Development \| ELtechies` |
| …other detail pages | Phase 3B Appendix A SEO title | `{SEO title} \| ELtechies` |

Open Graph `title` may use the **full** branded string once (e.g. `Custom Software Development | ELtechies`) because OG does not use the Next title template—still avoid doubling the brand there.

Also set:

- `description`: unique meta description  
- `alternates.canonical`: exact path (e.g. `/services/custom-software-development`)  
- `openGraph`: description, `url` absolute via `siteConfig.url`, default OG image  
- `twitter`: align with OG basics  
- `robots`: index/follow (default)  

**Impact on root layout:** none required; do not change the title template. Child overrides already work for portfolio/careers.

### 8.2 Sitemap (plan — required change)

Modify `src/app/sitemap.ts` `publicRoutes` for **production** to include:

- `/services`
- seven first-release detail paths

Sitemap entries must match pages actually ready for production (all eight together at merge). Keep omitting `lastModified` until genuine content dates exist (existing comment).

**Do not** change `robots.ts`.

### 8.3 Structured data (plan)

| Schema | Action |
| --- | --- |
| Organization + WebSite in `JsonLd.tsx` | **Preserve unchanged** |
| `Service` | Optional on detail pages — **Approval needed** (Phase 3B §11.2) |
| `BreadcrumbList` | Optional with visual breadcrumbs — **Approval needed** |
| `FAQPage` | Optional where FAQ content is page-specific and factual — **Approval needed** |
| Review / AggregateRating / LocalBusiness inventions | **Forbidden** |

If schema is deferred, Stage 6 still passes without it.

---

## 9. Testing and validation checklist

### Stage 4 (after hub + Custom exist)

- [ ] Custom content matches Phase 3B outline; no forbidden claims  
- [ ] Hub links to seven first-release services; Cloud & Desktop mentioned as available (not as missing)  
- [ ] Dedicated Teams on hub only; no homepage card  
- [ ] Visual consistency with existing site (spacing, typography, light/dark) without refactoring Portfolio/Careers/home  
- [ ] Desktop + mobile layouts; no horizontal overflow  
- [ ] Keyboard access: skip link, FAQ details, CTAs, focus rings  
- [ ] Internal links between hub ↔ Custom ↔ related ↔ portfolio ↔ contact resolve on preview  
- [ ] Browser titles are `{Phase 3B SEO title} | ELtechies` with **no doubled brand**  
- [ ] Unique description/canonical/OG for hub and Custom  
- [ ] Founding-team / specialist wording accurate  

### Stages 6–7 (all eight routes + preview before production)

- [ ] `/services` + seven detail routes return 200  
- [ ] Unknown `/services/not-a-service` → 404  
- [ ] Unique titles and meta descriptions for all eight; no double `ELtechies`  
- [ ] Canonical URLs correct (apex `https://eltechies.com/...`)  
- [ ] Open Graph url/title/description sensible (single brand in OG title)  
- [ ] Production `sitemap.xml` lists all eight new paths + existing three—and only routes ready for production  
- [ ] `robots.txt` unchanged and still points at sitemap  
- [ ] Nav Services → `/services`; active state on hub and detail  
- [ ] Homepage six cards → service URLs; Cloud → `/#contact`  
- [ ] No Dedicated Teams homepage card  
- [ ] No broken internal links on preview  
- [ ] Structured data only if approved; sitewide JsonLd intact  
- [ ] Mobile responsiveness spot-check all eight  
- [ ] `npm run lint` clean for touched files  
- [ ] `npm run build` succeeds  
- [ ] Complete preview reviewed; Phase 1–2 SEO intact; then production merge

---

## 10. Risks and safeguards

| Risk | Safeguard |
| --- | --- |
| Generic duplicate service pages | Separate content modules; Stage 4 gate before Stage 5 multiplication |
| Overstating team size | Shared engagement copy reviewed once; Dedicated Teams module uses Phase 3B wording |
| Hub links to 404s in production | Hub after Custom in sequence; production merge only when all eight routes ready; preview may be WIP |
| Double brand in `<title>` | Pass Phase 3B SEO title **without** `\| ELtechies`; rely on layout template |
| Accidental Portfolio/Careers/home refactor | Service-only `ServicePageShell`; leave those pages untouched |
| Canonical inheritance bug | Explicit canonical on every new page (portfolio pattern) |
| Homepage SEO regression | Do not rewrite Phase 2 homepage metadata/hero/FAQ |
| inventing tech/pricing | Leave arrays empty or omit sections until confirmed |
| Header active-state bugs on `/services/*` | Update `onStandalonePage` / `isActive` explicitly |
| Schema conflicts | Never redefine Organization; additive page JSON-LD only |
| Scope creep (second/conditional pages) | Out of first-release build; architecture only prepared |
| Sitemap ahead of production pages | Sitemap on production matches the eight ready routes |

---

## 11. Business information still requiring confirmation

### 11.1 Presentation decisions now settled (Phase 3C review)

| Topic | Decision |
| --- | --- |
| Cloud & DevOps on hub | Mention as additional capability; scope depends on project requirements; no first-release dedicated SEO page |
| Desktop on hub | Mention as available standalone or bundled; no first-release dedicated SEO page |
| Dedicated Teams homepage card | **No** this release — hub discovery only |
| Implementation order | Architecture → Custom → hub → joint review → six pages → validate → preview → production |
| Service wrapper | Service-specific shell only; do not refactor Portfolio, Careers, or homepage |
| Production gate | All eight routes ready; no broken links; sitemap matches; Phase 1–2 intact |

### 11.2 Still open (copy / advertising detail — not architecture)

Carried from Phase 3B §11.2 where still relevant:

1. Final public paragraph for founding team + specialist network (or use Phase 3B Dedicated Teams phrasing as interim)  
2. Listable tech stacks per service (beyond Mobile’s four confirmed approaches and AI/Python)  
3. Billing providers nameable on SaaS  
4. IP / source-code handover statements  
5. Whether portfolio projects may be referenced from which service pages  
6. Contact UX: stay `/#contact` vs future `/contact`  
7. Approve Service / FAQPage / BreadcrumbList JSON-LD for launch vs later  

**Already confirmed — do not re-ask as availability questions:** Maintenance/QA/UI/UX independent+bundled; Desktop available; Cloud project-dependent; SEO services excluded; first-release page set; hub Cloud/Desktop mention approach above.

---

## 12. Acceptance criteria for each stage

### Stage 1 — Shared architecture

- [ ] Typed content registry compiles  
- [ ] `[slug]` route uses `generateStaticParams` for first-release slugs  
- [ ] `ServicePageShell` + shared components exist; Portfolio/Careers/homepage layouts unchanged  
- [ ] Shared components render without homepage FAQ coupling  
- [ ] Invalid slug → 404  
- [ ] `metadata.title` pattern documented to avoid double `ELtechies`  

### Stage 2 — Custom Software Development

- [ ] `/services/custom-software-development` live with Phase 3B H1/meta/outline  
- [ ] Browser title is `Custom Software Development | ELtechies` (not doubled)  
- [ ] Related links + FAQ + CTA present  
- [ ] Matches visual language of existing site  

### Stage 3 — Services overview

- [ ] `/services` renders server-side with unique metadata/canonical  
- [ ] Links to all seven first-release service URLs present  
- [ ] Cloud & DevOps and Desktop mentioned as available (project-dependent / standalone-or-bundled)  
- [ ] Dedicated Teams on hub; no homepage card  
- [ ] Nav Services points to `/services` (on branch)  
- [ ] CTA to `/#contact` works  
- [ ] No invented claims; operating model accurate  

### Stage 4 — Review

- [ ] Checklist in §9 Stage 4 completed for hub + Custom  
- [ ] Agreed fixes applied to shared layer before Stage 5  

### Stage 5 — Remaining six pages

- [ ] All six URLs live with unique Phase 3B-aligned content  
- [ ] Mobile page covers four approaches distinctly  
- [ ] Dedicated Teams wording matches approved operating model  
- [ ] AI page remains conservative  
- [ ] Homepage six cards linked; Cloud still `/#contact`  
- [ ] No production merge yet if any of the eight routes are unfinished  

### Stages 6–7 — Final validation + preview gate

- [ ] Full §9 Stages 6–7 checklist passed  
- [ ] All eight routes ready; all internal links resolve  
- [ ] Production sitemap matches the eight ready service routes + existing public routes  
- [ ] `lint` + `build` green  
- [ ] Phase 1 robots and Phase 2 homepage SEO intact  
- [ ] Complete preview reviewed before production merge  

---

## 13. Recommended order of implementation

1. Shared service-page architecture + typed content registry (`ServicePageShell` for service routes only).  
2. Custom Software Development page.  
3. Services overview page (seven first-release links + Cloud/Desktop capability notes).  
4. Review overview and Custom together; fix shared layer.  
5. Remaining six service pages + homepage card hrefs (Cloud stays `/#contact`; no Dedicated Teams card).  
6. Final technical, SEO, and responsive validation.  
7. Review complete preview deployment; production merge only when all eight routes, metadata/canonicals, sitemap, and internal links are ready and Phase 1–2 SEO remains intact.

**Do not** production-publish the Services hub with broken links to unfinished service pages. WIP on feature branch/preview is allowed during implementation.

---

## Document control

| Field | Value |
| --- | --- |
| Strategy source | `PHASE3B-SERVICE-PAGE-STRATEGY.md` |
| Implementation status | **Not started** — planning only |
| Website source modifications in Phase 3C | **None** |
| Branch / commit / PR | **None** |

---

*End of Phase 3C implementation plan.*
