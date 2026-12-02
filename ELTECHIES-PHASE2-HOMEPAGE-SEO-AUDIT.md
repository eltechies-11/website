# ELtechies – Phase 2 Homepage SEO Optimisation  
## Audit and Recommendations Only

**Date:** 30 November 2026  
**Website audited:** https://eltechies.com/  
**Scope:** Homepage SEO assessment + implementation plan  
**Code changes in this phase?** None (audit/report only)  
**Service landing pages?** Not started (deferred to later phase)

### Business context used for this audit

- ELtechies is a **software development company** seeking **qualified enquiries**, not vanity traffic.
- Priority markets: India, USA, UK, Canada, Australia, and other international English-speaking markets.
- Priority services:
  1. Custom Software Development  
  2. Web Application Development  
  3. Mobile App Development  
  4. SaaS Development  
  5. AI Development  
  6. Cloud & DevOps  
  7. MVP Development  

### Evidence sources

- Live homepage HTML fetched from `https://eltechies.com/` (30 Nov 2026)
- Homepage composition: `src/app/page.tsx`
- Content source of truth: `src/content/site.ts`
- Metadata: `src/app/layout.tsx`
- Components: `Hero.tsx`, `Services.tsx`, `Portfolio.tsx`, `Testimonials.tsx`, `About.tsx`, `Approach.tsx`, `Process.tsx`, `CTA.tsx`, `Connect.tsx`, `Header.tsx`, `Footer.tsx`, `BrandLogo.tsx`, `SectionHeading.tsx`

### Critical business rules applied

- Do **not** invent testimonials, reviews, ratings, client identities, results, awards, or certifications.
- Existing homepage testimonials are **not genuine** and must **not** be treated as real social proof.
- Avoid keyword stuffing and generic AI marketing language.
- Preserve existing brand identity and design direction in all recommendations.
- Do **not** implement changes in this phase.

---

## A. Current homepage SEO assessment

### Overall verdict

The homepage is a clean, well-structured marketing page with solid UX bones and real portfolio proof (live apps/store links). After Phase 1, technical crawl basics and asset weight are improved.

**Commercially and for SEO hire-intent, the homepage is underpowered.**

A buyer searching for a software development company will not clearly see, within five seconds:

1. That ELtechies is a company they can hire for software development.
2. Which priority services are offered (SaaS and MVP are missing).
3. Why ELtechies is a safer choice than alternatives.
4. A strong path from service interest → enquiry.

Current positioning leans toward soft craft language (“software built carefully…”, “IT startup”, “thoughtful product work”) rather than commercial search intent (“custom software / web / mobile development company”).

### Current metadata (live)

| Element | Current value | Notes |
| --- | --- | --- |
| Title | `ELtechies \| Web, Mobile & Custom Software` (41 chars) | Brand-led; weak vs commercial “development company” queries |
| Meta description | `ELtechies is an IT startup that designs and builds web applications, mobile apps, and custom software for teams that need clear thinking and reliable delivery.` (159 chars) | Readable, but “IT startup” softens commercial trust |
| Canonical | `https://eltechies.com/` | Correct apex |
| Robots | `index, follow` | Correct |
| OG title/description | Mirrors title/description | Same commercial weakness |
| OG image | `https://eltechies.com/images/og-default.jpg` (1200×630) | Phase 1 improvement — good |
| Structured data | **None** (`application/ld+json` absent) | Missing Organization / WebSite |
| `lang` | `en` | Appropriate for target markets |

### Current heading hierarchy (live)

| Level | Count | Content |
| --- | --- | --- |
| H1 | 1 | `Software built carefully for the way you work.` |
| H2 | 8 | What we build; Products we've designed and shipped.; What partners say after we ship.; About title; Approach title; Process title; CTA title; Contact title |
| H3 | 18 | 5 services, 4 projects, 4 approach items, 4 process steps, Project inquiry |

**Hierarchy quality:** Technically valid (single H1). Commercially weak H1; several H2s are brand/process-focused rather than buyer-intent focused.

### Current homepage section order

From `src/app/page.tsx`:

1. Hero  
2. Services  
3. Portfolio (homepage block)  
4. Testimonials (**not genuine** — credibility risk)  
5. About  
6. Approach (“Why work with us”)  
7. Process  
8. Mid-page CTA  
9. Contact / Connect form  

### Current hero messaging

- Eyebrow: `Web · Mobile · Custom Software`
- H1: `Software built carefully for the way you work.`
- Support: designs/develops web platforms, mobile apps, custom software for “teams”
- Primary CTA: `Let's Talk` → `/#contact`
- Secondary CTA: `View Portfolio` → `/portfolio`

### Current service coverage on homepage

Present as short non-linked cards:

- Web Development  
- App Development  
- Custom Software Development  
- Cloud & DevOps  
- AI / ML Solutions  

**Missing from homepage services list (but priority for business):**

- SaaS Development  
- MVP Development  

Also: titles use shortened forms (“Web Development”, “App Development”) rather than clearer commercial labels (“Web Application Development”, “Mobile App Development”).

### Strengths already present

1. Clear single H1 and logical section scaffolding.
2. Real portfolio with public product/store links (high-value proof).
3. Multiple enquiry paths: form, email, phone, WhatsApp.
4. Process section is understandable for non-technical buyers.
5. Phase 1 technical basics (canonical, robots, optimized assets, OG image) are in place.
6. Mobile layout patterns (stacked CTAs, responsive grids) are already designed in.
7. Content is mostly editable from one file (`src/content/site.ts`) — good for Phase 2 implementation later.

### Weaknesses that block qualified SEO enquiries

1. Title/H1/description do not match commercial search intent.
2. “IT startup / new IT startup” framing reduces hire-confidence.
3. Service cards are thin and **not clickable** (no internal links to future service pages; no in-page depth).
4. SaaS and MVP absent.
5. Fake testimonials undermine trust if left live.
6. Differentiation is generic (clear engineering, transparent communication — industry clichés).
7. No FAQs, no engagement model clarity, no tech/stack honesty beyond soft claims.
8. No Organization/WebSite schema.
9. Homepage portfolio block overlaps `/portfolio` (future cannibalisation risk if both stay thin/identical).
10. Contact form collects little qualification data (name/email/company/message only).

---

## B. Specific problems and improvement opportunities

| ID | Problem | Why it matters | Severity | Primary files / URLs |
| --- | --- | --- | --- | --- |
| P1 | Title under-targets commercial intent | Harder to win/compete for “software development company” style queries and CTR | Critical | `layout.tsx`, live `<title>` |
| P2 | Meta description leads with “IT startup” | Softens commercial trust; weaker SERP persuasion for buyers | Critical | `site.ts` `description`, `layout.tsx` |
| P3 | H1 is craft-focused, not hire-intent | 5-second clarity for buyers is incomplete; weak on-page relevance | Critical | `site.ts` hero, `Hero.tsx` |
| P4 | Fake testimonials presented as real partner feedback | Trust/E-E-A-T risk; can damage conversions and brand credibility | Critical | `site.ts` testimonials, `Testimonials.tsx`, homepage section |
| P5 | Service cards not linked / no path to deeper service intent | Missed internal linking and conversion from interest → enquiry/service depth | Critical | `Services.tsx` |
| P6 | SaaS + MVP missing on homepage | Priority services invisible to buyers and search relevance | Important | `site.ts` services |
| P7 | Service copy is thin (1 sentence each) | Insufficient commercial depth for search intent or sales clarity | Important | `site.ts` services |
| P8 | About section emphasizes “new IT startup” | Undercuts “company you can hire” positioning | Important | `site.ts` about |
| P9 | No structured data on homepage | Missed entity clarity for Google (Organization/WebSite) | Important | `layout.tsx` / homepage |
| P10 | CTA language is soft (“Let’s Talk”) | Less enquiry-oriented than “Discuss your project” / “Request a consultation” | Important | hero, header, CTA |
| P11 | Ideal customer poorly defined | “Teams” is vague; reduces relevance for founders/ops/product buyers | Important | hero support, about, services intro |
| P12 | Homepage vs `/portfolio` near-duplicate block | Keyword/content cannibalisation risk | Important | `Portfolio.tsx`, `site.ts` work |
| P13 | No FAQ block for commercial objections | Missed long-tail intent and conversion reassurance | Important | homepage structure |
| P14 | Form lacks service/phone qualification fields | Weaker lead quality and follow-up | Optional/Important | `InquiryForm.tsx` |
| P15 | No LinkedIn / privacy link near contact | Weak for international trust and LinkedIn lead channel | Optional | Footer/Connect |
| P16 | Meta keywords include weak terms | Low impact (mostly ignored) but noisy | Optional | `layout.tsx` keywords |
| P17 | Hero alt uses tagline, not commercial context | Minor image SEO / a11y opportunity | Optional | `Hero.tsx` |
| P18 | Approach differentiators are generic | Weak competitive positioning | Important | `site.ts` approach |

---

## C. Recommended homepage title and meta description

### Recommended title

**Option A (preferred):**  
`ELtechies | Custom Software, Web & Mobile App Development`

**Option B:**  
`Custom Software Development Company | ELtechies`

**Guidance:**

- Keep brand visible.
- Include 1–2 priority commercial themes (custom software + web/mobile).
- Stay roughly 50–60 characters where practical.
- Do **not** pack all seven services into the title.

**Suggested live choice:** Option A (balanced brand + commercial clarity).

### Recommended meta description

**Recommended:**  
`ELtechies builds custom software, web applications, mobile apps, SaaS products, and MVPs for startups and growing businesses. Talk to our team about your next build.`

**Why this works:**

- States what you do and who you help.
- Naturally includes priority services without stuffing.
- Ends with an enquiry-oriented CTA.
- Avoids “IT startup” language.
- Fits a practical SERP length (~150–160 chars depending on exact wording).

### Open Graph / Twitter alignment

Mirror the new title/description (or a slightly shorter Twitter description). Keep the Phase 1 `og-default.jpg`.

---

## D. Recommended H1 and heading structure

### Recommended H1

**Preferred:**  
`Custom software, web apps, and mobile products built for real business workflows.`

**Alternative (more company-led):**  
`Software development partner for custom web, mobile, and SaaS products.`

**Rules for H1:**

- One H1 only (keep current pattern).
- Make “what you hire us for” obvious.
- Keep brand voice careful/clear — not hype.
- Do not keyword-stuff all seven services into the H1.

### Recommended supporting hero sentence

`We help startups and growing companies design, build, and launch custom software, web applications, mobile apps, SaaS products, and MVPs—with clear communication and dependable delivery.`

### Recommended H2 structure (section map)

Keep design sections, improve commercial wording:

| Section | Current H2 | Recommended H2 direction |
| --- | --- | --- |
| Services | What we build | `Software development services for product and business teams` |
| Portfolio teaser | Products we've designed and shipped. | Keep similar; optionally `Live products we've designed and shipped` |
| Testimonials | What partners say… | **Remove section** until real quotes exist; replace with truthful proof block if needed |
| About | A focused technology partner… | `About ELtechies — a software development company` (or similar natural wording) |
| Approach | How we approach every engagement. | `Why teams choose ELtechies` (only if claims remain truthful/specific) |
| Process | A simple path from idea to release. | Keep (clear and useful) |
| CTA | Have an idea or project in mind? | `Ready to discuss your software project?` |
| Contact | Tell us what you’re building. | Keep / minor tighten |

### Recommended H3 patterns

- Service H3s should use clear commercial names, e.g.:
  - Custom Software Development  
  - Web Application Development  
  - Mobile App Development  
  - SaaS Development  
  - AI Development  
  - Cloud & DevOps  
  - MVP Development  
- Portfolio project titles can remain product names (good).
- Process step H3s can remain as-is.

---

## E. Recommended homepage content structure (section by section)

Preserve visual identity. Change messaging, hierarchy of proof, and commercial clarity—not the design system.

### 1) Hero (`#home`)

**Job:** In 5 seconds, answer: what you do, who you help, what to do next.

**Keep:** Banner visual, brand mark, two-CTA pattern, compact centered layout.  
**Change:** Eyebrow/H1/support copy toward hire-intent.  
**Primary CTA:** enquiry-focused.  
**Secondary CTA:** portfolio (proof).

**Suggested eyebrow:** `Custom Software · Web · Mobile · SaaS · MVP`

### 2) Services (`#services`)

**Job:** Map buyer intent to priority services.

**Recommendations:**

- Expand to all 7 priority services (add SaaS + MVP).
- Rename shortened labels to clearer commercial names.
- Slightly richer descriptions (2–3 sentences max each): who it’s for + outcome + example use-case type.
- Make each card a link:
  - For now (before service pages exist): link to `/#contact` with a query/hash strategy **or** anchor + preselected message guidance.
  - Preferred later (Phase 3): link to `/services/[slug]`.
- Add one short intro sentence naming startups, founders, and growing businesses (India + international).

**Do not** write essay-length service pages on the homepage; keep homepage as a hub.

### 3) Portfolio teaser (`#work`)

**Job:** Proof you ship real products.

**Keep:** Live product/store links and real project summaries.  
**Improve:**

- Add one line clarifying these are live products (not concept mockups).
- Differentiate homepage teaser from `/portfolio` (shorter intro + “See all work” link). Avoid identical H2 + identical supporting paragraph.
- Optional later: 1 factual outcome per project **only if true and approved** (do not invent metrics).

### 4) Testimonials (current)

**Job today:** Fake social proof — **remove**.

**Recommendation:**

- Remove the testimonials section from the homepage until genuine, permissioned quotes exist.
- Temporary truthful alternatives:
  - “How we work” proof points tied to process
  - Portfolio highlights
  - Contact channels / response expectations (only if accurate)
  - Optional: “Built and shipped” strip listing real product names already on the site

**Do not** replace with invented quotes.

### 5) About (`#about`)

**Job:** Establish company identity and fit.

**Rewrite direction:**

- Lead as a software development company/partner (not “new IT startup”).
- State who you serve (startups, founders, growing businesses).
- Mention base in Ahmedabad, Gujarat, and that you work with international clients **only if true**.
- Keep mission short and concrete.

### 6) Approach / Why us (`#approach`)

**Job:** Differentiation without fluff.

**Rewrite each point to be specific and testable**, for example themes you can truthfully support:

- Workflow-first discovery before build  
- Clear milestones and regular demos  
- Maintainable architecture over short-term hacks  
- Practical AI only where it creates operational value  

Avoid empty claims (“world-class”, “end-to-end excellence”, “cutting-edge”) unless substantiated.

### 7) Process (`#process`)

**Job:** Reduce buying anxiety.

**Keep structure** (Understand → Plan → Build → Launch & support).  
Optional small additions:

- What you need from the client at each stage  
- That sales replies with next steps (already implied in contact copy)

### 8) Mid-page CTA

**Job:** Convert interest after proof.

Recommended message: discuss project / request a conversation about scope.  
Keep single primary button to `#contact`.

### 9) Contact (`#contact`)

**Job:** Convert qualified enquiries.

**Keep:** form + email + phone + WhatsApp (strong for India/international).  
**Improve copy:** set expectation (“project goals, timeline, and constraints”).  
**Later (Phase 6):** optional fields for service interest / phone.  
**Add:** privacy note link when privacy page exists; LinkedIn company link if available.

### 10) Optional FAQ block (recommended for Phase 2 implementation)

Place before contact or after process. 4–6 truthful FAQs, e.g.:

- What types of projects do you take?
- Do you build MVPs and SaaS products?
- How do engagements usually start?
- Do you work with clients outside India?
- What do you need to share for an initial discussion?

No invented case studies inside FAQs.

---

## F. Recommended primary and secondary CTAs

### Primary CTA (header + hero + mid-page)

**Preferred labels:**

1. `Discuss your project` (best commercial clarity)  
2. `Request a project conversation`  
3. Keep `Let's Talk` only if brand prefers softer tone — but pair with stronger supporting copy

**Destination:** `/#contact` (homepage)  
Later: dedicated `/contact` page optional.

### Secondary CTA

**Preferred:** `View our work` / keep `View Portfolio` → `/portfolio`

### Supporting micro-CTAs

- Service cards → future service pages (Phase 3) or contact with service context
- Portfolio “See all work” → `/portfolio`
- WhatsApp/phone remain useful secondary conversion paths (especially mobile)

### CTA placement recommendations

| Location | Recommendation |
| --- | --- |
| Header | Keep prominent primary CTA |
| Hero | Primary + secondary |
| After portfolio proof | Mid-page CTA (already present) — strengthen wording |
| After process | Optional short CTA line |
| Contact section | Form submit remains final conversion |
| Footer | Keep contact details; optional primary CTA text link |

Avoid adding many competing CTA styles; keep the existing button system.

---

## G. Internal linking recommendations

### Current state

Internal links are mostly:

- Hash nav: `/#home`, `/#services`, `/#about`, `/#contact`
- `/portfolio`, `/careers`
- External portfolio product/store links

Service cards have **no links**.

### Homepage linking plan (Phase 2 now / Phase 3 ready)

1. **Services hub behavior**
   - Phase 2 (no service pages yet): each service card can link to `/#contact` and suggest the service name in the message placeholder, **or** link to in-page anchors if you add service IDs.
   - Phase 3: each card links to:
     - `/services/custom-software-development`
     - `/services/web-application-development`
     - `/services/mobile-app-development`
     - `/services/saas-development`
     - `/services/ai-development`
     - `/services/cloud-devops`
     - `/services/mvp-development`

2. **Portfolio**
   - Homepage teaser → `/portfolio`
   - Later case studies → `/portfolio/[project]` from both homepage and portfolio

3. **About / Careers**
   - Keep careers link for hiring; do not let careers messaging dominate commercial homepage SEO.

4. **Contact**
   - All commercial CTAs converge to contact until service pages exist.

5. **Cannibalisation control**
   - Homepage = company + services overview + proof + enquiry
   - `/portfolio` = deeper work index
   - Future service pages = commercial intent depth
   - Do not repeat identical long service essays on homepage and service pages

### Anchor text guidance

Use natural anchors:

- “custom software development”
- “mobile app development”
- “view portfolio”
- “discuss your project”

Avoid repetitive exact-match spam.

---

## H. Prioritised implementation plan

### Critical (do first in Phase 2 implementation)

1. **Rewrite title + meta description** (and align OG/Twitter).  
2. **Rewrite hero eyebrow, H1, support copy** for hire-intent clarity.  
3. **Remove fake testimonials section** from homepage (and content config), or gate it until real quotes exist.  
4. **Strengthen primary CTA wording** toward project enquiry.  
5. **Update About copy** to remove weak “new IT startup” framing; position as a software development company/partner.  
6. **Add SaaS + MVP** to homepage services list with clear names/descriptions.

### Important (high value, still Phase 2)

7. Rename service labels to commercial names (Web Application Development, Mobile App Development, etc.).  
8. Enrich service blurbs slightly (still concise).  
9. Make service cards linkable (contact for now; service URLs later).  
10. Differentiate homepage portfolio intro from `/portfolio` page copy; add clear “See all work”.  
11. Tighten Approach points into specific, truthful differentiators.  
12. Add homepage FAQ section (truthful only).  
13. Add basic **Organization + WebSite** JSON-LD (fact-based only: name, url, logo, contact points, area served if true).  
14. Improve contact section microcopy for qualification (“share goals, timeline, constraints”).

### Optional (nice to have / later in Phase 2 or Phase 6)

15. Add LinkedIn company link in footer/contact (when URL confirmed).  
16. Add privacy notice near form (when privacy page exists).  
17. Add optional form fields: phone, service interest.  
18. Improve hero image alt toward descriptive commercial context (without stuffing).  
19. Remove or ignore low-value `keywords` metadata.  
20. Light mobile copy pass: shorten long paragraphs; ensure CTA labels remain clear on small screens.

### Explicitly out of scope for Phase 2 implementation

- Creating service landing pages (Phase 3)
- Blog content (Phase 5)
- GA4/GTM events (Phase 6)
- Design system overhaul
- Inventing metrics, awards, or testimonials

---

## Keyword and search-intent notes (homepage role)

### Homepage should target (overview intent)

- Software development company (brand + category)
- Custom software development (overview)
- Web / mobile app development (overview)
- Supporting mentions: SaaS, MVP, AI, Cloud/DevOps

### Homepage should **not** try to fully rank alone for every head term

Deep commercial pages (Phase 3) should own:

- “Custom Software Development Company”
- “Mobile App Development Company”
- etc.

Homepage supports those pages via clear service links and entity branding.

### Cannibalisation risks to manage

| Risk | Mitigation |
| --- | --- |
| Homepage services vs future service pages | Homepage = short summaries + links; service pages = full commercial content |
| Homepage portfolio vs `/portfolio` | Different intros; homepage teaser only |
| Soft brand slogans vs commercial queries | Keep tagline in brand places; don’t force it as H1/title |

Natural inclusion beats stuffing. Prefer clear sentences over keyword lists.

---

## Trust, credibility, and differentiation assessment

### Current trust assets that are real

- Live portfolio products with public websites/store listings
- Visible contact channels (email/phone/WhatsApp)
- Clear process narrative
- Ahmedabad location disclosure

### Current trust liabilities

- Non-genuine testimonials presented as partner feedback (**remove**)
- “New IT startup” language
- Generic differentiators
- No verifiable team/client proof beyond products
- No schema entity

### Differentiation opportunity (truth-based)

Lean into what is already evidenced:

- You ship real consumer/mobile products that are publicly installable/usable.
- You emphasize workflow clarity and maintainable delivery (if operationally true).
- You offer a practical path from idea → MVP → product iteration.

Do not claim enterprise scale, awards, or client logos you do not have.

---

## Image SEO and mobile readability

### Image SEO (current)

| Image | Alt status | Recommendation |
| --- | --- | --- |
| Dark hero | Present (tagline-based) | Keep meaningful; optionally more descriptive of banner content |
| Light hero | Empty + `aria-hidden` | OK (decorative duplicate) |
| Logos | Present / hidden duplicate | OK |
| Portfolio images | Strong descriptive alts | Keep |

No need for keyword-stuffed alts.

### Mobile content experience

Current implementation already supports:

- Responsive hero/CTAs
- Stacked service cards
- Mobile nav
- Large tap targets on primary buttons

Phase 2 content recommendations should keep paragraphs short, maintain one primary CTA per section, and avoid adding dense text walls that hurt mobile scanning.

---

## Structured data recommendations (homepage)

Add only factual markup later in implementation:

1. **Organization**
   - name, url, logo
   - contactPoint (sales email/phone)
   - address (Ahmedabad, Gujarat) if publicly intended
   - sameAs (LinkedIn) when available
2. **WebSite**
   - name, url, publisher/organization link
3. Optional later: `Service` on service pages (not homepage spam of seven Service entities with thin text)

Do **not** add Review/AggregateRating.  
Do **not** fabricate LocalBusiness richness.

---

## Suggested Phase 2 implementation sequence (when approved)

1. Content updates in `src/content/site.ts` (title/description/hero/about/services/CTA).  
2. Remove testimonials from `page.tsx` + content config.  
3. Services component: naming, optional links, SaaS/MVP cards.  
4. Metadata sync in `layout.tsx` (if not fully driven by siteConfig).  
5. Add FAQ section component + content.  
6. Add Organization/WebSite JSON-LD.  
7. Differentiate portfolio teaser copy.  
8. QA: desktop/mobile, CTAs, form still works, no design regression.  
9. Re-crawl/check title/H1/meta on production after deploy.

---

## Deliverable checklist

| Deliverable | Status in this report |
| --- | --- |
| A. Current homepage SEO assessment | Complete |
| B. Problems and opportunities | Complete |
| C. Recommended title + meta description | Complete |
| D. Recommended H1 + heading structure | Complete |
| E. Section-by-section content structure | Complete |
| F. Primary/secondary CTAs | Complete |
| G. Internal linking recommendations | Complete |
| H. Prioritised implementation plan | Complete |

---

## Final note

Phase 2 should make the homepage unmistakably a **software development company enquiry page** with truthful proof—not a soft startup brochure with fabricated social proof.

No website files were modified for this audit except creation of this report file as requested.

**Await approval before implementing Phase 2 changes.**

---

*End of Phase 2 homepage SEO audit.*
