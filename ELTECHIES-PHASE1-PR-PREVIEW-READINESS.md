# ELtechies – Phase 1 PR & Vercel Preview Readiness Report

**Date:** 30 November 2026  
**Website:** https://eltechies.com/  
**Purpose:** Prepare Phase 1 technical SEO changes for a safe GitHub Pull Request and Vercel Preview Deployment  
**Commit / push performed?** Yes — after owner approval (see final status at end)  
**Production deploy performed?** No  
**Last update:** Sitemap `lastModified` correction + www SSL/redirect confirmed resolved externally

This report follows the Phase 1 implementation work documented in:

- `ELTECHIES-WEBSITE-SEO-AUDIT.md`
- `ELTECHIES-PHASE1-IMPLEMENTATION-REPORT.md`

---

## Executive summary

Phase 1 code changes are present in the local working tree, pass production build + TypeScript checks, and match the approved Phase 1 scope.

**Sitemap correction (post-review):** `lastModified` no longer uses the build timestamp. Because reliable per-page content modification dates were not available in a form safe to ship, `lastModified` is **omitted** for all sitemap URLs. Canonical apex URLs are unchanged.

**www SSL / redirect (external):** Confirmed resolved in Vercel. `https://www.eltechies.com` presents a valid certificate and returns **HTTP 308** to `https://eltechies.com/`. No redirect rules were added in application code.

Recommended Git flow after approval:

1. Create branch `phase-1/technical-seo-foundation`
2. Commit only Phase 1 runtime files (exclude docs + incidental `package-lock.json`)
3. Push branch
4. Open PR into `main`
5. Use Vercel Preview for validation
6. Do **not** merge/deploy to production until preview checks pass

---

## A. Current branch name

**`dev_mahrshi`**

Additional branch facts:

| Item | Value |
| --- | --- |
| Current HEAD | `1a78c81` — *Merge pull request #10 from eltechies-11/dev_bhavin* |
| Relation to `main` | Same commit as local `main` and `origin/main` |
| Upstream tracking | None configured for `dev_mahrshi` |
| Remote | `origin` → `https://github.com/eltechies-11/website.git` |
| On `main`? | No |

**Recommendation:** Even though the branch is not `main`, create a dedicated PR branch named:

`phase-1/technical-seo-foundation`

---

## B. List of files to include in the PR

### Modified

- `next.config.ts`  
  *(ESM-safe `turbopack.root: process.cwd()` — required for reliable Next.js 16 build; no www redirect logic added)*
- `src/app/layout.tsx`  
  *(OG/Twitter image metadata updated to dedicated 1200×630 asset)*
- `src/components/BrandLogo.tsx`
- `src/components/Hero.tsx`
- `src/components/Process.tsx`
- `src/content/site.ts`  
  *(asset paths + apex URL consistency retained)*

### Added

- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/app/not-found.tsx`
- `public/images/hero-banner.webp`
- `public/images/hero-banner-light.webp`
- `public/images/logo-mark.webp`
- `public/images/logo-mark-light.webp`
- `public/images/og-default.jpg`

### Deleted

- `public/images/hero-banner-4k.png`
- `public/images/hero-banner-hd.png`
- `public/images/hero-banner-light-4k.png`
- `public/images/hero-banner-light-source.png`
- `public/images/hero-banner-light-upscaled.png`
- `public/images/hero-banner-v2.png`
- `public/images/hero-banner.png`
- `public/images/logo-mark-light.png`
- `public/images/logo-mark.png`
- `public/images/logo-v2.png`
- `public/images/logo.png`

Portfolio images under `public/images/portfolio/` are unchanged and remain in the repo.

---

## C. Unrelated / optional changes (do not include in Phase 1 commit unless explicitly requested)

| File | Classification | Reason |
| --- | --- | --- |
| `package-lock.json` | Unrelated / incidental | Lockfile churn from local `npm install` (peer flag / optional `@emnapi/*` changes). Not required for Phase 1 SEO runtime behavior. Safer to omit from this PR. |
| `ELTECHIES-WEBSITE-SEO-AUDIT.md` | Optional docs | Audit documentation only; not part of approved Phase 1 runtime scope |
| `ELTECHIES-PHASE1-IMPLEMENTATION-REPORT.md` | Optional docs | Implementation report only; not runtime SEO |
| `ELTECHIES-PHASE1-PR-PREVIEW-READINESS.md` | Optional docs | This readiness report; not runtime SEO |

No secrets, credentials, `.env`, or local-only env files are in the change set.

---

## Phase 1 scope confirmation

| Approved Phase 1 item | Present in working tree? | Notes |
| --- | --- | --- |
| robots.txt | Yes | `src/app/robots.ts` |
| sitemap.xml | Yes | `src/app/sitemap.ts` |
| Hero image optimization | Yes | WebP + Next Image optimization; old heavy PNGs removed |
| Open Graph / social sharing image | Yes | `og-default.jpg` 1200×630; metadata dims match |
| Logo optimization | Yes | WebP logos + Next Image optimization |
| Unused image cleanup | Yes | Unused oversized variants deleted after reference search |
| Duplicate process heading fix | Yes | Single semantic list in `Process.tsx` |
| 404 metadata + noindex | Yes | `src/app/not-found.tsx` |
| Apex canonical domain consistency | Yes | `https://eltechies.com` across site config / canonicals / robots host / sitemap |

No unexpected redesign, homepage marketing rewrite, service pages, blog, analytics, or testimonials changes were found in the Phase 1 runtime file set.

---

## www → apex redirect check

**Finding:** Application code does **not** unnecessarily duplicate or change Vercel www→apex redirect configuration.

Checked in code:

- `next.config.ts` — no redirect rules for www/apex
- `src/app/robots.ts` — Host points to apex URL only
- `src/app/sitemap.ts` — apex absolute HTTPS URLs only
- `src/content/site.ts` — `url: "https://eltechies.com"`
- `src/app/layout.tsx` — apex `metadataBase` / canonical

**External Vercel status (re-verified 30 Nov 2026 after owner confirmation):**

| Check | Result |
| --- | --- |
| `www.eltechies.com` SSL | **Valid** — `notBefore=Nov 30 2026`, `notAfter=Feb 28 2027`, `CN=www.eltechies.com` |
| `https://www.eltechies.com/` response | **HTTP 308** → `Location: https://eltechies.com/` |
| `https://eltechies.com/` response | **HTTP 200** |
| Redirect implemented in Next.js app code? | **No** (correct — Domains/Vercel only) |

Previously expired www SSL from the audit is **resolved externally**. No application redirect rules were added.

---

## Secrets / sensitive files check

| Check | Result |
| --- | --- |
| Changed files include `.env` / credentials? | No |
| Local `.env.local` present in commit candidates? | No |
| `.gitignore` protects `.env*`? | Yes (`.env.example` allowed) |
| Obvious secret filenames in dirty tree? | None found |

Safe to commit the Phase 1 runtime file set from a secrets perspective.

---

## D. Build and TypeScript results

Re-run during this readiness check:

| Check | Result |
| --- | --- |
| `npm run build` | **Passed** |
| TypeScript during build | **Passed** |
| `npx tsc --noEmit` | **Passed** (`exit 0`) |

Build route table included:

```text
○ /
○ /_not-found
ƒ /api/contact
○ /careers
○ /portfolio
○ /robots.txt
○ /sitemap.xml
```

### Generated robots.txt (local production server)

```txt
User-Agent: *
Allow: /
Disallow: /api/

Host: https://eltechies.com
Sitemap: https://eltechies.com/sitemap.xml
```

### Generated sitemap.xml (after lastModified correction)

`lastModified` / `<lastmod>` is **omitted**. Build timestamps are not used.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://eltechies.com/</loc>
  </url>
  <url>
    <loc>https://eltechies.com/portfolio</loc>
  </url>
  <url>
    <loc>https://eltechies.com/careers</loc>
  </url>
</urlset>
```

**Why omit:** Shared marketing content lives mainly in `src/content/site.ts` and multiple components. Git last-commit dates on individual route files alone are not reliable enough as true page-content modification dates, and inventing or substituting build time would be misleading. URLs remain the approved apex canonicals.

### Additional local checks

| Check | Result |
| --- | --- |
| Unknown URL status | HTTP **404** |
| Homepage/portfolio/careers still in build | Yes |
| No www URLs in sitemap | Confirmed |
| No `<lastmod>` / build timestamp in sitemap | Confirmed after correction |

---

## Remaining issues / warnings

1. **www SSL / 308 redirect** — **Resolved externally in Vercel** (valid cert + 308 to apex). No further code action.
2. **Full-repo ESLint** still fails on pre-existing issues outside Phase 1 (`scripts/share.js`, Header/Footer Link rule, ThemeProvider/ThemeToggle). Phase 1 touched files were previously lint-clean.
3. **`package-lock.json` is dirty locally** — exclude from Phase 1 commit.
4. **Docs markdown files are untracked / local-only for this PR** — exclude from Phase 1 runtime commit (`ELTECHIES-*.md`).
5. Production merge/deploy still awaits owner review after PR creation.

---

## E. Exact next Git commands (run only after approval)

```bash
# 1) Create dedicated PR branch from current HEAD
git switch -c phase-1/technical-seo-foundation

# 2) Stage only Phase 1 runtime files (exclude docs + package-lock)
git add \
  next.config.ts \
  src/app/layout.tsx \
  src/app/robots.ts \
  src/app/sitemap.ts \
  src/app/not-found.tsx \
  src/components/BrandLogo.tsx \
  src/components/Hero.tsx \
  src/components/Process.tsx \
  src/content/site.ts \
  public/images/hero-banner.webp \
  public/images/hero-banner-light.webp \
  public/images/logo-mark.webp \
  public/images/logo-mark-light.webp \
  public/images/og-default.jpg

# Stage image deletions / updates under public/images
git add -u public/images

# 3) Verify staged set before commit
git status
git diff --cached --stat
git diff --cached --name-status

# 4) Commit
git commit -m "$(cat <<'EOF'
Add Phase 1 technical SEO foundation.

Ship robots/sitemap, optimized hero/OG/logo assets, Process heading cleanup, and a noindex 404 while keeping apex canonicals.
EOF
)"

# 5) Push branch for PR + Vercel Preview (not main, not production)
git push -u origin HEAD

# 6) Open PR into main
gh pr create --base main --title "Phase 1: Technical SEO foundation" --body "$(cat <<'EOF'
## Summary
- Add App Router `robots.txt` and `sitemap.xml` for apex `eltechies.com`
- Optimize hero/logo assets and add dedicated 1200×630 OG image
- Remove unused heavy image variants
- Fix duplicate Process headings and branded noindex 404

## Test plan
- [ ] Preview: `/robots.txt` and `/sitemap.xml` return expected content
- [ ] Preview homepage hero renders in dark + light themes
- [ ] Preview `/portfolio` and `/careers` still work
- [ ] Unknown URL returns 404 with noindex
- [ ] Confirm no secrets in diff

## Notes
- www → apex SSL/redirect confirmed resolved in Vercel (valid cert + 308); not implemented in app code
- Sitemap omits lastModified (no reliable content dates; no build-timestamp substitute)
- Docs markdown and package-lock intentionally omitted from this PR
EOF
)"
```

### Cursor alternative

After approval, ask the coding agent to:

1. Create branch `phase-1/technical-seo-foundation`
2. Commit only the Phase 1 runtime file set listed in section B
3. Push the branch
4. Open a PR into `main`

Do **not**:

- Push directly to `main`
- Merge the PR yet
- Deploy to production yet
- Delete or discard local changes
- Include unrelated docs/`package-lock.json` unless explicitly requested

---

## Suggested PR validation checklist (Vercel Preview)

After the preview URL is available:

1. Open `/robots.txt` — confirm Allow `/`, Disallow `/api/`, apex sitemap/host
2. Open `/sitemap.xml` — confirm only `/`, `/portfolio`, `/careers` on apex HTTPS **without `<lastmod>`**
3. Homepage loads; dark/light hero looks correct
4. `/portfolio` and `/careers` load
5. Visit a fake path — expect HTTP 404 and noindex
6. View page source / social debugger later for OG image `og-default.jpg`
7. Confirm PR diff contains no `.env` or secrets

After merge readiness:

1. www SSL + 308 redirect already confirmed in Vercel — re-check after merge if desired
2. Merge PR / promote to production only when approved
3. Submit `https://eltechies.com/sitemap.xml` in Google Search Console

---

## Quick status checklist

| Item | Status |
| --- | --- |
| Branch inspected | Done (`dev_mahrshi`) |
| Working tree inventoried | Done |
| Phase 1 scope confirmed | Done |
| Unrelated files identified | Done |
| Sitemap lastModified correction | Done (omitted; no build timestamp) |
| Build re-run | Passed (re-verify before commit) |
| TypeScript re-run | Passed (re-verify before commit) |
| robots.txt output reviewed | Done |
| sitemap.xml output reviewed | Done |
| Secrets check | Clean |
| www SSL valid + 308 to apex | Confirmed externally |
| www redirect not duplicated in app code | Confirmed |
| Commit | Proceed after checks |
| Push | Proceed after checks |
| PR creation | Proceed after checks |
| Production deploy | Not requested / not done |

---

*End of Phase 1 PR & Vercel Preview readiness report.*
