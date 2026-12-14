# WEB-01-T02 — Design Reference Research

**Date:** 2026-12-14
**Method:** Each site below was opened live in a browser at 1440px (screenshots in `docs/research/references/`, private). Fonts were read from computed styles. Awwwards award data comes from the site's Awwwards page. Where something couldn't be observed (e.g. motion on a page that only partly loaded), it says so.
**Rule:** These are references for *principles*, not templates. Nothing here is cloned. The J-Conn identity is developed separately in `creative-directions.md`.

## Summary

| # | Reference | Category | URL | Learn from |
|---|---|---|---|---|
| 1 | RoofCrafters — Project Gallery | Industry | https://www.roofcrafters.com/project-gallery/ | Map-based project gallery + filter chips |
| 2 | Austin Roof Replacement — Gallery | Industry | https://roofreplacementaustintx.com/gallery | Caption schema, utility bar, Text/Call pair |
| 3 | Austin Roofing & Construction — Gallery | Industry (cautionary) | https://www.austinroofingandconstruction.com/gallery | Grouping by roof type → service page; what *not* to ship |
| 4 | RoofCrafters — Home & Cost Guide | Industry + Conversion | https://www.roofcrafters.com/ · https://www.roofcrafters.com/roofing/cost-of-roofing/ | Aerial hero + inline form; 4-step address-first quote stepper |
| 5 | Rogers-O'Brien Construction | Premium visual | https://r-o.com/ | Texas heritage voice, condensed display type |
| 6 | Bauwerk | Premium visual | https://www.bauwerk.de/en | Oversized type over aerial city photography |
| 7 | UNION© Construction | Premium visual + Animation | https://unionconstruction.ca/ | Type-as-hero, licence number as trust detail, smooth parallax |
| 8 | Wallnut | Animation + Premium | https://www.wallnut.pt/ | GSAP masked headline reveal, scroll-revealed copy, process animation |
| 9 | Roofle RoofQuote PRO | Conversion | https://offers.roofle.com/rqp-travis-harvego | Address → satellite → confirm → contact flow; persistent quote tab |
| 10 | Maman Corp | Animation (cautionary) | https://www.maman-corp.com/ | What heavy intro choreography costs a service business |

Counts against the brief: industry-specific **4** (≥3 ✓) · premium visual **4** (≥3 ✓) · animation **2 + 1 cautionary** (≥2 ✓) · conversion **2** (≥2 ✓).

---

## 1. RoofCrafters — Project Gallery
**URL:** https://www.roofcrafters.com/project-gallery/ · *Central Texas roofer "since 1980", one year younger than J-Conn: the closest heritage peer.*

- **What makes it effective:** The gallery is a **map of Central Texas with clustered project pins** next to a scrolling list of project cards. Each card has a title, town and "+5 photos". Scale and locality show in one glance, without a single testimonial.
- **Section to learn from:** Map + list split; filter chips (All, Roofing, Storm Damage, Siding, Windows, Remodeling…).
- **Layout strategy:** Two-pane app layout (list left about 30%, map right about 70%). Promo bar → header (phone, *Calculate Roof Cost*, *Get a Free Quote*) → mega-menu.
- **Typography:** Roboto throughout, uppercase bold for card titles and CTAs.
- **Color palette:** Navy blue brand, amber/gold CTA (*Calculate Roof Cost*), slate secondary button, white/light-grey surfaces.
- **Image treatment:** Small thumbnails in a 1+3 mosaic per card. Photos are real job-site shots, uncropped.
- **Animation behavior:** Not observed beyond map clustering and lightbox. An exit-intent popup offers a checklist download.
- **Conversion strategy:** Two header CTAs (calculator + quote), a promo banner with financing, a quote form anchored on page, and an exit-intent lead magnet.
- **Mobile experience:** Not tested. The map + list pattern must collapse to list-first with a "Map" toggle.
- **Apply to J-Conn:** Projects page + Service Areas finder share one map component. **Avoid:** promo clutter and exit-intent popups (they conflict with a calm, trusted-family tone).

## 2. Austin Roof Replacement — Gallery
**URL:** https://roofreplacementaustintx.com/gallery

- **What makes it effective:** Disciplined **caption schema**: title = *System — Neighbourhood* ("Standing Seam Metal Roof – Lakeway"), subline = *material • colour*. Every card answers "what, where, which product".
- **Section to learn from:** Project cards; utility bar (hours + Licensed & Insured); header CTA pair.
- **Layout strategy:** Dark full-width page title band → 4-column card grid → mid-page CTA ("Want your roof to look like this?") → closing CTA → dense footer with 12 service-area links.
- **Typography:** Inter (UI sans), bold headings, small grey meta line.
- **Color palette:** Near-black hero band, white cards, burnt amber `#b45309` accent, green "Text Us" button.
- **Image treatment:** 4:3 crops, rounded corners, consistent heights.
- **Animation behavior:** None observed.
- **Conversion strategy:** **Text Us** (SMS) + **Call Us** in the header. Repeated CTA bands. Financing in nav.
- **Mobile experience:** Not tested. The SMS pattern is mobile-native.
- **Apply to J-Conn:** Adopt the caption schema for project data (`category`, `neighbourhood`, `material`, `colour`, `scope`). Utility bar with *verified* hours. **Avoid:** promising "Before & After" in the title without delivering it. The floating SMS widget covered gallery content at 1440px.

## 3. Austin Roofing & Construction — Gallery (cautionary)
**URL:** https://www.austinroofingandconstruction.com/gallery

- **What makes it effective:** Groups imagery **by roof type** (hail damage, shingle, metal, commercial) and links each group to its service page, so the gallery feeds service discovery. The contact form accepts a plan upload.
- **What hurts it:** Template placeholder captions still live ("Slide Title", "Write your caption here"), duplicated and misspelled captions, a self-claim ("the best roofing company in Austin") with no proof.
- **Layout / type / colour:** Single centred column. Roboto headings, Source Sans body. Red buttons on white. Black top bar with phone.
- **Image treatment:** Low-resolution single images per group, plus a YouTube hail-damage video.
- **Animation:** A carousel is implied by the markup. Not confirmed.
- **Conversion:** "Set Up a Free Site Visit Now" button above the gallery. Red "Free Estimate" and "Pay Here" in the top bar.
- **Mobile:** Not tested.
- **Apply to J-Conn:** Project ↔ service cross-linking and photo upload in the estimate flow. **Lesson:** CMS fields need validation (required captions, no placeholder text can ship).

## 4. RoofCrafters — Home & Cost Guide
**URLs:** https://www.roofcrafters.com/ · https://www.roofcrafters.com/roofing/cost-of-roofing/

- **What makes it effective:** A drone aerial of a real re-roof fills the hero. An inline quote card sits on the right with a Google rating. A certification badge row sits at the bottom of the hero. The cost guide puts a **4-step stepper** (Address Search → House Information → Access Results → Schedule Inspection) beside an honest published price range.
- **Section to learn from:** Hero composition (photo + form card + badges), the stepper's progress affordance.
- **Layout strategy:** Classic local-service hero. Content-heavy SEO pages below.
- **Typography:** Roboto. Heavy uppercase display headlines.
- **Color palette:** Navy, amber CTA, slate secondary, white.
- **Image treatment:** Aerial drone photography of finished roofs: the most persuasive roofing image type.
- **Animation:** Not observed.
- **Conversion strategy:** Promo bar, calculator, inline form, rating, badges, financing claim.
- **Mobile:** Not tested.
- **Apply to J-Conn:** Aerial photography for the hero (licensed or commissioned). Address-first step in the estimate flow. **Avoid:** the form crowding the hero, and published prices (J-Conn publishes none, so we don't invent any).

## 5. Rogers-O'Brien Construction
**URL:** https://r-o.com/ · *Texas general contractor with an Austin office. Site by Hart Studio, listed on Awwwards.*

- **What makes it effective:** A confident Texas voice ("Together, we build a better Texas") set in a tall condensed display face. The values section pairs maroon line icons with short, bolded lead-ins. A regional-offices list grounds the brand geographically.
- **Section to learn from:** Hero type lockup. A timeline/progress component in the hero (dates along a bar). Values grid.
- **Layout strategy:** Generous whitespace, left-aligned section titles with a long rule, 4-column values.
- **Typography:** Condensed display faces (computed: "Trump" for H1, "Durno" for subheads), Open Sans body.
- **Color palette:** Maroon/burgundy brand, warm light grey, white, charcoal text.
- **Image treatment:** Full-bleed job-site photography with an angled bottom edge.
- **Animation:** Hero timeline indicator. Other motion not observed (`gsap` not detected).
- **Conversion strategy:** B2B. Careers banner, contact in nav. Not a lead-gen model.
- **Mobile:** Not tested.
- **Apply to J-Conn:** Direction A's condensed type and Texas tone. The heritage timeline idea for "Since 1979" (About section).

## 6. Bauwerk
**URL:** https://www.bauwerk.de/en · *Awwwards Site of the Day, 11 Jun 2021 (Format D), score 7.42.*

- **What makes it effective:** Oversized, light-weight outlined headline layered over a **hazy aerial city photograph**. It feels architectural and calm.
- **Section to learn from:** Hero composition and restraint.
- **Layout strategy:** Thin top nav (property search, projects, services, about). Full-viewport hero. A pill CTA overlapping the type.
- **Typography:** GT Walsheim (computed). Very large display size, light weight.
- **Color palette:** Awwwards lists `#000` and `#ECD06F` (warm yellow). Dark-tinted photography.
- **Image treatment:** Desaturated, dark-overlay aerials.
- **Animation:** Not observed (cookie consent blocked interaction).
- **Conversion:** Property search CTA in hero.
- **Mobile:** Not tested.
- **Apply to J-Conn:** Direction B hero: an aerial of Austin rooftops with an oversized "Since 1979". A light overlay keeps text ≥ 4.5:1.

## 7. UNION© Construction
**URL:** https://unionconstruction.ca/ · *Awwwards Site of the Day, 18 Sep 2021, score 7.37. Built with Locomotive Scroll.*

- **What makes it effective:** The wordmark *is* the hero: a giant grotesk "UNION©" on black. The header carries the phone number, the address and the contractor **licence number (RBQ)** as plain trust details.
- **Section to learn from:** Header information density; type-as-hero.
- **Layout strategy:** Black canvas, 4 tiny nav items, a meta column on the right.
- **Typography:** Neue Haas Grotesk Display (computed), 13px UI text.
- **Color palette:** `#000`, `#9C9C9C`, `#FFFFFF` (Awwwards).
- **Image treatment:** Not visible in the first viewport (type-led).
- **Animation behavior:** Smooth scroll + parallax (Locomotive Scroll, per Awwwards tags).
- **Conversion:** Phone in header. Minimal.
- **Mobile:** Not tested.
- **Apply to J-Conn:** Put verifiable details (address, phone, licence/insurance status) right in the header/utility bar. **Avoid:** 13px text and grey-on-black for an audience that includes seniors.

## 8. Wallnut
**URL:** https://www.wallnut.pt/ · *Portuguese design-and-build firm. Awwwards elements by Forwwward Studio: "Header reveal animation", "Construction zones", "Process scroll animation", "Gantt chart with scroll".*

- **What makes it effective:** Motion carries meaning. The hero headline ("One Team. / One Contract.") **rises out of a mask line by line** over a full-bleed architectural photograph. Further down, the "What that means in practice" copy fades in **word by word as you scroll**, so the explanation is paced, not dumped.
- **Section to learn from:** Hero type mask; scroll-paced copy; process scroll animation (for J-Conn's 5-step process).
- **Layout strategy:** Full-bleed image hero. Left-aligned editorial text blocks with a small yellow section marker.
- **Typography:** PP Mori (SemiBold for the 125px display, Regular for body).
- **Color palette:** Warm wood and stone photography, white type, black body text, yellow marker accent.
- **Image treatment:** Natural-light architecture, warm grade.
- **Animation behavior:** GSAP detected (`window.gsap`). Masked line reveal, scroll-scrubbed word opacity.
- **Conversion strategy:** "Contact us" in header. Cookie banner.
- **Mobile:** Not tested.
- **Apply to J-Conn:** Masked hero reveal (≤ 900ms total, skipped under reduced motion) and a scroll-linked process line. **Avoid:** word-by-word reveals on critical text such as prices, CTAs or contact details.

## 9. Roofle RoofQuote PRO (conversion pattern)
**URL:** https://offers.roofle.com/rqp-travis-harvego · *Vendor marketing page for an instant-quote widget.*

- **What makes it effective:** The quote journey is **address-first**: enter an address, see satellite imagery of your roofs, confirm the structures, then give contact details. There is a persistent vertical **"Instant Roof Quote" tab** on the right edge.
- **Section to learn from:** Step order and the persistent tab.
- **Layout / type / colour:** Aerial suburb background with floating price tags. Heavy rounded display type. Orange + aqua buttons.
- **Animation:** Twinkling stars and floating price tags (decorative).
- **Conversion claims:** The vendor states 8–10% form-completion conversion. **This is unverified vendor data. Do not cite it as evidence in the case study.**
- **Apply to J-Conn:** Step 3 of our estimate flow (property location) uses address autocomplete with a map preview. Sticky estimate tab/bar. **No price output** unless J-Conn supplies pricing rules.

## 10. Maman Corp (cautionary)
**URL:** https://www.maman-corp.com/ · *Awwwards Site of the Day, 10 Jul 2018 (Immersive Garden).*

- **Observation:** 5 seconds after load the 1440px viewport still showed a near-black screen with an intro animation in progress and no readable content.
- **Lesson for J-Conn:** No preloaders and no blocking intro. The hero headline and CTA must be readable on the first frame. Motion only enhances.

---

## Cross-reference synthesis

| Pattern | Seen in | Use for J-Conn |
|---|---|---|
| Utility bar: hours · licensed/insured · phone | #2, #7 | Section 01 (verified hours only) |
| Dual contact CTA (Call + Estimate/Text) | #1, #2, #4 | Header + sticky mobile bar |
| Aerial roof photography hero | #4, #6, #9 | Hero (licensed imagery) |
| Caption schema (system · neighbourhood · material · colour) | #2 | Project CMS fields |
| Map + filters for projects/areas | #1 | Projects + Service Areas |
| Address-first stepper | #4, #9 | Estimate flow step 3 |
| Heritage timeline | #5 | About — "Since 1979" |
| Masked type reveal, scroll-paced process | #8 | Hero, Our Process |
| Licence/credential detail in header | #7 | Trust line (verified only) |
| Avoid: placeholder content, exit popups, blocking intros, 13px grey text | #3, #1, #10, #7 | QA checklist |

## Not yet researched (open items)
- MotionSites, SiteInspire, Land-book and Behance were not browsed in this pass. The Awwwards and live-site references above already cover the required counts. Add 1–2 from SiteInspire's "architecture" tag in T05 if Direction B is chosen.
