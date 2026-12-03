# ELtechies Phase 3C — Stages 1–2 Implementation Report

**Date:** 2 December 2026  
**Scope completed:** Shared service-page architecture + Custom Software Development page  
**Sources of truth used:** `PHASE3C-IMPLEMENTATION-PLAN.md`, `PHASE3B-SERVICE-PAGE-STRATEGY.md`  
(Note: `PHASE3C-IMPLEMENTATION-PLAN(1).md` / `PHASE3B-SERVICE-PAGE-STRATEGY(1).md` were not found in the repo; the approved non-`(1)` files were used.)

**Status:** Implemented and verified for review. No production merge or deploy.

---

## Implementation scope (confirmed before coding)

### Included
1. Shared service-page architecture and typed content registry  
2. Custom Software Development page at `/services/custom-software-development`  
3. Minimal Header update so `/services/*` behaves as a standalone route  

### Explicitly excluded
- Services overview (`/services`) hub  
- The other six first-release service pages  
- Homepage / Portfolio / Careers layout refactors  
- Phase 1 / Phase 2 SEO rewrites  
- `robots.ts` changes  
- Sitemap extension (deferred to later production-ready gate)  
- Homepage service-card href rewiring  
- Invented business claims, technologies, testimonials, metrics, or project history  

---

## Files created

| File | Role |
| --- | --- |
| `src/content/services/types.ts` | Shared TypeScript types for service page content |
| `src/content/services/index.ts` | Content registry (`custom-software-development` only for now) |
| `src/content/services/custom-software-development.ts` | Phase 3B-aligned Custom Software page copy |
| `src/app/services/[slug]/page.tsx` | Dynamic SSG route, `generateStaticParams`, `generateMetadata` |
| `src/components/services/ServicePageShell.tsx` | Service-routes-only chrome (Header/Footer/SiteAtmosphere) |
| `src/components/services/ServicePageHero.tsx` | Hero with H1, intro, CTA |
| `src/components/services/ServiceSections.tsx` | Problems, capabilities, deliverables, sections, tech, engagement |
| `src/components/services/ServiceFaq.tsx` | Props-driven FAQ (not coupled to homepage FAQ) |
| `src/components/services/RelatedServices.tsx` | Related services (only if registered) + Portfolio + Contact |
| `src/components/services/ServiceCta.tsx` | Page-specific CTA panel |
| `src/components/services/ServiceDetailPage.tsx` | Composes the full detail page |

## Files modified

| File | Change |
| --- | --- |
| `src/components/Header.tsx` | Treat `/services` and `/services/*` as standalone pages; highlight Services nav on those routes |

## Files intentionally not modified

- `src/app/page.tsx` (homepage)  
- `src/app/portfolio/page.tsx`  
- `src/app/careers/page.tsx`  
- `src/app/layout.tsx`  
- `src/app/robots.ts`  
- `src/app/sitemap.ts`  
- `src/content/site.ts` (nav still `/#services`; homepage cards still `/#contact`)  
- `src/components/Services.tsx`  
- `src/components/JsonLd.tsx`  
- Dependencies / package files  

---

## Architecture summary

- **Pattern:** typed content registry + `src/app/services/[slug]/page.tsx`  
- **Registry today:** only `custom-software-development`  
- **Future pages:** add a content module + register it in `src/content/services/index.ts` (no route rewrite needed)  
- **Shell:** `ServicePageShell` is for service routes only; Portfolio/Careers/homepage layouts were not refactored onto it  
- **Related links:** `relatedSlugs` can list future pages, but links render only when that slug exists in the registry (avoids dead links)  

---

## Custom Software page content notes

Aligned with Phase 3B §4.1:

- SEO title: `Custom Software Development`  
- Meta description: as approved in Phase 3B  
- H1: `Custom software development for real business workflows`  
- Sections: when custom is right, what we build, discovery, architecture/maintainability, remote collaboration  
- Engagement model: founding team + specialist network; explicitly **not** a large permanent in-house bench  
- CTA: “Discuss a custom software project” → `/#contact`  
- FAQs: custom vs off-the-shelf; ownership (engagement-agreed, not hard claim); existing systems; remote/international  

### Conservative / deferred advertising detail
- **No named tech stack list** — discovery wording only until stacks are confirmed for public copy  
- **IP ownership** — FAQ states terms are agreed per engagement  
- **Related Web / SaaS / MVP** — reserved in `relatedSlugs`, not linked until those pages ship  
- **Maintenance** — not linked yet (second-release page)  

---

## Verification results

### Build
- `npm run build` succeeded  
- Route generated as SSG: `● /services/custom-software-development`  

### Lint
- New service files: clean  
- Pre-existing project lint noise remains (`scripts/share.js`, Footer/Header `<a>`, ThemeProvider/ThemeToggle)  

### Metadata (from built HTML)
| Field | Value |
| --- | --- |
| `<title>` | `Custom Software Development \| ELtechies` (no doubled brand) |
| Meta description | Phase 3B Custom meta description |
| Canonical | `https://eltechies.com/services/custom-software-development` |
| `og:title` | `Custom Software Development \| ELtechies` |
| `og:url` | `https://eltechies.com/services/custom-software-development` |
| `og:image` | `https://eltechies.com/images/og-default.jpg` |
| Twitter card | Present and aligned |

### Route smoke checks (local production server)
| Path | Status |
| --- | --- |
| `/` | 200 |
| `/portfolio` | 200 |
| `/careers` | 200 |
| `/services/custom-software-development` | 200 |
| `/services` | 404 (expected — hub not built yet) |
| `/services/web-application-development` | 404 (expected — not built yet) |

### Internal links / CTA
- Hero CTA → `/#contact`  
- Bottom CTA → `/#contact`  
- Related section → `/portfolio` and `/#contact`  
- No dead links to unpublished service pages  

### Responsive / design
- Desktop and mobile screenshots reviewed  
- Uses existing design system (Container, SectionHeading, Button, Reveal, navy/cyan theme, light/dark)  
- Homepage, Portfolio, and Careers remained available and unaffected at smoke-check level  

---

## What remains for later stages (not done)

1. Services overview `/services`  
2. Joint review of hub + Custom  
3. Remaining six first-release pages  
4. Homepage card href updates (six matching services; Cloud stays `/#contact`)  
5. Nav Services → `/services`  
6. Sitemap extension for production-ready set  
7. Final validation + preview review before production merge  

---

## Open business / copy items that limited advertising detail

1. Confirmed public tech stacks to list on service pages  
2. Hard IP / source-code ownership wording (if stronger than “agreed in engagement”)  
3. Whether specific portfolio projects may be referenced from this service page  
4. Billing providers / other stack names for later SaaS page  
5. Optional Service / FAQPage / Breadcrumb JSON-LD (deferred)  

---

## Bottom line

Stages 1 and 2 are complete for review: shared architecture is in place, and `/services/custom-software-development` is live in the local build with correct metadata, conservative copy, working CTAs, and no impact on Phase 1/2 SEO foundations or existing page layouts. Ready for human review before Stage 3 (Services overview).
