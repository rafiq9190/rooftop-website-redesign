# WEB-01-T01 — Existing Website Audit

**Business:** J-Conn Roofing & Repair Service, Inc. — Austin, TX (est. 1979)
**Site audited:** https://www.jconnroofingrepairservincaustintx.com/
**Audit date:** 2026-12-14
**Method:** Live inspection in a Chromium browser (Claude desktop app browser pane) with viewport emulation at 1440 / 1280 / 768 / 390px; DOM and Performance API inspection via in-page JavaScript; text extraction of all 9 navigable pages. No forms submitted; no contact with the business.
**Captures:** see `docs/research/original-website/README.md` (private — copyright notice on the original site).

> Context: this is an unsolicited, independent redesign concept by Rivora Solutions. J-Conn has not engaged Rivora.

---

## 1. Business facts found on the original site (baseline)

| Fact | Value on site | Where | Verification note |
|---|---|---|---|
| Legal name | J-Conn Roofing & Repair Service, Inc. | All pages | — |
| Address | 7302 Elm Forest Road, Austin, TX 78745 | Footer | Matches Austin Chamber directory and BBB listings |
| Phone | 512-479-0510 | Header image, body, footer | A Superpages listing shows a different number (737-256-7169), probably a call-tracking line. Use the site's number |
| Email | info@j-connroofing.com | Footer | — |
| Hours | Mon–Fri 7:30 a.m.–5 p.m. | /location only | Matches Superpages and Birdeye |
| Founded | 1979 | Header, body | "Since 1979" is consistent. The body copy still says "over 30 years". In 2026 that is 47 years |
| Ownership | Family owned and operated | Home, About | — |
| Facility | Shop + warehouse + showroom at same Austin location | About, Location | — |
| Services | Re-roofs (pitched, flat, shingle, modified, tar & gravel, built-up, metal, tile, coatings); roof leaks; chimney leaks; skylight leaks; carpentry; sheetrock; shingle & flat roofs; cleaning & maintenance | /services | — |
| Damage types | Storm, wind, hail, tree, animal damage; flashing/valley/vent/wall leaks; missing shingles; broken tiles | Home, /services | — |
| Segments | Residential, apartments, commercial | Home, About | — |
| Offers | Free estimates & references; senior citizens' discount; financing available; insurance claims welcome; "Roofing Bucks" coupons ($50 off repairs over $475; $100 off complete re-roof over $2,500 — shown as images) | Home, /roofing-bucks | Coupon terms are read from images. Confirm they are current before reuse |
| Payments | Visa, Mastercard, Discover, American Express | Footer | — |
| Service area | Greater Austin incl. Round Rock, Cedar Park, Buda, Kyle, Lakeway, Beecaves (sic), Driftwood, Dripping Springs, Leander, Manchaca, Manor, Oak Hill, Pflugerville, Rolling Wood (sic), Westlake | Home body copy | City list only — no ZIP data. "Bee Cave" and "Rollingwood" are misspelled on the site |
| Manufacturer status (claimed) | GAF Master Elite; Owens Corning Preferred Contractor; CertainTeed Golden Star | /manufacturers | **OC Preferred: confirmed** on owenscorning.com contractor profile #205178 (Dec 2026). **GAF and CertainTeed: not verified** on manufacturer directories. Do not display these badges until verified |
| Associations (claimed) | BBB accredited; NRCA; TIRCA; ARCA; NARI; Austin Apartment Assoc.; Austin Chamber; ICC; NFIB | /manufacturers | **BBB:** BBB.org search results list the company as Accredited, A+. **Austin Chamber:** a directory listing exists. Others are not verified |
| Platform | Duda site builder resold by Thryv (assets on `cdn-website.com` / `multiscreensite.com`; Thryv terms & privacy links) | Footer, network | Separate mobile template |

**Copyright constraint:** the footer prohibits reproducing site content, including images. The demo must use original or licensed photography and paraphrased copy, not J-Conn's photos.

---

## 2. Existing design — observations

| Area | What exists |
|---|---|
| **Header** | A single raster banner image about 940px wide holds the logo (black italic "J-CONN" wordmark, "Since 1979"), the tagline "Roofing at its best … with quality and pride" in white on lime, and the phone number. The phone number is part of the image, so it is not a link on desktop. |
| **Navigation** | 9 flat uppercase 13px items on a lime bar: Home, Services, About Us, Portfolio, Manufacturers, Roofing Bucks, Word of Caution, Location, Contact Us. The active item is white on green. No dropdowns. There is no "Free Estimate" button. |
| **Hero** | An auto-rotating slideshow inside the 940px container (house photo with an overlaid caption, e.g. "Family Owned and Operated Since 1979", "Re-Roofs and Repairs of All Types"). No CTA in the hero. |
| **Callouts** | 4 cards (All Types of Roofing / Specials / Why Choose Us / Get a Free Estimate). Each has a small photo and a green glossy image button ("Show Me", "Click Here >>"). |
| **Body** | An H1 reading "Home", followed by 4 paragraphs of long text, a 12-item benefits list, a 15-item damage-type list, a team & trucks photo, and a manufacturer/association badge strip. |
| **Typography** | Source Sans Pro, 16px body. Headings mix Source Sans with an Arial-style uppercase H2. Banner lettering is raster italic. |
| **Colour** | Lime/chartreuse (≈ #C4CE46 footer, #D8DD4F banner), black, light grey #F3F4F6 page background, green #50A444 active nav, default blue links. |
| **Images** | Stock-style house photos, office/team photos, trucks photo. Small sizes. Portfolio: 9 un-captioned house photos. |
| **Forms** | One contact form (/contact-us): Name, Phone, Email, Questions/Comments. |
| **CTAs** | Phone number (image), "Click Here >>" image button, inline "Contact us" text link. |
| **Footer** | Lime band: repeated nav, NAP (name/address/phone), email link, card logos, copyright notice, Thryv terms/privacy. |
| **Mobile** | A separate Duda mobile layout with a hamburger, a centred shrunken banner image and a phone icon. The hero rendered as an **empty black block** in one load (see P04). The cards stack. The long text stays. |
| **Responsive** | Desktop layout is fixed at ~940px. At **768px the page overflows horizontally** (document width 960px): the banner is clipped and 3 nav items fall off-screen. |

---

## 3. Problem register

Priority: **P1** = fix first (conversion/visibility blockers) · **P2** = important · **P3** = polish.

| Problem ID | Existing problem | Supporting evidence | Business impact | Proposed solution | Priority |
|---|---|---|---|---|---|
| **P01** | No persistent, visible "Request a Free Estimate" action | Header has no button. The only estimate CTA is the 4th callout's image button "Click Here >>". The mobile header offers only a phone icon | Visitors who don't want to call have no obvious next step. Leads are lost outside office hours (Mon–Fri 7:30–5) | Sticky header CTA + sticky mobile bottom bar (Call · Free Estimate). Repeat the CTA after each major section | P1 |
| **P02** | Header is one raster image (logo, tagline, phone) | DOM: no text or link for the header phone on desktop. On mobile the whole banner shrinks to about 180px wide, so the phone number is about 6px tall | Phone not tappable on desktop. Unreadable on mobile. Invisible to search engines and screen readers | Rebuild the header in HTML/SVG with a live `tel:` link. Recreate the wordmark as SVG (with permission) or use a text treatment in the demo | P1 |
| **P03** | Tablet layout overflows horizontally | At 768px `scrollWidth = 960`. Banner clipped. "Word of Caution / Location / Contact Us" off-screen (`home_tablet-768_fullpage.jpg`) | iPad visitors (common for homeowners at home) see a broken site. Contact is hidden | Fluid, mobile-first grid. Test 360–1920px | P1 |
| **P04** | Mobile first screen shows no message or CTA | Hero rendered as an empty black block in 1 of 2 mobile loads. Banner is tiny. The first readable content is a "We Do All Types Of Roofing!" card | A homeowner with a leak gets no reassurance or action in the first screen | Mobile hero: headline, one-line promise, Call + Estimate buttons, trust line ("Family-owned · Austin since 1979"), all in the first 844px | P1 |
| **P05** | Contact form is minimal and has a misleading instruction | 4 fields (Name, Phone, Email, Questions). Text says "Fields marked with * are mandatory" but no field is marked or `required`. No `autocomplete`. No property type, address, problem type, urgency, insurance flag or photo upload. No stated response time | Low-quality leads that need call-backs to qualify. Some people abandon the form because they're unsure what's needed | 6-step estimate flow (property → problem → location → details & photos → contact → review). Inline validation, autocomplete, response-time promise | P1 |
| **P06** | Generic / unlabeled image buttons | 4 links have no accessible name. "Show Me" / "Click Here >>" are PNG images with `alt=""` | Screen-reader users hear "link" with no destination. Weak information scent for everyone | Descriptive text buttons ("See roofing services", "View current specials") | P1 |
| **P07** | No dedicated service pages | /services is one page of 8 paragraph lists. No URL for chimney leak repair, storm damage, flat roofs, etc. | Can't rank for high-intent searches ("chimney leak repair Austin"). Visitors can't confirm "they do my problem" quickly | Dynamic service pages (CMS) with problem, signs, process, materials, FAQs, CTA. Interactive service explorer on home | P1 |
| **P08** | Portfolio gives no context | 9 images, all `alt=""`. No captions, location, material, scope, date or before/after | The strongest trust asset (47 years of local work) is invisible. No proof of capability by roof type | Project showcase with filters (type, material, area) and a structured caption (neighbourhood · material · scope) plus a before/after slider. Use labelled sample projects until real data is provided | P1 |
| **P09** | Stale tenure copy | Body and meta descriptions say "over 30 years" / "over thirty years". Since 1979 that is 47 years (2026) | Undersells J-Conn's main differentiator. Looks unmaintained | Compute tenure from the founding year in the CMS. Lead with "Since 1979" | P2 |
| **P10** | No real page headings (H1) for SEO | H1 on every checked page is the menu label: "Home", "Services", "About Us", "Portfolio", "Manufacturers" | Wasted primary relevance signal. Weak document outline | Descriptive H1 per page (e.g. "Roof Repair & Replacement in Austin, TX — Since 1979") | P2 |
| **P11** | No structured data / incomplete social meta | No JSON-LD at all. No `og:image`. No `RoofingContractor`/`LocalBusiness` schema | Missing rich-result and local-pack signals. Links shared on social show no image | JSON-LD `RoofingContractor` (NAP, hours, areaServed, foundingDate 1979), `Service`, `FAQPage`, `BreadcrumbList`. OG images per page | P2 |
| **P12** | Service area is a paragraph, not a tool | 15 cities in running text, with 2 misspellings ("Beecaves", "Rolling Wood"). No ZIPs, no location pages, no search | "Do you serve my area?" is unanswered at a glance. No local landing pages | Service-area finder (city/ZIP search) + map + CMS location pages. Coverage data must be confirmed by J-Conn | P2 |
| **P13** | Credentials buried and partly unverified | Strongest proof (BBB, manufacturer programmes, 9 associations) sits on a page called "Manufacturers" and as a small badge strip at the bottom of home. GAF/CertainTeed status can't currently be confirmed | Trust signals don't support the decision moment. Risk of showing out-of-date badges | Trust band under the hero, using **verified items only**. Credentials page with verification date. Badge set maintained in the CMS | P2 |
| **P14** | Navigation structure mirrors pages, not tasks | 9 flat items. Low-intent items ("Word of Caution", "Manufacturers", "Roofing Bucks") sit at the same level as Services. No Financing, Insurance Claims, Storm Damage or Service Areas entries | Higher cognitive load. Key intents (storm, insurance, financing) have no entry point | Task-based IA: Roofing Services ▾, Projects, Service Areas, About ▾ (Story, Credentials, Hiring a Roofer), Financing, Contact + CTA | P2 |
| **P15** | Offers locked in images | Roofing Bucks coupons are images of text. Terms, minimums and expiry can't be read by search engines or screen readers | Offers aren't discoverable. Accessibility failure. Unclear whether they're current | HTML offer cards with plain-language terms, managed in the CMS. Show only offers J-Conn confirms | P2 |
| **P16** | Colour contrast failures | Active nav: white on green (#50A444) ≈ **3.0:1** at 13px bold (WCAG AA needs 4.5:1). Banner tagline: white on lime ≈ **1.5:1** (raster). Nav text #484848 on lime ≈ 4.9:1 (passes, at a small 13px size) | Hard to read for older homeowners, a core audience given the senior discount | Tokenised palette with all text pairs ≥ 4.5:1 (checked in `creative-directions.md`) | P2 |
| **P17** | Small touch targets / no skip link | On mobile, 13 links/buttons are smaller than 44px. The header `tel:` link measures 30×17px. No skip-to-content link | Mis-taps on phones. Keyboard users must tab through the whole nav | 44×44px minimum targets, skip link, visible focus states | P2 |
| **P18** | Third-party embeds with no value | Facebook "Recommend" and Twitter "Tweet" iframes, a Superpages tracking script, 24 scripts and 55 requests on the homepage | Extra weight and privacy exposure with no conversion benefit | Remove social widgets. Load analytics with consent. Keep a minimal script budget | P2 |
| **P19** | Financing, insurance claims and senior discount mentioned but unexplained | Appear only as list bullets. No pages, no process, no terms | Major purchase anxieties (cost, insurance) go unanswered. Prospects leave to research elsewhere | Financing page (no invented rates or lenders). Insurance-claim guide. FAQ entries. All content to be confirmed by J-Conn | P2 |
| **P20** | No customer reviews on site | No testimonials or ratings. Third-party profiles exist (e.g. Owens Corning, Birdeye, Yelp, Angi) | Missing social proof at the decision point | Omit from the public demo. If J-Conn grants permission later, embed a verified review source with attribution | P3 |
| **P21** | Hours and showroom hidden | Hours only on /location. The showroom/warehouse (a real differentiator vs. storm chasers) is mentioned only there | Visitors don't know when they can call or visit | Hours in the utility bar and footer. "Visit our showroom" block with map | P3 |
| **P22** | Fixed-width desktop layout | The ~940px container leaves about 35% of a 1440px screen empty on each side. Body copy is 13–14px in places | Dated first impression. Lower perceived quality and scale | Fluid 12-column grid, max content width about 1280px, 17–18px body | P3 |
| **P23** | Location page map | The embedded map area appeared blank in the capture | Directions are harder to get | Static map image linking to Google Maps directions | P3 (observed once; re-check) |

---

## 4. UX audit summary (by requested lens)

- **Navigation problems:** P14, P03 (items lost at tablet width), P02 (header not interactive).
- **Visual hierarchy problems:** No dominant message or CTA above the fold. The H1 "Home" sits below 4 equal-weight cards. Long paragraphs on the homepage. Badges at the bottom.
- **Conversion barriers:** P01, P04, P05, P06, P19; no way to send photos of damage; no after-hours path.
- **Mobile usability:** P02, P04, P17; shrunken raster banner; long unbroken text; only one `tel:` link (header icon) — the footer phone number is plain text.
- **Accessibility:** P06 (empty link names), P15 (text in images), P16 (contrast), P17 (targets, skip link); 9/13 portfolio images without alt text.
- **Missing customer information:** response time, process, warranties (none stated), materials offered by brand, financing details, insurance-claim process, service-area boundaries, licences/insurance proof (the site's own "Word of Caution" page tells homeowners to ask for these).
- **Trust-building opportunities:** 47 years in Austin and decades at one address, a family business, a showroom, an in-house crew dedicated to repairs, OC Preferred (verified), BBB A+ (verified via BBB search listing), a "Word of Caution" stance against storm chasers. This is distinctive material that the current design hides.
- **Content organisation:** Content is repeated across Home/Services/About (the same 12-item list appears 3×). Useful education ("Word of Caution") is isolated in a low-traffic page.
- **Form usability:** P05 (no required markers despite the instruction, no autocomplete, no structure, no confirmation expectations).
- **Missing functionality:** estimate wizard, photo upload, service-area search, project filtering, before/after, financing information, FAQ, blog/education, structured data.

---

## 5. Technical audit

### 5.1 Lighthouse / PageSpeed Insights — **NOT COLLECTED**

| Metric | Value | Status |
|---|---|---|
| Lighthouse Performance | — | **Not collected** |
| Lighthouse Accessibility | — | **Not collected** |
| Lighthouse Best Practices | — | **Not collected** |
| Lighthouse SEO | — | **Not collected** |
| Total Blocking Time | — | **Not collected** |
| Page weight (total bytes) | — | **Not collected** |

**Why:** The agent's sandbox cannot reach the site (network allowlist), so the Lighthouse CLI could not run there. A PageSpeed Insights run was started in the browser pane (report dated Dec 14, 2026, 6:19 PM) but its data requests failed with `ERR_CONNECTION_CLOSED` and no scores rendered. The PSI JSON API returned a client error.

**To complete (owner: Rivora, ~5 min):**
```bash
npx lighthouse https://www.jconnroofingrepairservincaustintx.com/ \
  --form-factor=mobile --output=json --output=html \
  --output-path=./docs/research/lighthouse/original-mobile
npx lighthouse https://www.jconnroofingrepairservincaustintx.com/ \
  --preset=desktop --output=json --output=html \
  --output-path=./docs/research/lighthouse/original-desktop
```
Run 3× each and record the median. These become the baseline for `case-study/08-performance-comparison.md`.

### 5.2 Indicative browser measurements (single run — **not** Lighthouse)

Collected with the Performance API on the homepage in the browser pane on the user's computer, 1440×900 emulated viewport, unknown cache state, real (unthrottled) network. Use only as a rough reference.

| Metric | Value | Note |
|---|---|---|
| Time to first byte | 553 ms | `navigation.responseStart` |
| DOMContentLoaded | 1,538 ms | |
| Load event | 1,915 ms | |
| Largest Contentful Paint | 1,612 ms | LCP element = header background `header-bg-1920w.jpg` |
| Cumulative Layout Shift | 0.000 | At time of measurement. The slideshow may shift later |
| HTML document transfer | 24,296 bytes | |
| Requests (homepage) | 55 | 24 scripts, 13 images, 6 fetch, 6 link, 3 CSS, 2 iframes, 1 other |
| Third-party hosts | 8 | static/lirp/irp.cdn-website.com, mpactions.superpages.com, facebook.com, platform.twitter.com, a CloudFront host, rtc.multiscreensite.com |
| Resource byte sizes | **Not collected** | CDN responses lack `Timing-Allow-Origin`, so the browser reports 0 bytes cross-origin |

### 5.3 Image optimisation (observed)

- Images come from the Duda CDN as JPG/PNG width variants (`-480w`, `-801w`, `-1920w`). No WebP/AVIF was observed in the URLs (format negotiation not verified).
- Callout buttons are PNG images (87×25 natural) rather than CSS buttons.
- "Why Choose Us" image: 430px natural, rendered at 213px (about 2× oversize; acceptable for retina screens).
- Below-the-fold images use `loading="lazy"`. All `<img>` tags checked on the homepage have width/height attributes, except the 4 payment icons.
- The LCP element is a CSS background image, so it can't be prioritised with `fetchpriority`.

### 5.4 SEO quick checks

| Check | Result |
|---|---|
| `<title>` | Present, keyword-led, unique per page ✓ |
| Meta description | Present. Says "over 30 years" (stale) ⚠ |
| Canonical | Present ✓ |
| `lang` | `en` ✓ |
| H1 | Menu label on every page ✗ (P10) |
| Structured data | None ✗ (P11) |
| Open Graph | type/url/title/description present. No image ⚠ |
| Viewport meta | `initial-scale=1, maximum-scale=5` — zoom allowed ✓ |
| Landmarks | `<main>` present. 2 nav landmarks. No skip link ✗ |
| Domain | `jconnroofingrepairservincaustintx.com` — long and hard to type. The brand email uses `j-connroofing.com` (domain strategy is a business decision for J-Conn; flagged, not actioned) |

---

## 6. Inputs carried into the redesign

1. **Lead with tenure + locality + family:** "Since 1979", "same Austin address", "family-owned", "showroom".
2. **Make estimating effortless:** a guided flow with photo upload and a clear response promise. An isolated demo backend — nothing is forwarded to J-Conn.
3. **Turn the "Word of Caution" into a trust feature:** a "How to choose a roofer" checklist that J-Conn passes.
4. **Services become pages** (8 verified service groups) and a home explorer.
5. **Show only verified credentials.** Store a verification date in the CMS.
6. **Never reuse J-Conn's photos** in the public demo (copyright notice). Use licensed or original imagery, labelled as representative.
7. **Brand continuity:** J-Conn's lime/chartreuse and black italic wordmark are recognisable equity. Creative directions consider evolving rather than discarding them.
