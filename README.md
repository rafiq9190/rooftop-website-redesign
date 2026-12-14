# J-Conn Roofing — Redesign Concept (WEB-01)

An **independent, unsolicited** redesign concept by **Rivora Solutions** for J-Conn Roofing & Repair Service, Inc. (Austin, TX, est. 1979). J-Conn has not commissioned or endorsed this work. The site is set to `noindex` and `robots: disallow /`, so it never competes with J-Conn's real website.

Design: Direction C "Elm Forest". Tokens and rules are in `docs/design-system.md`.

## Stack
Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`) · GSAP + ScrollTrigger · React Hook Form + Zod 4 · self-hosted fonts (Plus Jakarta Sans, Source Sans 3, Barlow Condensed via @fontsource + `next/font/local`).

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
```
Node 20+.

## What's built
| Route | Notes |
|---|---|
| `/` | All homepage sections: utility bar, sticky header, hero (CSS mask reveal), trust band (verified credentials only), service explorer, roof problem finder, filterable projects, accessible before/after, process (scroll-drawn line), about + timeline + "choosing a roofer" checklist, service-area finder, financing, FAQ, final CTA, footer with disclosure. Reviews are omitted (no permission). |
| `/services`, `/services/[slug]` | 8 service pages, statically generated, `Service` JSON-LD |
| `/service-areas`, `/service-areas/[slug]` | 16 city pages (city list from J-Conn's current site) |
| `/projects` | Filterable gallery. All projects are labelled **SAMPLE PROJECT** |
| `/estimate` | 6-step wizard: per-step Zod validation, focus management, draft saved to localStorage, photo upload (≤6 × 10 MB), review with edit links, confirmation screen. `?problem=storm` preselects step 2 |
| `/api/estimate` | **Isolated demo backend.** Re-validates with the same schema, honeypot, simple rate limit. Stores to `.data/estimates.jsonl` + `.data/uploads/` (memory fallback on read-only hosts). **Never forwards anything to J-Conn.** |
| `/about`, `/financing`, `/contact`, `/privacy`, `/accessibility` | Supporting pages |
| `sitemap.xml`, `robots.txt`, JSON-LD `RoofingContractor` | SEO plumbing (indexing blocked while this is a concept) |

## Images: how to add real photos
All imagery goes through **one file: `src/content/images.ts`**. Each slot currently uses an original, license-free illustration (`scripts/make-placeholders.py`) marked "Representative image".

To use real photos:
1. **Only use photos you own, have licensed, or that J-Conn has given written permission to use.** J-Conn's current site states its images may not be reproduced, so don't copy them without permission.
2. Put the file in `public/images/` (JPG/WebP, about 2000px wide for the hero, 1200px elsewhere).
3. Update `src`, `width`, `height`, `alt` in `images.ts` and set `placeholder: false`. `next/image` then serves AVIF/WebP with responsive `srcset` automatically.

## Content & data
- `src/content/site.ts`: business facts (from the 2026-12-14 audit), services, problems, areas, sample projects, FAQs, credentials (`verifiedAt` gates display).
- `src/lib/data/provider.ts`: the only data entry point for pages. Swap in a WordPress REST provider for WEB-01-T10 (CPTs: service, service_area, project, faq) without touching components.

## Quality checks run (2026-12-14)
- `next build`, `tsc --noEmit`: pass. ESLint: 0 errors, 1 informational React Compiler warning (RHF `watch`).
- axe-core (WCAG 2.0/2.1/2.2 A+AA) on `/`, a service page, `/projects`, a city page, `/about`, `/estimate` at 1440px and 390px: no violations after fixes.
- No horizontal overflow at 390px or 1440px.
- End-to-end (Playwright): estimate flow validation, problem preselect, draft restore after reload, photo upload, consent check, submission → `DEMO-…` reference stored with the photo saved, draft cleared.

## Still to do (see docs/PROGRESS.md)
Lighthouse baseline vs. original (run locally) · WordPress integration (T10) · real photography (D2) · J-Conn-supplied history, projects, ZIP coverage and financing details.
