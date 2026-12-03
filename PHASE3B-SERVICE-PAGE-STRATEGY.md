# ELtechies Phase 3B — Detailed Service Page SEO Strategy

**Date:** 2 December 2026  
**Mode:** Strategy and content planning only (no source code changes)  
**Inputs:** Phase 3A architecture audit (`PHASE3A-WEBSITE-ARCHITECTURE-AUDIT.md`), repository content (`src/content/site.ts`, marketing components), free web/SERP research  
**Deliverable only:** this Markdown report

### How to read this document

| Label | Meaning |
| --- | --- |
| **Research finding** | Observed from SERP sampling, competitor page inspection, or repository inspection |
| **Recommendation** | Proposed strategy for later implementation |
| **Assumption** | Reasonable planning assumption; not verified as company fact |
| **Business confirmation needed** | Requires owner approval before copy or build |

Quantitative keyword volumes, difficulty scores, CPC, and traffic estimates are **unavailable** from Keyword Planner / Ahrefs / Semrush in this engagement. Third-party blog “volume” tables were **not** treated as reliable metrics and are not reproduced here as facts.

---

## 1. Executive summary

ELtechies currently markets services only on the homepage (`/#services` via `src/content/site.ts` + `src/components/Services.tsx`). There is **no** `/services` hub and **no** individual service landing pages (Phase 3A finding; live `/services` returns 404).

This Phase 3B strategy recommends a greenfield `/services` tree aligned with Phase 3A:

- Hub: `/services`
- Child pages under `/services/{slug}`
- Homepage service cards retargeted from `/#contact` to matching service URLs
- Nav “Services” moved from `/#services` to `/services` (keep homepage teaser section)

**Agreed release priorities are endorsed**:

| Release | Pages | Verdict |
| --- | --- | --- |
| First (7 + hub) | Custom, Web, Mobile, SaaS, MVP, Dedicated Teams, AI + `/services` | **Proceed first** — strongest commercial/investigation intent and clearest buyer problems |
| Second (3) | Maintenance, QA, UI/UX | **Proceed after first release is implemented and reviewed** — timing depends on content readiness, business priorities, and implementation capacity—not solely on rankings or conversions |
| Conditional SEO pages (2) | Cloud & DevOps, Desktop | **Dedicated landing pages postponed** — both remain commercial capabilities; Cloud stays project-dependent; Desktop is available but lower SEO priority until platforms/tech advertising detail is ready |

**Service availability vs SEO priority:** A capability can be offered commercially without an immediate dedicated SEO landing page. Cloud & DevOps and Desktop remain part of ELtechies’ service inventory even while their dedicated pages wait. SEO as a service remains excluded from this strategy.

**Differentiation opportunity (research finding + recommendation):** Most competing service pages compete on headcount, certifications, invented metrics, and “enterprise” claims. ELtechies can differentiate with transparent delivery (core founding team + specialist network), remote collaboration clarity, practical scope language, and portfolio-linked proof—without inventing history, ratings, or outcomes.

**SEO constraint:** Preserve Phase 1 (`robots.ts`, `sitemap.ts`, apex canonicals) and Phase 2 homepage SEO. Extend sitemap when pages ship; do not weaken existing homepage commercial messaging—deepen it on child pages instead.

---

## 2. Keyword research methodology and limitations

### 2.1 Methods used (research findings)

1. **SERP sampling** via web search for primary commercial phrases (e.g. custom software development company, SaaS development company, MVP development for startups, hire dedicated development team India, mobile app development Flutter React Native, AI/ML development Python).
2. **Competitor page structure review** for recurring H2 themes, FAQs, CTAs, and claim patterns (NetSolutions, MetaCTO, Codoid, Orion, MultiGenesys, Appriux, Presta, TechTeamsOnline, QA Madness, Techuz, LiveBird, Gridwise, and similar).
3. **Repository baseline** from Phase 3A and `src/content/site.ts` (current service titles, homepage FAQ themes, portfolio categories).
4. **Intent classification** using standard commercial/transactional/informational categories (not volume-based ranking).

### 2.2 Methods attempted but unavailable

- Google Keyword Planner — not used (no paid ads account required/available per brief).
- Google Trends fetch — **unavailable** during research (HTTP 429).
- Ahrefs / Semrush / paid KD-CPC datasets — not used.

### 2.3 Limitations (explicit)

- **Search volume, KD, CPC, and traffic forecasts:** unavailable → not invented.
- SERP sampling is a **snapshot**, not a longitudinal ranking study.
- Competitor pages often publish unverifiable stats; those numbers are **not** reused as ELtechies claims.
- India vs international SERPs differ; strategy prioritises **English commercial intent** suitable for remote India + international buyers.

### 2.4 Keyword prioritisation rules (recommendation)

Prioritise phrases that:

1. Match a service ELtechies can deliver.
2. Show **commercial or transactional** intent (hire / company / services / develop / build).
3. Can own a unique page without cannibalising another planned URL.
4. Support honest differentiation (process, engagement model, stack clarity)—not fake authority signals.

Secondary/supporting themes belong in H2s, FAQs, and internal links—not as competing primary titles.

---

## 3. Overall service-page architecture

### 3.1 Confirmed site baseline (from Phase 3A / repo)

| Item | Location | Status |
| --- | --- | --- |
| Homepage services (7 cards) | `src/content/site.ts`, `Services.tsx` | Cards link to `/#contact` |
| Nav Services | `siteConfig.nav` | Points to `/#services` |
| Portfolio | `/portfolio` | Live products; reverse links to services absent |
| Careers | `/careers` | Not a sales path |
| Contact | `/#contact` + `Connect.tsx` / `InquiryForm.tsx` | Primary enquiry surface |
| Sitemap | `src/app/sitemap.ts` | `/`, `/portfolio`, `/careers` only |
| Service routes | — | None |

Homepage services present today: Custom, Web, Mobile, SaaS, AI, Cloud & DevOps, MVP.  
Absent from homepage cards (but in business capabilities): Dedicated Teams, Maintenance, QA, UI/UX, Desktop.

### 3.2 Recommended URL map

| Page | URL | Release |
| --- | --- | --- |
| Services overview | `/services` | First |
| Custom Software Development | `/services/custom-software-development` | First |
| Web Application Development | `/services/web-application-development` | First |
| Mobile App Development | `/services/mobile-app-development` | First |
| SaaS Development | `/services/saas-development` | First |
| MVP Development | `/services/mvp-development` | First |
| Dedicated Development Teams | `/services/dedicated-development-team` | First |
| AI Development | `/services/ai-development` | First |
| Software Maintenance & Support | `/services/software-maintenance` | Second |
| QA & Software Testing | `/services/software-testing-qa` | Second |
| UI/UX Design | `/services/ui-ux-design` | Second |
| Cloud & DevOps | `/services/cloud-devops` | Conditional (dedicated SEO page); commercially available project-by-project |
| Desktop Application Development | `/services/desktop-application-development` | Conditional (dedicated SEO page); commercially available; lower SEO priority |

**Slug note:** Aligns with Phase 3A proposed routes. Singular `dedicated-development-team` is acceptable if consistent sitewide; do not create both `-team` and `-teams` variants.

### 3.2.1 Service availability vs dedicated SEO pages (confirmed + recommendation)

| Capability | Commercial availability | Dedicated SEO landing page |
| --- | --- | --- |
| First-release services (7) | Available | First release |
| Maintenance, QA, UI/UX | Available independently and/or with development | Second release (after first release implemented and reviewed) |
| Cloud & DevOps | Available; scope assessed per project | Conditional / postponed until advertising boundaries are ready |
| Desktop Application Development | Available standalone or bundled | Conditional / postponed (lower SEO priority) |
| SEO services | **Excluded** from this strategy | No page |

Do **not** remove Cloud or Desktop from the overall business service inventory merely because their dedicated SEO pages are postponed. Hub or homepage copy may acknowledge them at a high level without shipping thin landing pages.

### 3.3 Page-type roles (recommendation)

| Type | Role |
| --- | --- |
| `/` homepage | Brand + commercial overview; short service teasers; FAQ; contact |
| `/services` hub | Index of all public services + who we help + how engagement works |
| Child service pages | Intent-matched depth, FAQs, related services, CTA to contact |
| `/portfolio` | Proof surface; link from relevant service pages |
| `/#contact` | Shared conversion endpoint until/unless `/contact` is created |

### 3.4 Homepage card linking (recommendation)

When a matching child page exists, retarget cards:

| Homepage card id (`site.ts`) | Target URL |
| --- | --- |
| `custom-software` | `/services/custom-software-development` |
| `web-application` | `/services/web-application-development` |
| `mobile-app` | `/services/mobile-app-development` |
| `saas` | `/services/saas-development` |
| `mvp` | `/services/mvp-development` |
| `ai` | `/services/ai-development` |
| `cloud-devops` | Keep `/#contact` (or a short “discuss cloud needs” path) until a dedicated Cloud page ships; capability remains available project-by-project |

After second/conditional releases, add cards (or hub-only listings) for Dedicated Teams, Maintenance, QA, UI/UX, and optionally Desktop—**business confirmation** on homepage card count vs hub-only discovery (presentation choice, not service availability).

### 3.5 Shared page skeleton (recommendation — not identical copy)

All service pages should share chrome and conversion plumbing, but **section order and emphasis must differ by intent** (see §4–§6).

Common blocks to reuse conceptually (from Phase 3A components):

- Header / Footer / SiteAtmosphere
- Service hero (H1 + support + primary CTA)
- Problem → approach
- Capability / deliverable detail (service-specific)
- Engagement / collaboration model (founding team + specialists)
- Related services
- Page FAQ
- CTA → `/#contact` (or Enquiry form embed)
- Optional portfolio callouts where relevant

Preserve Phase 2 homepage uniqueness: homepage keeps overview depth; child pages own long-form commercial content.

### 3.6 Metadata / schema conventions (recommendation; preserve Phase 1–2)

Per service page:

- Unique `title` (use existing template `%s | ELtechies` from `layout.tsx`)
- Unique `description`
- Explicit `alternates.canonical` for that path
- OG title/description/url; shared default OG image acceptable initially (`siteConfig.assets.ogImage`)
- Add to `sitemap.ts` when live
- Optional later: `Service` + `BreadcrumbList` + page-level `FAQPage` JSON-LD (do not invent Review/AggregateRating)

---

## 4. First-release page specifications

### 4.0 Services overview — `/services`

**1. Page name:** Services  
**2. Proposed URL:** `/services`  
**3. Primary target keyword:** software development services  
**4. Supporting keyword themes:** custom software, web app development, mobile app development, SaaS, MVP, dedicated development team, AI development (index language, not twelve competing H1s)  
**5. Search intent:** Commercial investigation — “what can this company do?”  
**6. Target customer:** Founders, product owners, and business operators comparing remote software partners (India + international)  
**7. Customer problems:** Unclear vendor scope; fear of overselling; need one place to browse capabilities before enquiry  
**8. Proposed SEO title:** Software Development Services  
**9. Proposed meta description:** Explore ELtechies software development services—custom software, web and mobile apps, SaaS, MVPs, dedicated teams, and AI—then discuss your project with our team.  
**10. Proposed H1:** Software development services for startups and growing businesses  
**11–12. Outline + content direction:**

| Heading | Content direction |
| --- | --- |
| H1 + intro | Who ELtechies helps; remote delivery; founding team + specialist network (honest model) |
| H2: What we help you build | Card grid linking to first-release pages (and later releases as they ship) |
| H2: How we work remotely | Requirements, meetings, updates, time-zone collaboration—no “large permanent team” language |
| H2: Engagement options | Project builds vs dedicated roadmap support coordinated by the founding team with specialists as needed (high level; detail on Dedicated Teams page) |
| H2: Related proof | Link to `/portfolio` |
| H2: FAQ | Short hub FAQs |
| CTA | Discuss your project → `/#contact` |

**13. FAQs (suggested):**

- Do you work with clients outside India? → Yes; remote collaboration across time zones.  
- Are all developers permanent employees? → No. The founding team coordinates delivery and engages suitable developers and specialists according to project requirements.  
- Where do I start if I’m unsure which service I need? → Contact with goals/constraints; we recommend a path.

**14. CTA wording:** “Discuss your project” / “Tell us what you’re building”  
**15. Internal links:** All live service children; `/portfolio`; `/#contact`; homepage about/approach optionally  
**16. Technologies/deliverables:** None owned at hub level—point to children  
**17. Competitor observations:** Hubs often inflate logos/stats; better hubs clarify engagement model and link deep  
**18. Differentiation:** Transparent team model + clear remote process + no invented metrics  
**19. Business confirmation:** How the hub presents Cloud & Desktop while dedicated pages are postponed (brief capability notes vs omit from grid until pages exist)—without implying those services are unavailable

---

### 4.1 Custom Software Development

**1. Page name:** Custom Software Development  
**2. URL:** `/services/custom-software-development`  
**3. Primary keyword:** custom software development  
**4. Supporting themes:** custom software development company / services; bespoke business software; internal tools; portals; workflow systems; custom software vs off-the-shelf  
**5. Intent:** Transactional / commercial investigation  
**6. Target customer:** SMEs and product teams needing software that fits unique processes  
**7. Problems:** Off-the-shelf tools force workarounds; spreadsheets don’t scale; vendors overscope  
**8. SEO title:** Custom Software Development  
**9. Meta description:** Custom software for your operations—internal tools, portals, and workflows designed around how your team actually works. Discuss your build with ELtechies.  
**10. H1:** Custom software development for real business workflows  
**11–12. Outline:**

| Heading | Direction |
| --- | --- |
| H1 + support | Purpose-built systems; not generic productised packages |
| H2: When custom software is the right choice | Vs SaaS/off-the-shelf; operational uniqueness |
| H2: What we build | Internal tools, portals, workflow systems, integrations |
| H2: How we approach discovery | Requirements gathering, constraints, phased delivery |
| H2: Architecture and maintainability | Clear structure, ownership of code—**no invented SLAs** |
| H2: Related services | Web apps, SaaS, MVP, maintenance |
| H2: FAQ | |
| CTA | |

**13. FAQs:** Custom vs off-the-shelf; who owns the code (**confirm**); can you take over an existing codebase; remote delivery  
**14. CTA:** “Discuss a custom software project”  
**15. Internal links:** Web, SaaS, MVP, Maintenance, `/portfolio`, `/#contact`  
**16. Technologies:** Stack chosen per project—list only confirmed stacks (**business confirmation**). Directional examples to validate: web stacks already used on site (React/Next-style products in portfolio), APIs, databases—do not publish unsupported enterprise platforms  
**17. Competitors:** NetSolutions/MetaCTO-style pages push enterprise breadth + ROI claims  
**18. Differentiation:** Workflow-first framing; honest scoping; specialist network transparency  
**19. Confirm:** IP ownership wording; industries you will/won’t claim; whether integrations (ERP/CRM) can be named

**Dedicated page justified?** Yes — cornerstone commercial term; homepage already positions it.

---

### 4.2 Web Application Development

**1. Page name:** Web Application Development  
**2. URL:** `/services/web-application-development`  
**3. Primary keyword:** web application development  
**4. Supporting themes:** web application development company; business web apps; portals; dashboards; progressive web apps (**only if offered**); web platforms  
**5. Intent:** Transactional / commercial  
**6. Target customer:** Teams needing browser-based products/tools (customer or internal)  
**7. Problems:** Marketing sites mistaken for apps; fragile prototypes; unclear architecture  
**8. SEO title:** Web Application Development  
**9. Meta description:** Web application development for business platforms, portals, and dashboards—clear architecture, maintainable code, and interfaces built around real tasks.  
**10. H1:** Web application development for business platforms and tools  
**11–12. Outline:**

| Heading | Direction |
| --- | --- |
| H1 | Distinguish web apps from brochure websites |
| H2: Types of web applications we build | Portals, dashboards, operational apps, customer platforms |
| H2: Product foundations | Auth, roles, data models, APIs |
| H2: UX for task-heavy interfaces | Link UI/UX service when live |
| H2: Delivery and collaboration | Remote demos, iteration |
| H2: Related | Custom software, SaaS, MVP, Mobile |
| FAQ + CTA | |

**13. FAQs:** Website vs web app; can you rebuild an MVP; browser support policy (**confirm**); international clients  
**14. CTA:** “Discuss your web application”  
**15. Links:** Custom, SaaS, MVP, Mobile, UI/UX (when live), `/portfolio`  
**16. Technologies:** Confirm public stack list (likely modern JS/TS web stacks given portfolio)—do not invent  
**17. Competitors:** India remote studios emphasise speed/cost; larger firms emphasise scale  
**18. Differentiation:** Task-centred UX + maintainable architecture language already in `site.ts`  
**19. Confirm:** PWA offering; admin-panel positioning vs full SaaS page

**Justified?** Yes — distinct from custom software (broader) and SaaS (subscription multi-tenant focus).

---

### 4.3 Mobile App Development

**1. Page name:** Mobile App Development  
**2. URL:** `/services/mobile-app-development`  
**3. Primary keyword:** mobile app development  
**4. Supporting themes:** iOS app development; Android app development; Flutter app development; React Native app development; native vs cross-platform  
**5. Intent:** Transactional / commercial investigation  
**6. Target customer:** Founders and businesses needing iOS/Android products or role-based mobile tools  
**7. Problems:** Wrong stack choice; store launch unknown; native vs cross-platform confusion  
**8. SEO title:** Mobile App Development  
**9. Meta description:** Mobile app development for iOS and Android—Native Android, Native iOS, Flutter, and React Native—focused on performance and usable flows. Talk to ELtechies.  
**10. H1:** Mobile app development for iOS and Android  
**11–12. Outline (must treat stacks distinctly):**

| Heading | Direction |
| --- | --- |
| H1 + intro | Customer-facing and role-based apps |
| H2: Native Android development | When native fits; platform considerations |
| H2: Native iOS development | When native fits; App Store path at high level |
| H2: Flutter development | Shared codebase benefits/trade-offs |
| H2: React Native development | Shared codebase benefits/trade-offs |
| H2: How we recommend a stack | Product goals, timeline, team skills—not one dogma |
| H2: Design, build, test, release | Tie to UI/UX + QA when those pages exist |
| H2: Related | MVP, Web, Maintenance |
| FAQ + CTA | |

**13. FAQs:** Native vs Flutter vs RN; do you submit to stores; maintenance after launch; can MVP start on one platform  
**14. CTA:** “Discuss your mobile app”  
**15. Links:** MVP, UI/UX, QA, Maintenance, `/portfolio` (Racquet Heroes / Intrsting are mobile-relevant **portfolio links**, not claimed as case metrics)  
**16. Technologies:** Native Android, Native iOS, Flutter, React Native — **confirmed in brief**; detail languages/tools only if approved  
**17. Competitors:** Codoid/Orion/eCorpIT structure pages by platform + comparison tables + heavy proof stats  
**18. Differentiation:** Honest stack-selection section; avoid fake device-lab/crash-rate claims  
**19. Confirm:** Wearables/TV; store ASO services; exact native languages to advertise

**Justified?** Yes — strong intent; homepage already lists it; portfolio supports mobile narrative without inventing outcomes.

---

### 4.4 SaaS Development

**1. Page name:** SaaS Development  
**2. URL:** `/services/saas-development`  
**3. Primary keyword:** SaaS development  
**4. Supporting themes:** SaaS development company; multi-tenant SaaS; subscription software development; SaaS MVP; billing integration  
**5. Intent:** Commercial / transactional (founders & product teams)  
**6. Target customer:** Teams building subscription products for multiple organisations/users  
**7. Problems:** Single-tenant prototypes that cannot sell B2B; missing roles/billing; unclear tenancy  
**8. SEO title:** SaaS Development  
**9. Meta description:** SaaS development for subscription products—user management, permissions, billing integrations, dashboards, and architecture shaped for iteration after launch.  
**10. H1:** SaaS development for subscription products that can grow  
**11–12. Outline (SaaS-specific requirements):**

| Heading | Direction |
| --- | --- |
| H1 | Multi-user product foundations |
| H2: What “SaaS development” includes here | Accounts, tenants/workspaces, permissions, core workflows, admin tooling |
| H2: User management and permissions | Roles, invites, access control |
| H2: Billing and subscriptions | Integrations direction (e.g. Stripe/Razorpay)—**confirm which you will name** |
| H2: Dashboards and admin tooling | Operator vs customer admin views |
| H2: Architecture for product evolution | Multi-tenancy concepts at plain-language level; avoid over-claiming “SOC2-ready” unless true |
| H2: From MVP to SaaS | Link MVP page—when to start lean vs multi-tenant early |
| FAQ + CTA | |

**13. FAQs:** SaaS vs custom web app; do you build billing; tenancy options explained simply; post-launch iteration  
**14. CTA:** “Discuss your SaaS product”  
**15. Links:** MVP, Web, Custom, AI (features), Dedicated Teams, Maintenance  
**16. Technologies:** Confirm publicly listable items (auth, billing providers, cloud hosts)—no unverified compliance badges  
**17. Competitors:** MultiGenesys/Appriux/Slacode emphasise tenancy + Stripe + RBAC in depth  
**18. Differentiation:** Practical SaaS foundations without enterprise compliance theatre; clear evolution path  
**19. Confirm:** Billing providers; SSO/SAML offering; white-label; any compliance language allowed

**Justified?** Yes — distinct commercial intent; already on homepage and homepage FAQ.

---

### 4.5 MVP Development

**1. Page name:** MVP Development  
**2. URL:** `/services/mvp-development`  
**3. Primary keyword:** MVP development  
**4. Supporting themes:** MVP development for startups; build an MVP; minimum viable product development; idea to MVP  
**5. Intent:** Transactional (startup / new product)  
**6. Target customer:** Founders and innovation teams validating an idea with a first release  
**7. Problems:** Overbuilding; no prioritisation; throwaway prototypes; unclear launch path  
**8. SEO title:** MVP Development  
**9. Meta description:** MVP development from idea validation and feature prioritisation through design, build, testing, launch, and iteration—scoped tightly for real-user learning.  
**10. H1:** MVP development to test your idea with a focused first release  
**11–12. Outline (full lifecycle required):**

| Heading | Direction |
| --- | --- |
| H1 | Focused first versions |
| H2: Idea validation and problem framing | What must be true for the MVP to teach you something |
| H2: Feature prioritisation | Must / later / out of scope |
| H2: Product planning | Success signals, constraints, timeline honesty |
| H2: Design | Key flows before polish |
| H2: Development | Production-minded foundation—not disposable junk (**claim carefully**) |
| H2: Testing | Basic quality before users |
| H2: Launch | Web and/or stores as relevant |
| H2: Iteration | Learn → next slice; link Maintenance / Dedicated Teams |
| FAQ + CTA | |

**13. FAQs:** How small should an MVP be; fixed scope vs flexible; web vs mobile first; what happens after launch  
**14. CTA:** “Discuss your MVP”  
**15. Links:** SaaS, Mobile, Web, UI/UX, QA, `/portfolio`  
**16. Technologies:** Chosen for speed-to-learning + future extensibility—confirm examples  
**17. Competitors:** Presta/Next Level/Founding Developers sell timelines + fixed prices aggressively  
**18. Differentiation:** Process clarity without guaranteed “2–4 week / $X” claims unless business approves published ranges  
**19. Confirm:** Whether any timeline/price bands may be published; “investor-ready” language (recommend avoid unless defined)

**Justified?** Yes — strong startup intent; already homepage + FAQ.

---

### 4.6 Dedicated Development Teams

**1. Page name:** Dedicated Development Teams  
**2. URL:** `/services/dedicated-development-team`  
**3. Primary keyword:** dedicated development team  
**4. Supporting themes:** hire dedicated developers; dedicated software development team; remote dedicated team; staff augmentation vs dedicated team  
**5. Intent:** Commercial / transactional (capacity buyers)  
**6. Target customer:** Companies needing ongoing product capacity without building a full local engineering org  
**7. Problems:** Freelancer churn; project-only vendors who disappear; unclear who is “on” the product  
**8. SEO title:** Dedicated Development Teams  
**9. Meta description:** Dedicated development support structured around your product roadmap, with the founding team coordinating suitable developers and specialists according to project requirements.  
**10. H1:** Dedicated development teams for ongoing product work  
**11–12. Outline (transparency required):**

| Heading | Direction |
| --- | --- |
| H1 | Ongoing product support shaped around your roadmap |
| H2: What “dedicated” means at ELtechies | Dedicated development support structured around your product roadmap, with the founding team coordinating suitable developers and specialists according to project requirements—not a permanently allocated large workforce or ready-made bench |
| H2: Core team and specialist network | **Mandatory honesty throughout:** founding team coordinates delivery; specialists engaged by project need—do not imply all developers are permanent employees or that a large team sits idle waiting |
| H2: Roles we can involve | Developers and specialist roles as needed (design, QA, etc.)—only list confirmable roles |
| H2: Team composition | Assembled according to project requirements, not a fixed “package of 10” permanent seats |
| H2: Communication and remote collaboration | Standups/updates/tools/time zones |
| H2: Engagement models | Dedicated roadmap support vs project delivery; how to start with a clear scope |
| H2: Related | Custom, Web, Mobile, Maintenance |
| FAQ + CTA | |

**13. FAQs:** How the founding team + specialist network works; who coordinates the work; overlap hours; minimum commitment (**confirm**); IP/code ownership  
**14. CTA:** “Talk about dedicated development support”  
**15. Links:** Custom, SaaS, Maintenance, QA, `/#contact`  
**16. Technologies:** Client-stack dependent  
**17. Competitors:** TechTeamsOnline/AX3 sell pods, pricing tables, BOT/EOR models  
**18. Differentiation:** Refuse fake headcount and “large permanent team” implications; explain founding-team coordination + specialist engagement clearly  
**19. Confirm:** Final approved public paragraph for the operating model; roles list; start sizes; management/coordination responsibilities

**Justified?** Yes — distinct buying mode from project pages; agreed first-release priority is correct.

---

### 4.7 AI Development

**1. Page name:** AI Development  
**2. URL:** `/services/ai-development`  
**3. Primary keyword:** AI development  
**4. Supporting themes:** AI/ML development; machine learning development; Python AI development; AI feature integration; practical AI for products  
**5. Intent:** Commercial investigation (often hype-heavy SERP)  
**6. Target customer:** Product teams wanting practical AI/ML features or integrations—not science-project theatre  
**7. Problems:** Demo-ware; unclear data readiness; overpromised “AI transformation”  
**8. SEO title:** AI Development  
**9. Meta description:** Practical AI and ML development—Python-based features and integrations where they reduce manual work or improve decisions. Discuss suitability with ELtechies.  
**10. H1:** Practical AI and ML development for real product needs  
**11–12. Outline (avoid exaggeration):**

| Heading | Direction |
| --- | --- |
| H1 | Value-first AI—only when useful |
| H2: Where AI helps (and where it doesn’t) | Clear fit / non-fit |
| H2: What we can support | Feature integration, ML workflows, automation assists—via relevant specialists |
| H2: Python and specialist delivery | Python + specialists engaged as needed |
| H2: Integration into existing products | APIs, workflows, human review loops |
| H2: Evaluation and responsibility | Measure usefulness; avoid “autonomous enterprise AI” hype |
| Related + FAQ + CTA | |

**13. FAQs:** Do you train custom foundation models? (**answer honestly—confirm**); LLM API integrations; data privacy handling at high level; PoC before production  
**14. CTA:** “Discuss an AI feature”  
**15. Links:** Custom, SaaS, Web, Dedicated Teams  
**16. Technologies:** Python; other libraries/APIs only if confirmed (OpenAI/Anthropic/etc. as integration options—not partnerships claimed)  
**17. Competitors:** Many pages claim agents, RAG, MLOps, vision, “500+ companies”  
**18. Differentiation:** Restraint + suitability framing matches homepage AI copy already in `site.ts`  
**19. Confirm:** Exact AI capabilities boundary (RAG, classical ML, CV, etc.); data handling statements

**Justified?** Yes — homepage service; demand is real; page must be conservative to protect trust.

---

## 5. Second-release page specifications

### 5.1 Software Maintenance & Support

**1. Page name:** Software Maintenance & Support  
**2. URL:** `/services/software-maintenance`  
**3. Primary keyword:** software maintenance and support  
**4. Supporting themes:** application maintenance services; software support services; bug fixes and enhancements; post-launch support  
**5. Intent:** Commercial (operations buyers) + supporting intent for build clients  
**6. Target customer:** Teams with live software needing ongoing care; clients after ELtechies builds  
**7. Problems:** Bus-factor risk; neglected dependencies; no owner after launch  
**8. SEO title:** Software Maintenance & Support  
**9. Meta description:** Software maintenance and support for live products—fixes, updates, and steady improvements. Available as ongoing support or alongside development engagements.  
**10. H1:** Software maintenance and support for products in production  
**11–12. Outline:**

| Heading | Direction |
| --- | --- |
| H2: What maintenance covers | Defects, dependency updates, small improvements, monitoring collaboration |
| H2: Independent maintenance engagements | **Confirmed available:** ELtechies accepts existing system management and maintenance, including software not originally built by ELtechies |
| H2: Support bundled with development | **Confirmed available:** post-launch care alongside or after ELtechies development engagements |
| H2: How we communicate | Prioritisation, response expectations—**no invented 24/7 SLA unless true** |
| Related | Custom, Web, Mobile, QA, Dedicated Teams |

**13. FAQs:** Can you maintain code another vendor built → Yes (confirmed); what’s in/out of maintenance vs new projects; reporting cadence  
**14. CTA:** “Talk about maintenance support”  
**15. Links:** QA, Dedicated Teams, Custom, Mobile, Web  
**16. Technologies:** Stack-agnostic within confirmed skills—name stacks only after advertising approval  
**17. Competitors:** EffectiveSoft/ISU emphasise SLAs, tiers, 24/7  
**18. Differentiation:** Clear bundled vs independent paths; honest coverage hours  
**19. Still confirm before advertising:** Support hours, severity definitions, and technical boundaries for accepted systems—not whether the service is offered

**Justified?** Yes — confirmed commercial capability; dedicated SEO page in second release after first release is implemented and reviewed (content readiness / capacity—not ranking gates).

---

### 5.2 QA & Software Testing

**1. Page name:** QA & Software Testing  
**2. URL:** `/services/software-testing-qa`  
**3. Primary keyword:** software testing and QA  
**4. Supporting themes:** QA services; manual testing; test automation; web and mobile testing  
**5. Intent:** Commercial (quality buyers) + bundled with builds  
**6. Target customer:** Teams needing release confidence; projects needing structured QA  
**7. Problems:** Bugs in production; no test strategy; automation theatre  
**8. SEO title:** QA & Software Testing  
**9. Meta description:** QA and software testing for web and mobile products—manual and structured testing support, as a standalone engagement or as part of development.  
**10. H1:** QA and software testing for dependable releases  
**11–12. Outline:**

| Heading | Direction |
| --- | --- |
| H2: Testing as part of development | **Confirmed available:** embedded QA as part of development engagements |
| H2: Independent QA engagements | **Confirmed available:** standalone testing without a full rebuild |
| H2: Manual and exploratory testing | |
| H2: Automation where it pays back | Only name tools after advertising approval |
| H2: Web and mobile coverage | Link Mobile/Web |
| FAQ + CTA | |

**13. FAQs:** Manual vs automation; when to automate; security/performance testing boundaries (**confirm technical scope before advertising**)  
**14. CTA:** “Discuss QA for your product”  
**15. Links:** Mobile, Web, SaaS, Maintenance, MVP  
**16. Technologies:** Confirm Playwright/Cypress/etc. before naming  
**17. Competitors:** QA Madness/Valtive specialise deeply; full-service dev shops often thin  
**18. Differentiation:** Dual mode (bundled + independent); avoid ISTQB/ISO claims unless true  
**19. Still confirm before advertising:** Automation stack and non-functional testing boundaries—not whether independent QA is offered

**Justified?** Yes — confirmed commercial capability; dedicated SEO page in second release after first release is implemented and reviewed.

---

### 5.3 UI/UX Design

**1. Page name:** UI/UX Design  
**2. URL:** `/services/ui-ux-design`  
**3. Primary keyword:** UI/UX design for software  
**4. Supporting themes:** product UI design; UX for web apps; mobile app UI/UX; SaaS UI design; wireframes and prototypes  
**5. Intent:** Commercial (design-led buyers) + supporting for build pages  
**6. Target customer:** Teams needing usable product interfaces, not only visual polish  
**7. Problems:** Pretty UI that fails tasks; missing empty/error states; design-dev handoff gaps  
**8. SEO title:** UI/UX Design  
**9. Meta description:** UI/UX design for web, mobile, and SaaS products—flows, interfaces, and prototypes shaped around real user tasks, ready for development.  
**10. H1:** UI/UX design for software people can actually use  
**11–12. Outline:**

| Heading | Direction |
| --- | --- |
| H2: Design for products, not just marketing sites | |
| H2: Discovery and flows | |
| H2: UI design and prototypes | |
| H2: Design for web, mobile, and SaaS | Cross-links |
| H2: Design with development in mind | Handoff; same partner option |
| H2: Standalone design vs design+build | **Confirmed available both ways:** independent UI/UX engagements and design as part of development |
| FAQ + CTA | |

**13. FAQs:** Design-only projects → Yes (confirmed); tools (Figma—**confirm before naming**); redesign vs greenfield  
**14. CTA:** “Discuss product design”  
**15. Links:** Web, Mobile, SaaS, MVP, Custom  
**16. Deliverables:** Flows, wireframes, UI kits/prototypes—confirm detail level before advertising  
**17. Competitors:** Techuz/Design Studio emphasise SaaS dashboards and systems  
**18. Differentiation:** Task/role-centred design; integrate with ELtechies engineering  
**19. Still confirm before advertising:** Research depth, design-system engagements, brand/marketing design exclusions, and design tools—not whether standalone UI/UX is offered

**Justified?** Yes — confirmed commercial capability; dedicated SEO page in second release after first release is implemented and reviewed.

---

## 6. Conditional page specifications

These URLs remain in the proposed architecture. **Commercial availability is already confirmed**; what is conditional is the **dedicated SEO landing page**, not whether ELtechies offers the work.

### 6.1 Cloud & DevOps — CONDITIONAL DEDICATED PAGE

**Commercial availability (confirmed):** Offered on a project-dependent basis; scope must be assessed individually. Remains in the business service inventory even while a dedicated page is postponed.

**1. Page name:** Cloud & DevOps  
**2. URL:** `/services/cloud-devops`  
**3. Primary keyword:** Cloud and DevOps for product teams *(modifier intentional)*  
**4. Supporting themes:** CI/CD setup; deployment automation; cloud environments; release tooling  
**5. Intent:** Commercial, but SERP dominated by specialised DevOps consultancies  
**6. Target customer:** Teams whose product delivery needs environments/pipelines as part of a build  
**7. Problems:** Manual releases; environment drift; unclear cloud ownership  
**8. SEO title:** Cloud & DevOps  
**9. Meta description:** Cloud and DevOps support scoped to your product needs—environments, deployments, and release tooling assessed per project. Discuss requirements with ELtechies.  
**10. H1:** Cloud and DevOps support shaped around your project  
**11–12. Outline (conditional wording mandatory):**

| Heading | Direction |
| --- | --- |
| H2: What this page covers | Project-scoped cloud/DevOps—not a promise of a complete managed cloud offering without verified delivery scope |
| H2: Typical needs we assess | Environments, CI/CD, deployments, basic observability collaboration—stated only within assessed project scope |
| H2: How scope is decided | Assessment first; no blanket “we run your cloud 24/7” unless true |
| H2: How this pairs with development | Link Web/SaaS/Custom |
| FAQ emphasising assessment | |

**13. FAQs:** Is Cloud & DevOps available? → Yes, assessed per project (confirmed). Managed cloud breadth / which clouds? → **confirm before advertising specifics**.  
**14. CTA:** “Discuss cloud and release needs”  
**15. Links:** SaaS, Web, Custom, Maintenance  
**16. Technologies:** Name only confirmed clouds/tools (AWS/GCP/Azure/Vercel/GitHub Actions—**confirm each before naming**)  
**17. Competitors:** Gridwise/Illicus/Cloudsnap sell fixed-scope CI/CD products with prices  
**18. Differentiation:** Explicit “assessed per project” positioning—matches confirmed business constraint  
**19. Still confirm before publishing the dedicated page:** In-scope / out-of-scope advertising list, clouds/tools, and managed-ops boundaries—not whether the capability exists

**Dedicated SEO page justified?** **Conditionally / postponed.** Homepage already lists Cloud & DevOps (`site.ts`). A thin or over-claiming page would harm trust. Prefer keeping homepage/hub high-level mentions plus enquiry path until advertising boundaries are ready.

**Recommendation:** Keep the service in inventory; postpone the dedicated SEO page until scope language and tool lists are approved. Do not force parity with first-wave pages.

---

### 6.2 Desktop Application Development — CONDITIONAL DEDICATED PAGE

**Commercial availability (confirmed):** Available as a standalone or bundled service. Remains in the business service inventory. Currently a **lower SEO priority** for a dedicated landing page.

**1. Page name:** Desktop Application Development  
**2. URL:** `/services/desktop-application-development`  
**3. Primary keyword:** desktop application development  
**4. Supporting themes:** Windows desktop app development; cross-platform desktop apps; Electron/Flutter desktop (**only if true**)  
**5. Intent:** Niche transactional  
**6. Target customer:** Teams needing offline, hardware-adjacent, or workstation software  
**7. Problems:** Browser limits; offline needs; device peripherals  
**8. SEO title:** Desktop Application Development  
**9. Meta description:** Desktop application development for workflows that need a workstation app—scoped to platforms and technologies we can deliver confidently.  
**10. H1:** Desktop application development for workstation-first workflows  
**11–12. Outline:**

| Heading | Direction |
| --- | --- |
| H2: When desktop is the right fit | Offline, hardware, high-frequency ops |
| H2: Platforms we support | Advertise only after platforms are confirmed for public copy |
| H2: Technology options | Advertise only after frameworks are confirmed (do not list speculative stacks) |
| H2: Standalone or bundled | **Confirmed:** available alone or with other development work |
| H2: Related web/mobile products | Companion apps |
| FAQ + CTA | |

**13. FAQs:** Do you build desktop apps? → Yes (confirmed). Desktop vs web; auto-update support; hardware integration depth (**confirm technical boundaries before advertising**)  
**14. CTA:** “Discuss a desktop application”  
**15. Links:** Custom, Web, Maintenance  
**16. Technologies:** Platforms/frameworks require confirmation before advertising—not confirmation that the service exists  
**17. Competitors:** LiveBird/Diorbit/Qodeland show clear platform+framework matrices  
**18. Differentiation:** Publish a dedicated page only when platform/tech clarity matches honest delivery  
**19. Still confirm before publishing the dedicated page:** Platforms, frameworks, hardware integration claims, sample project types allowed in copy

**Dedicated SEO page justified?** **Lower priority / postponed**—not because the service is unavailable. Demand is narrower; a vague page underperforms and risks inaccurate tech claims. Until a stack matrix is approved for advertising, mention desktop at hub/custom-software level if needed and take enquiries via contact.

**Recommendation:** Keep desktop in the service inventory; postpone the dedicated SEO page; do not imply the capability was removed.

---

## 7. Competitor research and content gaps

**Competitor research limitation:** Named companies and observed page patterns in this section are **directional examples from a free SERP/research snapshot**. They are **not** a verified ranking of ELtechies’ closest competitors, a complete competitive set, or proof of those companies’ SEO performance. No additional competitor metrics were invented for this strategy.

### 7.1 Research findings — common SERP patterns

Across sampled service pages, recurring patterns include:

1. **Hero + metric strip** (years, projects, ratings, headcount)  
2. **Capability cards** and stack logos  
3. **Process steps** (discover → build → launch)  
4. **Engagement/pricing modules** (fixed price, pods, retainers)  
5. **FAQ blocks** aimed at featured snippets  
6. **Heavy social proof** (Clutch, ISO, CMMI, client logos)

### 7.2 Content gaps ELtechies can own (recommendation)

| Gap in typical competitor pages | ELtechies opportunity |
| --- | --- |
| Opaque “150 engineers” claims | Transparent founding team + specialist network |
| Generic identical service templates | Intent-specific outlines (especially SaaS, MVP, Dedicated, Mobile stacks) |
| Weak remote-collaboration detail | Explicit time-zone/meeting/update practices |
| AI hype | Practical suitability framing |
| Cloud oversell | Conditional, assessed scope |
| Thin internal linking | Hub ↔ services ↔ portfolio ↔ contact system |

### 7.3 Risks observed in competitor content (do not copy)

- Invented or unverifiable statistics  
- Compliance badges without substance  
- Guaranteed timelines/prices without scoping  
- Representing individual founder past work as agency case studies (**explicitly forbidden here**)

### 7.4 Example pages reviewed by service (directional snapshot only)

| Service | Example page patterns reviewed |
| --- | --- |
| Custom / Web | NetSolutions, MetaCTO, India remote studios (RapidCode, Lunexa, OmegaAPI) |
| Mobile | Codoid, Orion, eCorpIT |
| SaaS | MultiGenesys, Appriux, Slacode |
| MVP | Presta, Next Level Software, Founding Developers |
| Dedicated teams | TechTeamsOnline, AX3 |
| AI | GreeLogix, DevNexus (hype-heavy peers exist) |
| Maintenance / QA | EffectiveSoft, QA Madness |
| UI/UX | Techuz, Design Studio UI UX |
| Cloud | Gridwise, Illicus |
| Desktop | LiveBird, Diorbit |

---

## 8. Internal linking strategy

### 8.1 Structural links (recommendation)

```text
Header/Footer "Services" → /services
/services → all live child pages
Homepage /#services cards → matching /services/{slug}
Each child → 2–4 related children + /portfolio + /#contact
/portfolio → optional “Related services” later (not required for first release)
```

### 8.2 Suggested related-service map

| Page | Related services |
| --- | --- |
| Custom | Web, SaaS, MVP, Maintenance |
| Web | Custom, SaaS, MVP, UI/UX |
| Mobile | MVP, UI/UX, QA, Maintenance |
| SaaS | MVP, Web, AI, Dedicated Teams |
| MVP | SaaS, Mobile, Web, UI/UX |
| Dedicated Teams | Custom, SaaS, Maintenance, QA |
| AI | SaaS, Custom, Web |
| Maintenance | Custom, Web, Mobile, QA |
| QA | Web, Mobile, SaaS, MVP |
| UI/UX | Web, Mobile, SaaS, MVP |
| Cloud (if live) | SaaS, Web, Custom, Maintenance |
| Desktop (if live) | Custom, Maintenance |

### 8.3 Anchor text guidance (recommendation)

Use natural service names (“SaaS development”, “MVP development”)—avoid exact-match spam stuffed in every paragraph.

### 8.4 Homepage cannibalisation control (recommendation)

- Homepage service blurbs stay **one sentence** (`site.ts` style).  
- Child pages own problems, process, FAQs, and depth.  
- Do not duplicate full service essays on `/`.

### 8.5 Preserve Phase 1–2 SEO

- Keep apex host and robots allow rules.  
- Extend `sitemap.ts` when URLs go live.  
- Override canonical on every new page.  
- Do not replace homepage title/description gains from Phase 2 with generic wording.

---

## 9. Credibility and evidence requirements

### 9.1 Allowed now (recommendation)

- Clear service definitions and process descriptions  
- Remote collaboration practices  
- Founding team + specialist network model (approved wording)  
- Links to live portfolio projects already on `/portfolio`  
- Contact CTAs already supported by `InquiryForm` / `Connect`

### 9.2 Forbidden unless independently verified and approved

- Client counts, employee counts, years-in-business inflation  
- Ratings, awards, certifications  
- Revenue/ROI outcome claims  
- “Previous founder projects” presented as ELtechies deliveries  
- Fake case studies or testimonials

### 9.3 Evidence backlog (business confirmation)

Service **availability** for Maintenance, QA, UI/UX, Desktop, and project-dependent Cloud & DevOps is already confirmed (see §3.2.1 and §11). The backlog below is about **what may be advertised in copy**, not whether the services exist.

For service pages, approve whether any of the following can appear:

1. Named tech stack lists  
2. Engagement minimums or example timeline ranges  
3. IP ownership / contract norms  
4. Industries served  
5. Portfolio project ↔ service mapping labels  
6. Cloud/DevOps advertising boundaries (in-scope / out-of-scope language; tools/clouds to name)  
7. Desktop platform/tech matrix for public copy when the dedicated page is prioritised

---

## 10. Recommended implementation sequence

Aligned with agreed priorities; minor evidence-based notes included.

### Sequence A — Foundation (implementation phase later)

1. Approve service inventory + slugs + network-model wording  
2. Content registry + shared service template (per Phase 3A)  
3. Build `/services` hub  
4. Nav → `/services`; extend sitemap for hub  
5. Retarget homepage cards as child pages launch

### Sequence B — First release pages (content → build)

Suggested build/content order inside the wave (conversion + differentiation):

1. Custom Software Development  
2. Web Application Development  
3. Mobile App Development  
4. MVP Development  
5. SaaS Development  
6. Dedicated Development Teams  
7. AI Development  

**Why this sub-order:** Custom/Web/Mobile match broad commercial queries; MVP/SaaS capture product-company intent; Dedicated Teams is a distinct offer needing careful wording; AI last in wave to enforce conservative copy review.

### Sequence C — Second release

Follows after the **first release is implemented and reviewed**. Timing depends on content readiness, business priorities, and implementation capacity—**not** a requirement to wait for ranking or conversion performance data.

1. Software Maintenance & Support  
2. QA & Software Testing  
3. UI/UX Design  

Add homepage cards or keep hub-only—**confirm presentation**, not service availability (all three are confirmed offerings).

### Sequence D — Conditional dedicated SEO pages

Commercial availability is already confirmed for both. Dedicated pages remain lower priority / postponed:

1. Cloud & DevOps — after advertising scope boundaries and tool/cloud naming are approved  
2. Desktop — after platform/tech matrix is approved for public copy (lower SEO priority)

### Sequence E — SEO hardening

Schema (Service, Breadcrumb, FAQPage), related portfolio modules, canonical/OG QA, search console monitoring after launch. Preserve Phase 1 robots/sitemap/canonical foundations and Phase 2 homepage SEO when extending the sitemap and metadata.

**Adjustment note vs Phase 3A waves:** Phase 3A placed Dedicated Teams in a later “newly disclosed” wave and Cloud with AI. **Agreed Phase 3B priorities supersede that:** Dedicated Teams stays in first release; Cloud & Desktop dedicated pages stay conditional while the capabilities remain in inventory. This matches commercial intent research (dedicated-team queries are a separate buying mode) and the confirmed Cloud project-assessment constraint.

---

## 11. Confirmed facts and remaining business questions

### 11.1 Confirmed (do not treat as unresolved)

| Topic | Confirmed position |
| --- | --- |
| Software Maintenance | Offered independently and as part of development; existing system management/maintenance accepted |
| QA & Software Testing | Offered independently and as part of development |
| UI/UX Design | Offered independently and as part of development |
| Desktop Application Development | Available standalone or bundled; dedicated SEO page is lower priority / postponed |
| Cloud & DevOps | Available; scope depends on project requirements and must be assessed individually; dedicated SEO page postponed until advertising boundaries are ready |
| SEO services | Excluded from the current service-page SEO strategy |
| First-release scope | Hub + Custom, Web, Mobile, SaaS, MVP, Dedicated Teams, AI |
| Second-release SEO pages | Maintenance, QA, UI/UX — after first release implemented and reviewed |
| Operating model constraint | Core founding team + specialist network; do not describe a large permanent in-house workforce |

### 11.2 Still unresolved (copy / advertising / presentation)

Decisions still required before detailed copy or dedicated-page publish for affected items:

1. **Final public wording** for founding team + specialist network (short approved paragraph), consistent with Dedicated Teams positioning in §4.6.  
2. **Homepage card set after first release:** keep seven cards, how to handle Cloud card, and/or add Dedicated Teams? (presentation only)  
3. **Tech stacks** officially listable per service (especially Mobile languages, Web stack, AI libraries).  
4. **Billing providers** nameable on SaaS page (Stripe, Razorpay, others).  
5. **IP ownership** and source-code handover statements allowed on site.  
6. **Maintenance advertising detail:** support hours, severity definitions, technical boundaries for accepted systems.  
7. **QA advertising detail:** automation tools and non-functional testing boundaries.  
8. **UI/UX advertising detail:** research depth, design-system scope, brand/marketing exclusions, design tools (e.g. Figma) to name.  
9. **Cloud & DevOps advertising detail:** written in-scope / out-of-scope language and cloud providers/tools to name on a future page.  
10. **Desktop advertising detail:** platforms + frameworks for public copy when the dedicated page is prioritised.  
11. **Published timelines or pricing bands** — yes/no (competitors use them; not required).  
12. **Portfolio mapping:** which live projects may be referenced from which service pages (as examples of work type, not outcome metrics).  
13. **Contact UX:** remain `/#contact` only, or add `/contact` later.  
14. **Schema:** approve Service/FAQ JSON-LD for launch vs later.  
15. **Hub presentation of Cloud/Desktop** while dedicated pages are postponed (brief notes vs grid omission)—without implying unavailability.

---

## Appendix A — Title / H1 quick reference (first release)

| URL | SEO title (before `| ELtechies`) | H1 |
| --- | --- | --- |
| `/services` | Software Development Services | Software development services for startups and growing businesses |
| `/services/custom-software-development` | Custom Software Development | Custom software development for real business workflows |
| `/services/web-application-development` | Web Application Development | Web application development for business platforms and tools |
| `/services/mobile-app-development` | Mobile App Development | Mobile app development for iOS and Android |
| `/services/saas-development` | SaaS Development | SaaS development for subscription products that can grow |
| `/services/mvp-development` | MVP Development | MVP development to test your idea with a focused first release |
| `/services/dedicated-development-team` | Dedicated Development Teams | Dedicated development teams for ongoing product work |
| `/services/ai-development` | AI Development | Practical AI and ML development for real product needs |

Titles are designed to work with the existing layout title template `%s | ELtechies` (`src/app/layout.tsx`).

---

## Appendix B — Claims hygiene checklist (use during copywriting)

- [ ] No employee/client/project counts unless approved evidence exists  
- [ ] No ratings/awards/certifications unless verified  
- [ ] No fake testimonials or unsupported ROI claims  
- [ ] No founder personal projects labelled as ELtechies case studies  
- [ ] Dedicated Teams page uses founding-team coordination + specialist engagement wording—no large permanent workforce implication  
- [ ] AI page avoids guaranteed business outcomes and unverified technical capabilities  
- [ ] Cloud copy (homepage/hub/future page) uses assessment/project-dependent language  
- [ ] Desktop dedicated page postponed or limited to confirmed platforms/tech; capability not removed from inventory  
- [ ] No invented keyword volumes, KD, CPC, or traffic estimates  
- [ ] Every page has unique title, meta description, H1, canonical  
- [ ] Primary CTA points to real contact path (`/#contact` / form)

---

## Document control

| Field | Value |
| --- | --- |
| Related audit | `PHASE3A-WEBSITE-ARCHITECTURE-AUDIT.md` |
| Code changes in this phase | **None** |
| Packages / config / git | **Not modified** |
| Next phase (not started) | Implementation only after business approvals in §11 |

---

*End of Phase 3B service-page SEO strategy.*
