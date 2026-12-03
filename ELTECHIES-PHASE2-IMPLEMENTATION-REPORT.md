# ELtechies – Phase 2 Homepage SEO Implementation Report

**Date:** 1 December 2026  
**Branch:** `phase-2/homepage-seo`  
**Base:** `main` (includes merged Phase 1)  
**Production deploy?** No  
**PR merged?** No  

Related docs:

- `ELTECHIES-PHASE2-HOMEPAGE-SEO-AUDIT.md`

---

## Summary of changes

Phase 2 homepage SEO optimisation is implemented on a feature branch:

1. Updated homepage SEO title, meta description, Open Graph, and Twitter metadata.
2. Rewrote hero eyebrow, H1, supporting copy, and primary CTA.
3. Expanded services to all **seven** priority services with concise descriptions.
4. Linked each service card to `/#contact` with accessible labels.
5. **Removed** fake testimonials section and content configuration.
6. Rewrote About and Approach copy for software-company positioning.
7. Differentiated homepage portfolio intro and added “View full portfolio” link.
8. Strengthened mid-page and header CTAs to **Discuss your project**.
9. Added homepage FAQ section (5 questions).
10. Added factual Organization + WebSite JSON-LD.
11. Improved contact introduction and form placeholder for better enquiry quality.

Phase 1 robots/sitemap/canonical behaviour is unchanged.

---

## Files modified

| File | Change |
| --- | --- |
| `src/content/site.ts` | Central content/metadata updates; 7 services; FAQ; testimonials removed |
| `src/app/layout.tsx` | SEO title/description/OG/Twitter; JsonLd include |
| `src/app/page.tsx` | Remove Testimonials; add Faq |
| `src/components/Services.tsx` | Seven services; Link to contact; new icons |
| `src/components/Portfolio.tsx` | Homepage portfolio CTA link |
| `src/components/Header.tsx` | CTA label; section observer without testimonials |
| `src/components/Connect.tsx` | Stronger message placeholder |
| `src/components/Testimonials.tsx` | **Deleted** |

### Files created

| File | Purpose |
| --- | --- |
| `src/components/Faq.tsx` | Homepage FAQ accordion |
| `src/components/JsonLd.tsx` | Organization + WebSite JSON-LD |
| `ELTECHIES-PHASE2-IMPLEMENTATION-REPORT.md` | This report |

---

## Final SEO title and meta description

**Title:**  
`ELtechies | Custom Software, Web & Mobile App Development`

**Meta description:**  
`ELtechies builds custom software, web applications, mobile apps, SaaS products, and MVPs for startups and growing businesses. Talk to our team about your next build.`

**Canonical (preserved):** `https://eltechies.com`  
**OG image (Phase 1 preserved):** `/images/og-default.jpg` (1200×630)

Verified in local production HTML.

---

## Final H1 and heading structure

**H1 (exactly one):**  
`Custom software, web apps, and mobile products built for real business workflows.`

**H2 sections (homepage):**

1. Software development services for product and business teams  
2. Live products we've designed and shipped.  
3. A software development company for product and business teams.  
4. How we approach every engagement.  
5. A simple path from idea to release.  
6. Common questions before you get in touch.  
7. Ready to discuss your software project?  
8. Tell us what you’re building.

**Service H3s:** all seven priority service names.

---

## Services added or updated

Exact names now on homepage:

1. Custom Software Development  
2. Web Application Development  
3. Mobile App Development  
4. SaaS Development *(added)*  
5. AI Development *(renamed from AI / ML Solutions)*  
6. Cloud & DevOps  
7. MVP Development *(added)*

Each card links to `/#contact` with `aria-label="Discuss {Service} with ELtechies"`.

No service landing pages created.

---

## Fake testimonials removed

Confirmed:

- `Testimonials` removed from `src/app/page.tsx`
- `testimonials` config removed from `src/content/site.ts`
- `src/components/Testimonials.tsx` deleted
- Local homepage HTML contains no “What partners say” / fabricated company names

Credibility relies on real portfolio projects and truthful capability copy.

---

## FAQ content added

Section `#faq` with:

1. What types of software projects does ELtechies develop?  
2. Do you develop SaaS products and MVPs?  
3. How does a software development engagement begin?  
4. Can businesses outside India discuss projects with ELtechies?  
5. What information should I share before discussing a project?

Answers avoid invented pricing, timelines, guaranteed outcomes, and unverified past-client claims. International FAQ invites project discussions without claiming historical international client lists.

---

## Structured data details

Two JSON-LD scripts via `JsonLd`:

1. **Organization**
   - name, legalName, url, logo, email, telephone
   - PostalAddress: Ahmedabad, Gujarat, IN
   - ContactPoint: sales email/phone, English
2. **WebSite**
   - name, url, publisher → Organization `@id`
   - inLanguage: `en`

Not included (by design):

- Review / AggregateRating
- LinkedIn `sameAs` (no verified company LinkedIn URL available)
- LocalBusiness schema
- Invented business facts

---

## Build, TypeScript and lint results

| Check | Result |
| --- | --- |
| `npm run build` | **Passed** |
| `npx tsc --noEmit` | **Passed** |
| ESLint on Phase 2 new/updated content files | **Clean** for Services/Faq/JsonLd/page/site |
| Pre-existing Header `<a>` lint | Still present (pre-existing; not introduced as a new pattern beyond existing header mark-up) |

Local verification also confirmed:

- Exactly **1** H1
- All seven services present
- Testimonials absent
- FAQ present
- 2 JSON-LD blocks parse as Organization + WebSite
- `/robots.txt` and `/sitemap.xml` still correct (Phase 1 intact)

---

## Unresolved issues / business confirmation

1. **LinkedIn `sameAs`** — not added; provide official company LinkedIn URL if it should be included later.  
2. **International client history** — FAQ only states businesses outside India can discuss projects; does not claim past international clients. Confirm if stronger wording is factually allowed.  
3. **Careers page** still contains “lean IT startup” language (out of Phase 2 homepage scope).  
4. **Service landing pages** intentionally not created (Phase 3).  
5. **GA4/GTM** intentionally not implemented (Phase 6).  
6. Header still uses native `<a href="/#home">` (pre-existing lint warning).

---

## Preview readiness status

| Item | Status |
| --- | --- |
| Feature branch created from latest `main` | Done (`phase-2/homepage-seo`) |
| Phase 2 runtime changes implemented | Done |
| Build/typecheck | Passed |
| Docs/report available locally | Done |
| Commit | Done — `320284d71fbb13153eea4e99fd87c3b43032db70` |
| Push + GitHub PR | **Blocked** — GitHub HTTPS auth unavailable in this environment (`could not read Username for 'https://github.com'`) |
| Merge to main | Not done |
| Production deploy | Not done |

### Recommended PR file set (runtime)

Include:

- All modified/created/deleted files under `src/` listed above

Exclude unless requested:

- Unrelated `ELTECHIES-*.md` docs except this implementation report if desired
- Any incidental `package-lock.json` churn

### Suggested next Git commands

```bash
git switch phase-2/homepage-seo
git add src/app/layout.tsx src/app/page.tsx src/content/site.ts \
  src/components/Services.tsx src/components/Portfolio.tsx \
  src/components/Header.tsx src/components/Connect.tsx \
  src/components/Faq.tsx src/components/JsonLd.tsx
git add -u src/components/Testimonials.tsx
git commit -m "$(cat <<'EOF'
Optimise homepage SEO for qualified software enquiries.

EOF
)"
git push -u origin HEAD
gh pr create --base main --title "Phase 2: Homepage SEO optimisation" --body "..."
```

---

*End of Phase 2 implementation report.*
