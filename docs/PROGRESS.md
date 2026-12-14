# WEB-01 — J-Conn Roofing Website Redesign · Progress

> **Resume here.** This file is the single source of truth for continuing the project in a new AI conversation. Read it first, then the files it links.

**Client context:** Independent, unsolicited redesign concept by **Rivora Solutions** for J-Conn Roofing & Repair Service, Inc. (Austin, TX, est. 1979). Not commissioned. Never contact the business, never submit its forms, never imply engagement.
**Original site:** https://www.jconnroofingrepairservincaustintx.com/
**Last updated:** 2026-12-14
**Current gate:** ✅ Direction C approved (2026-12-14, "now build it"). Homepage design done on the canvas. **Next: review the homepage design, then T07 development.**

## Key artefacts
| File | Purpose |
|---|---|
| `docs/research/existing-website-audit.md` | T01 audit: facts, problem register P01–P23, technical audit |
| `docs/research/original-website/` | Private captures (copyrighted source; do not publish) + README with capture method |
| `docs/research/design-references.md` | T02: 10 live references with analysis |
| `docs/research/references/` | Private screenshots of references (analysis only) |
| `docs/research/creative-directions.md` | T03: Directions A/B/C, palettes (contrast-checked), recommendation |
| `docs/case-study/01-business-overview.md` | Verified business facts for the case study |
| `docs/design-system.md` | T05 tokens, components, motion, a11y rules |
| Design canvas "J-Conn Roofing — Creative directions" | Page 1: audit summary, 3 directions, references. Page 2: design system, homepage desktop (interactive), homepage mobile, 6-step estimate prototype. https://claude.ai/artifact/YNkpLAjYC7RK99kpjWHZ1H |

## Hard rules carried forward
1. Don't reuse J-Conn's photos or copy verbatim (the footer has a copyright notice). Use licensed/original assets, labelled when representative.
2. Show only **verified** credentials. Verified so far: Owens Corning Preferred (owenscorning.com profile #205178), BBB Accredited A+ (BBB.org listing). **Unverified:** GAF Master Elite, CertainTeed Golden Star, NRCA, TIRCA, ARCA, NARI, AAA, ICC, NFIB.
3. Don't invent ratings, reviews, customer counts, financing rates/lenders, prices, warranties or results.
4. The estimate form posts to an **isolated demo backend** only. Nothing is forwarded to J-Conn.
5. Sample projects must be labelled "Sample project".
6. Tenure is computed from 1979 (47 years in 2026), never hard-coded as "over 30".

## Open decisions (owner: you)
- [x] D1 — Creative direction: **C approved**
- [ ] D2 — Photography: labelled licensed stock vs. commissioned (designs use labelled picture slots until decided)
- [ ] D3 — Wordmark: recreate J-Conn's (needs permission to publish) vs. neutral text lockup (designs use a neutral "J-CONN" text lockup for now)
- [ ] D4 — Run Lighthouse baseline locally (command in audit §5.1)

## Task tracker

| Task | Objective | Dependencies | Status |
|---|---|---|---|
| **WEB-01-T01** Existing Website Audit | Baseline facts, UX/technical problems | — | ✅ Done (Lighthouse pending: D4) |
| **WEB-01-T02** Competitor Research | ≥3 industry, ≥3 premium, ≥2 animation, ≥2 conversion refs | T01 | ✅ Done (MotionSites/SiteInspire/Land-book/Behance not browsed; optional) |
| **WEB-01-T03** Creative Direction | 3 directions + recommendation | T01, T02 | ✅ Done: C approved |
| WEB-01-T04 Information Architecture | Sitemap, nav, URL scheme, content model (CPTs/ACF) | T03 approved | 🟡 Nav + homepage IA set in the design; sitemap/content model doc pending |
| WEB-01-T05 Design System | `docs/design-system.md`, tokens | T03 approved | ✅ Done (v1) |
| WEB-01-T06 Homepage Design | 16 sections, desktop + mobile | T04, T05 | ✅ Done: awaiting review (section 13 Reviews omitted, no permission) |
| WEB-01-T07 Homepage Development | Next.js App Router, TS, Tailwind v4 | T06 | ✅ Done (`jconn-web/`) |
| WEB-01-T08 Internal Pages | Service, location, project, about, financing, FAQ, contact | T07 | ✅ Done (8 services, 16 areas, projects, about, financing, contact, policies) |
| WEB-01-T09 Estimate System | 6-step wizard, RHF + Zod, draft persistence, demo backend | T07 | ✅ Done: e2e tested; isolated `/api/estimate`, never forwards |
| WEB-01-T10 WordPress Integration | Headless WP, ACF, CPTs, REST; local provider until then | T04 | 🟡 Provider interface ready (`src/lib/data/provider.ts`); WP not connected |
| WEB-01-T11 Animation | GSAP + ScrollTrigger, reduced motion | T07 | 🟡 Hero mask reveal + drift (CSS), scroll reveals, process line (GSAP); all respect reduced motion |
| WEB-01-T12 Responsive QA | 360–1920px, devices | T08 | 🟡 390 + 1440 checked, no overflow; real-device pass pending |
| WEB-01-T13 Performance Optimization | CWV budgets | T12 | ⬜ |
| WEB-01-T14 Testing | Unit, e2e, a11y (axe), visual | T09–T13 | 🟡 axe clean on 6 routes × 2 widths; estimate e2e passing; unit tests pending |
| WEB-01-T15 Case Study Documentation | `docs/case-study/01–09` | all | 🟡 01 started |

### T01 subtasks
- T01-S01 Inspect all 9 public pages ✅
- T01-S02 Captures at 1440/1280/768/390 ✅ (stitched viewport captures; see README limits)
- T01-S03 UX audit ✅ · T01-S04 Problem register (P01–P23) ✅
- T01-S05 Technical audit ✅ partial: Lighthouse/TBT/page weight **not collected**
- T01-S06 Credential verification ✅ partial (2 verified, rest pending)

**Acceptance:** every problem has evidence + solution + priority ✅. No invented measurements ✅.

### T02 subtasks
- T02-S01 Analyse 3 supplied galleries ✅ · T02-S02 Find additional refs ✅ (7) · T02-S03 Synthesis table ✅

### T03 subtasks
- T03-S01 Directions A/B/C written ✅ · T03-S02 Contrast-check palettes ✅ · T03-S03 Visual comps (canvas) ✅ · T03-S04 Recommendation ✅ · T03-S05 Approval ⏸

### T06 homepage sections (as designed)
01 Utility bar · 02 Nav + CTA · 03 Split hero · 04 Trust band (verified badges only) · 05 Service explorer (8 services, interactive) · 06 Roof problem finder (interactive) · 07 Featured projects with filters (4 labelled samples) · 08 Before/after (drag + range + buttons) · 09 Process (labelled "proposed") · 10 About + timeline (owner milestone placeholder) + "choosing a roofer" checklist · 11 Service-area finder (search, city chips, map slot) · 12 Financing (no invented terms) · 13 Reviews: omitted · 14 FAQ (7, accordion) · 15 Final CTA · 16 Footer with independent-redesign disclosure.

## Codebase
`jconn-web/`: Next.js 16 app. See its README for run steps, routes, the image-slot system (`src/content/images.ts`) and QA results. Images are original placeholder illustrations: J-Conn's own photos must not be copied without written permission.

## Next steps
0. Run the Lighthouse baseline locally for both the original site and this build → `case-study/08-performance-comparison.md`.
1. You review the homepage design. Then T04 doc: sitemap + content model (Services, Projects, ServiceAreas, FAQs, Offers, Credentials CPTs; `verified_at` where relevant).
2. T07: scaffold Next.js (App Router, TS, Tailwind v4 tokens from design-system.md) with a replaceable local data provider (`/lib/data/provider.ts`).
3. Open content items for J-Conn (only if the concept is shown to them): history milestones, real projects/photos, financing details, ZIP coverage, credential confirmation.
