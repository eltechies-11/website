# ELtechies – Phase 1 Technical SEO Foundation  
## Implementation Report

**Date:** 30 November 2026  
**Website:** https://eltechies.com/  
**Business:** ELtechies – Software Development Company  
**Scope:** Phase 1 only — technical SEO foundation  
**Deployed?** No. Changes are local only. Waiting for review before Phase 2.

This report follows the approved Phase 1 plan from the earlier audit (`ELTECHIES-WEBSITE-SEO-AUDIT.md`).

---

## Executive summary

Phase 1 technical SEO foundation work has been **implemented and verified locally**.

### Completed in code

- Working `robots.txt` via Next.js App Router
- Working XML `sitemap.xml` via Next.js App Router
- Hero image optimization (≈8 MB → ≈179 KB)
- Dedicated Open Graph / Twitter social image (1200×630, ≈155 KB)
- Logo optimization
- Removal of unused heavy image assets
- Process section duplicate headings fixed
- Custom branded 404 page with clean `noindex`
- Apex canonical domain consistency retained
- Production build verified

### Still pending outside the codebase

- Renew / reissue **www.eltechies.com** SSL certificate in Vercel
- Confirm www → apex permanent redirect after SSL is valid
- Deploy these changes to production
- Submit sitemap in Google Search Console after deploy

### Not part of Phase 1 (future phases)

- Homepage marketing rewrite
- Service landing pages
- Blog / case studies
- GA4 / GTM
- Testimonials changes
- Country landing pages

---

## 1. What was requested in Phase 1

1. Implement `robots.txt`
2. Implement XML sitemap
3. Optimize homepage hero images
4. Optimize Open Graph / social sharing images
5. Optimize logo assets
6. Clean up unused image assets
7. Fix duplicate process headings
8. Clean up 404 page metadata
9. Keep apex canonical domain consistency
10. Run build/lint verification
11. Report www SSL as external Vercel work (do not fake certificate renewal from code)
12. Do not deploy
13. Do not start Phase 2 without approval

---

## 2. What was done

### 2.1 robots.txt

**Created:** `src/app/robots.ts`

Behavior:

- Allows crawling of public pages (`Allow: /`)
- Disallows API routes (`Disallow: /api/`)
- Does not block CSS, JS, images, portfolio, careers, or future service pages
- Points to sitemap: `https://eltechies.com/sitemap.xml`
- Declares preferred host: `https://eltechies.com`

**Verified locally:**

```txt
User-Agent: *
Allow: /
Disallow: /api/

Host: https://eltechies.com
Sitemap: https://eltechies.com/sitemap.xml
```

Accessible at `/robots.txt` in the production build route table.

---

### 2.2 XML sitemap

**Created:** `src/app/sitemap.ts`

Initially includes only existing canonical apex URLs:

- `https://eltechies.com/`
- `https://eltechies.com/portfolio`
- `https://eltechies.com/careers`

Requirements followed:

- Apex domain only (not www)
- Absolute HTTPS URLs
- API routes excluded
- No fabricated `changefreq` or `priority`
- `lastModified` set to build time
- Easy to extend via `publicRoutes` when service/blog pages are added later

**Verified locally** via `GET /sitemap.xml`.

---

### 2.3 Homepage hero image optimization

**Inspected:**

- `src/components/Hero.tsx`
- `src/content/site.ts`
- `public/images/`
- Theme CSS show/hide rules in `src/app/globals.css`

**Dark theme hero**

| | Before | After |
| --- | --- | --- |
| File | `/images/hero-banner-4k.png` | `/images/hero-banner.webp` |
| Dimensions | 3840×2560 | 1920×1280 |
| Size | ≈7.7 MB | ≈179 KB |
| Loading | `priority` + `unoptimized` | `priority` + Next.js Image optimization enabled |

**Light theme hero**

| | Before | After |
| --- | --- | --- |
| File | `/images/hero-banner-light-4k.png` | `/images/hero-banner-light.webp` |
| Dimensions | 1536×1024 | 1536×1024 |
| Size | ≈1.4 MB | ≈96 KB |
| Loading | `priority` + `unoptimized` | no `priority` (avoids competing LCP preload) + Next Image optimization |

Design preserved: same hero artwork, same layout, same theme switching behavior.

LCP notes:

- Default theme is dark, so only the dark banner is prioritized
- Light banner is not preloaded as a competing LCP candidate
- `sizes="100vw"` retained
- Next.js `/_next/image` responsive variants confirmed in local HTML

---

### 2.4 Open Graph / social sharing image

**Problem before:** OG/Twitter reused the ≈8 MB hero PNG and declared incorrect dimensions (1024×408).

**Created:** `public/images/og-default.jpg`

| Property | Value |
| --- | --- |
| Dimensions | 1200×630 |
| Size | ≈155 KB |
| Source | Cropped/resized from existing ELtechies dark hero branding |
| Metadata dims | width 1200, height 630 (now match reality) |

Updated in:

- `src/content/site.ts` → `assets.ogImage`
- `src/app/layout.tsx` → Open Graph + Twitter card images

Public path: `/images/og-default.jpg`  
Absolute URL after deploy: `https://eltechies.com/images/og-default.jpg`

---

### 2.5 Logo optimization

**Updated:** `src/components/BrandLogo.tsx` + asset paths in `site.ts`

| Logo | Before | After |
| --- | --- | --- |
| Dark | `logo-mark.png` ≈378 KB (1498×1399) | `logo-mark.webp` ≈20 KB (320×298) |
| Light | `logo-mark-light.png` ≈359 KB | `logo-mark-light.webp` ≈20 KB (320×298) |

- Transparency preserved via WebP alpha
- Light/dark theme behavior preserved
- Component API preserved (`className`, `priority`, `sizes`)
- `unoptimized` removed so Next.js can serve responsive sizes
- Only the prioritized dark logo receives `priority` when requested by Header

---

### 2.6 Unused image cleanup

Before deleting, the codebase was searched for references in components, content, metadata, and CSS.

**Removed (conclusively unused after Phase 1 path updates):**

- `hero-banner.png`
- `hero-banner-hd.png`
- `hero-banner-v2.png`
- `hero-banner-4k.png`
- `hero-banner-light-4k.png`
- `hero-banner-light-source.png`
- `hero-banner-light-upscaled.png`
- `logo.png`
- `logo-v2.png`
- `logo-mark.png`
- `logo-mark-light.png`
- `og-default.webp` (JPG chosen for broader social crawler compatibility)

**Kept:**

- Optimized hero/logo/OG assets listed above
- All portfolio images under `public/images/portfolio/`

**Result:** `public/images` ≈ **37 MB → ≈1.8 MB**

---

### 2.7 Duplicate process headings fix

**Updated:** `src/components/Process.tsx`

**Before:** Two separate `<ol>` lists (mobile + desktop) both rendered in the DOM → duplicate H3 process step headings for crawlers.

**After:** One semantic `<ol>` with responsive Tailwind classes for mobile timeline vs desktop horizontal layout.

Preserved:

- Visual appearance intent
- Animations / Reveal wrappers
- Heading hierarchy (section H2 + step H3s)
- Mobile and desktop layouts

**Verification:** Homepage HTML no longer contains two full process heading trees.

---

### 2.8 404 metadata cleanup

**Created:** `src/app/not-found.tsx`

Includes:

- Branded UI (Header / Footer / SiteAtmosphere)
- Clear “Page not found” H1
- Link back to homepage and contact
- Metadata:
  - `robots: { index: false, follow: false }`
  - title: `Page not found`

**Verified locally:**

- Unmatched URL returns **HTTP 404**
- Robots meta contains `noindex` / `noindex, nofollow`
- **No conflicting `index, follow`** on the 404 page
- Normal homepage still has `index, follow`

---

### 2.9 Canonical domain consistency

Preferred domain remains:

`https://eltechies.com`

Confirmed in:

- `src/content/site.ts` (`url`, `domain`)
- `src/app/layout.tsx` (`metadataBase`, canonical `/`)
- robots host + sitemap absolute URLs
- Local homepage HTML canonical: `https://eltechies.com`

No www canonicals introduced.

---

### 2.10 Build support fix (required to verify Phase 1)

While verifying, two local build blockers were fixed:

1. Corrupted `@next/swc-darwin-arm64` native binary → reinstalled
2. `next.config.ts` used `__dirname` under ESM → changed Turbopack root to `process.cwd()`

These are support fixes needed for a successful Next.js 16 build; they do not change site design.

---

## 3. Files changed summary

### Modified

- `src/content/site.ts`
- `src/components/Hero.tsx`
- `src/components/BrandLogo.tsx`
- `src/components/Process.tsx`
- `src/app/layout.tsx`
- `next.config.ts`

### Created

- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/app/not-found.tsx`
- `public/images/hero-banner.webp`
- `public/images/hero-banner-light.webp`
- `public/images/logo-mark.webp`
- `public/images/logo-mark-light.webp`
- `public/images/og-default.jpg`

### Deleted

- Multiple unused oversized PNG/JPEG variants under `public/images/` (listed in section 2.6)

---

## 4. Findings after completing Phase 1

### What improved

1. **Crawlability foundation is now in place**  
   robots.txt and sitemap.xml generate correctly in the Next.js 16 App Router build.

2. **LCP risk is dramatically reduced**  
   Primary hero asset dropped from ≈8 MB raw PNG to ≈179 KB WebP, with Next Image optimization enabled.

3. **Social sharing metadata is corrected**  
   Dedicated 1200×630 OG image with matching declared dimensions.

4. **Asset bloat removed**  
   Image folder reduced from ≈37 MB to ≈1.8 MB.

5. **Duplicate process heading issue resolved**  
   Better for on-page SEO / crawler interpretation.

6. **404 indexing conflict resolved**  
   404 returns real 404 status and noindex-only robots directives.

7. **Apex canonical strategy is coherent in code**  
   All generated SEO surfaces use `https://eltechies.com`.

### What is still broken / blocked externally

1. **`www.eltechies.com` SSL certificate is still expired**  
   Observed again after Phase 1:  
   - `notBefore=Aug 12 2026`  
   - `notAfter=Nov 10 2026`  
   This cannot be fixed from Next.js source code.

2. **Production site does not yet include these Phase 1 changes**  
   Work is local only; deploy was intentionally not performed.

3. **Search Console sitemap submission still needed after deploy**

### Lint findings

- Phase 1 touched files lint cleanly.
- Full-repo `npm run lint` still fails due to **pre-existing** issues outside Phase 1:
  - `scripts/share.js` (require imports)
  - `Header.tsx` / `Footer.tsx` (`<a>` vs `Link` rule)
  - `ThemeProvider.tsx` / `ThemeToggle.tsx` (setState-in-effect rule)
- These were not introduced by Phase 1 and were left unchanged to avoid unrelated refactors.

### Performance testing note

- No fabricated Lighthouse / PageSpeed scores.
- Improvements are evidenced by asset sizes, Next Image usage, and local HTML inspection.
- Recommend running Lighthouse on production **after deploy** for measured before/after scores.

---

## 5. Verification results

### Build

```text
Next.js 16.3.0 (Turbopack)
✓ Compiled successfully
✓ TypeScript passed
✓ Generating static pages

Route (app)
┌ ○ /
├ ○ /_not-found
├ ƒ /api/contact
├ ○ /careers
├ ○ /portfolio
├ ○ /robots.txt
└ ○ /sitemap.xml
```

### Local production server checks (`next start` on port 3010)

| Check | Result |
| --- | --- |
| `GET /robots.txt` | 200, correct content |
| `GET /sitemap.xml` | 200, 3 apex URLs |
| `GET /` | 200, canonical apex, OG 1200×630 |
| `GET /portfolio` | 200 |
| `GET /careers` | 200 |
| `GET /this-page-does-not-exist-phase1` | **404**, noindex only |
| `GET /images/hero-banner.webp` | 200 |
| `GET /images/og-default.jpg` | 200 |
| `GET /images/logo-mark.webp` | 200 |
| Homepage robots | `index, follow` |
| Hero via Next Image | responsive `/_next/image?...` URLs present |

---

## 6. Pending from Phase 1 instructions (external / deploy)

These were intentionally **not** completed from code, as instructed:

### A. Vercel / domain SSL + redirect (Critical, external)

**Issue:** `www.eltechies.com` SSL expired on 10 Nov 2026.

**Required Vercel actions:**

1. Open Vercel project → **Settings → Domains**
2. Ensure both `eltechies.com` and `www.eltechies.com` are configured
3. Set preferred domain to apex: `www` should **301/308 permanently redirect** to `https://eltechies.com`
4. Reissue/renew the SSL certificate for `www` (remove/re-add domain or refresh certificate if needed)
5. Verify in a browser that `https://www.eltechies.com` loads/redirects without a certificate warning
6. After deploy of this branch, confirm:
   - `https://eltechies.com/robots.txt`
   - `https://eltechies.com/sitemap.xml`

### B. Deploy

- Phase 1 code is ready for review/deploy
- **Not deployed** by the implementation agent

### C. Google Search Console (after deploy)

- Submit `https://eltechies.com/sitemap.xml`
- Inspect homepage / portfolio / careers
- Monitor www host coverage once SSL/redirect is healthy

---

## 7. Future plan (from original audit roadmap)

### Phase 2 — Homepage optimization

- Commercial title/description
- Clearer hire-intent H1/support copy
- Service cards linking to future service pages
- Positioning cleanup (less weak “new startup” framing where appropriate)
- Verify/remove unverifiable testimonials
- Privacy link near forms
- **Do not start until approved**

### Phase 3 — Service landing pages

- Custom Software, Web App, Mobile App, SaaS, AI, Cloud & DevOps, MVP
- Service schema
- FAQs
- Internal linking + sitemap extension

### Phase 4 — Portfolio and case studies

- Differentiate portfolio SEO
- Optional project/case study pages with real outcomes only

### Phase 5 — Blog and content strategy

- Only after service pages exist
- Buyer-intent articles mapped to one primary service each

### Phase 6 — Analytics and conversion optimization

- GTM + GA4
- Lead / career form events
- Optional thank-you page
- Form qualification fields
- LinkedIn Insight Tag if desired

---

## 8. Important restrictions respected

During Phase 1, the implementation did **not**:

- Rewrite homepage marketing copy
- Create service landing pages
- Create blog pages
- Add GA4/GTM
- Invent testimonials, ratings, awards, or business facts
- Change visual identity / redesign the site
- Modify DNS or renew certificates from code
- Deploy to production
- Start Phase 2

---

## 9. Recommended next actions for the business owner

1. Review this Phase 1 report and the local code changes.
2. Fix **www SSL + redirect** in Vercel (section 6A).
3. Deploy the Phase 1 changes to production.
4. Submit the sitemap in Google Search Console.
5. Approve Phase 2 when ready (homepage commercial optimization).

---

## 10. Quick status checklist

| Item | Status |
| --- | --- |
| robots.ts | Done + verified locally |
| sitemap.ts | Done + verified locally |
| Hero optimization | Done + verified locally |
| OG/social image | Done + verified locally |
| Logo optimization | Done + verified locally |
| Unused image cleanup | Done |
| Process duplicate headings | Done + verified locally |
| 404 noindex cleanup | Done + verified locally |
| Apex canonical consistency (code) | Done + verified locally |
| Build success | Done |
| Phase 1 lint on touched files | Clean |
| Full-repo lint pre-existing failures | Outstanding (pre-existing) |
| www SSL renewal | Pending (Vercel) |
| Production deploy | Pending (owner approval) |
| GSC sitemap submit | Pending (after deploy) |
| Phase 2+ | Not started — waiting for approval |

---

*End of Phase 1 implementation report.*
