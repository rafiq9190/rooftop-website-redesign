# WEB-01-T03 — Creative Directions

**Status:** ⏸ Awaiting approval. No implementation until a direction is approved.
**Inputs:** `existing-website-audit.md` (problems P01–P23), `design-references.md` (refs #1–#10).
**Audience (from the audit):** Greater-Austin homeowners and small property managers. Many are 45+ (J-Conn offers a senior discount). Often anxious (active leak, storm, insurance claim). Comparing local roofers with door-knocking storm chasers. Commercial/apartment work is secondary.
**Brand equity worth keeping:** "Since 1979", the black italic J-CONN wordmark, the lime/chartreuse colour, the family business, one Austin address for decades, the showroom.

All text/background pairs below were contrast-checked (WCAG 2.2 relative luminance). Ratios are listed per palette.

---

## Direction A — Premium American Contractor · "Since '79 Workwear"

**Visual concept.** A heritage workwear brand crossed with a well-run crew: tall condensed type, steel rules, spec-plate labels and measurement ticks, deep charcoal with one hard construction-orange signal. It reads "we've done this ten thousand times".

**References:** Rogers-O'Brien (#5) for condensed type and Texas voice · RoofCrafters (#4) for the direct conversion hero · Wallnut (#8) for the masked type reveal.

**Palette**
| Token | HEX | Use |
|---|---|---|
| Charcoal | `#16181B` | Primary dark, text |
| Graphite | `#2B2F34` | Dark surfaces |
| Construction Orange | `#E8590C` | Large fills, rules, icons (charcoal text on it = **4.97:1**) |
| Burnt Orange | `#C2410C` | Buttons/links with white text (**5.18:1**) |
| Warm White | `#F5F1EA` | Background (charcoal on it = **15.8:1**) |
| Concrete | `#D9D3C7` | Dividers, cards |
| Steel | `#5E656D` | Muted text on Warm White (**5.24:1**) |

**Typography:** Barlow Condensed 700/800 (display, uppercase) · Barlow 400/500 (body, 18px) · IBM Plex Mono 500 (spec labels, sparingly).

**Hero composition.** A full-bleed dark photograph of a crew on a pitched roof at golden hour. Bottom-left, a stacked 3-line headline "PROTECTING / AUSTIN HOMES / SINCE 1979." at about 120px with an orange rule underneath. Below it, the primary button "Request a Free Estimate" (burnt orange) and a secondary "Explore Our Work" (outline). Bottom-right, a "spec plate" with three verified facts in mono labels.

**Homepage layout.** Charcoal utility bar → sticky nav → hero → spec-plate trust row → services as a numbered index 01–08 with a photo pane → problem finder as 6 icon tiles → projects as a horizontal strip with spec labels + before/after → process as a ruled timeline → About with a 1979→today timeline → area finder → financing → FAQ → full-width orange closing CTA → charcoal footer.

**Image direction.** High-contrast, warm-graded job-site photography: crews, materials, trucks, drone shots of finished roofs. No smiling-stock homeowners.

**Animation strategy.** Fast and decisive: 250–450ms, `power3.out`. Headline masked wipes, like tape being pulled. Orange rules draw on enter. Year counter for "47 years" (computed from 1979). No parallax beyond 4%.

**Mobile experience.** Condensed type fits strong headlines in 2–3 lines. Charcoal sticky bottom bar: `Call` | `Free Estimate` (orange). Spec plate becomes a horizontal scroll of chips.

**Advantages:** Decisive, confident, conversion-first. Condensed type saves space on mobile. Signals scale and craft.
**Disadvantages:** Orange/amber is the category default (refs #2, #4, #9 all use it), so it is less distinctive. It can feel cold or macho to older homeowners. It discards J-Conn's lime equity.

---

## Direction B — Modern Architectural · "Limestone"

**Visual concept.** Austin limestone, cedar and big Hill Country light. The roof is treated as architecture: editorial layouts, oversized serif type, generous negative space, cinematic aerials and material close-ups (shingle granules, standing-seam ribs, flashing).

**References:** Bauwerk (#6) for type over aerial · Wallnut (#8) for cinematic reveals · UNION© (#7) for type-as-hero.

**Palette**
| Token | HEX | Use |
|---|---|---|
| Bone | `#F7F4EF` | Background |
| Limestone | `#ECE7DE` | Surfaces (ink on it = **14.71:1**) |
| Ink | `#151617` | Text |
| Slate | `#2A2E31` | Dark sections (bone on it = **12.48:1**) |
| Clay | `#9A4A2F` | Accent, links, buttons (on bone = **5.64:1**) |
| Stone | `#6E6A62` | Muted text (on bone = **4.91:1**) |
| Cedar | `#B88A5A` | Decorative only (fails text contrast — never for text) |

**Typography:** Instrument Serif (display, roman + italic, 96–180px) · Inter 400/500 (body, 18px) · Inter Tight 600 (labels/nav).

**Hero composition.** A full-viewport aerial of Austin rooftops at dusk with a slow 1.00→1.05 push-in. "Since 1979." in serif across about 80% of the width, half-overlapping the skyline. A small left-column paragraph and two text-buttons. Trust facts run along the bottom edge as a fine-print line.

**Homepage layout.** Asymmetric 12-column. Services as an editorial index list: hovering a title reveals a material close-up. Projects as large staggered images with captions in the margin. Process as a horizontal scroll-linked line (no pinning). About as a long-form essay with archive-style photos. FAQ as a 2-column editorial list.

**Image direction.** Architectural photography: aerials, golden-hour elevations, macro material textures, desaturated slightly toward warm stone.

**Animation strategy.** Cinematic: 800–1200ms, `expo.out`. Masked serif line reveals, clip-path image reveals, 8–12% parallax. Must be cut back hard under reduced motion and on low-end mobile.

**Mobile experience.** Serif display scales to about 56px. Editorial rhythm becomes a single column. Sticky CTA still required. Heaviest image budget of the three.

**Advantages:** The most memorable and award-friendly. Highest portfolio value for Rivora. Raises the perceived quality of the business.
**Disadvantages:** Mismatch with J-Conn's practical, repair-heavy, coupon- and senior-discount customer base. CTAs compete with art direction. Depends on premium photography we don't have (the original site's images are copyrighted), so with stock imagery it risks looking like a template. Highest performance risk.

---

## Direction C — Trusted Local Roofing Expert · "Elm Forest" *(named for J-Conn's street)*

**Visual concept.** "The family business down the road that's been here since 1979." Warm, clear and neighbourly. Professional navy carries trust. J-Conn's own lime is evolved into a refined **Heritage Chartreuse** signature accent, which keeps brand recognition and stands apart from the orange-heavy competition. Warm cream and sand surfaces, real people, plain-English copy.

**References:** Austin Roof Replacement (#2) for the utility bar, caption schema and dual CTA · RoofCrafters (#1, #4) for the map gallery and address-first stepper · Rogers-O'Brien (#5) for the heritage timeline.

**Palette**
| Token | HEX | Use |
|---|---|---|
| Navy | `#12263F` | Primary (white on it = **15.28:1**) |
| Deep Navy | `#0A1828` | Footer, dark bands |
| Heritage Chartreuse | `#C8D23F` | Signature accent + primary CTA fill with navy text (**9.27:1**). Keep to about 10% of any screen |
| Cream | `#FAF7F0` | Background (navy on it = **14.28:1**) |
| Sand | `#EDE6D8` | Cards, alternating sections |
| Slate | `#4A5563` | Body/muted text on cream (**7.08:1**) |
| Amber | `#E9A23B` | Small highlights on navy only (**7.05:1**) |
| Clay | `#B4532A` | Storm/urgent states with white text (**4.99:1**) |

**Typography:** Plus Jakarta Sans 700/800 (headings) · **Source Sans 3** 400/600 (body, 18px). Source Sans continues the original site's Source Sans Pro, a quiet continuity. Barlow Condensed 700 for big numerals only ("1979", step numbers), borrowed from A.

**Hero composition.** A split hero. On the left (navy, about 45%): eyebrow "Family-owned · Austin, TX", headline "Protecting Austin homes since 1979.", one supporting line, a chartreuse "Request a Free Estimate" and an outline "Explore Our Work", then a trust line with verified items. On the right (about 55%): a warm photograph of a finished re-roof on a Central-Texas home with slow drift. A chartreuse tag pinned to the photo reads "47 years · family-owned · 7302 Elm Forest Rd". (The site says the same location for "over 30 years". Don't claim 47 years at one address unless J-Conn confirms it.) The headline reveals line by line through a mask (from B), 600ms total.

**Homepage layout.** Utility bar (service area · verified hours · phone · estimate) → sticky nav → split hero → trust band on cream (verified only) → **split-screen service explorer** (8 titles left, crossfading image + summary right) → **Roof Problem Finder** (6 large chips → recommended service + pre-filled estimate) → featured projects (caption schema, sample-labelled) → before/after slider → 5-step process with a drawn connector line → About with a 1979→today timeline → service-area finder (city/ZIP) → financing (no invented terms) → FAQ → closing CTA on navy → footer with independent-redesign disclosure.

**Image direction.** Authentic, warm, human: crew at work, a homeowner and estimator on a porch, the showroom, finished roofs on real Austin-style homes (limestone, brick, Hill Country). Natural light, no heavy filters. All licensed or commissioned. Representative images are labelled.

**Animation strategy.** Approachable: 200–600ms, `power2.out`. Masked hero headline. Gentle 16px fade-ups (one or two elements per view). Service image crossfades (300ms). Process connector draws on scroll. The before/after handle nudges once to signal it can be dragged. Button press scale 0.98. `prefers-reduced-motion` gives static final states.

**Mobile experience.** Hero fits in 844px with both CTAs visible. Sticky bottom bar: `Call 512-479-0510` | `Free Estimate`. Problem finder as a 2-column grid of thumb-sized chips (≥ 56px). Services become an accordion with images. Area search is the first field on the Service Areas page.

**Advantages:** Best fit for the actual audience and their anxieties (leaks, storms, insurance, trust). Clearest conversion path. Preserves brand equity (chartreuse, Source Sans, "Since 1979"). Stands apart from orange competitors. Least dependent on premium photography. Lowest performance risk.
**Disadvantages:** Could feel "safe". Mitigated by A's condensed numerals and B's cinematic hero reveal. Chartreuse can read as acidic if overused, so it is limited to CTAs, tags and small marks.

---

## Comparison

| Criterion | A · Workwear | B · Limestone | C · Elm Forest |
|---|---|---|---|
| Fit with J-Conn's customers | ●●●○ | ●●○○ | ●●●● |
| Conversion clarity | ●●●● | ●●○○ | ●●●● |
| Distinctiveness vs. Austin competitors | ●●○○ | ●●●● | ●●●○ |
| Brand continuity | ●●○○ | ●○○○ | ●●●● |
| Dependence on premium photography | Medium | High | Low–Medium |
| Performance / accessibility risk | Low | High | Low |
| Portfolio "wow" for Rivora | ●●●○ | ●●●● | ●●●○ |

## Recommendation — **Direction C "Elm Forest"**, with two borrowings

1. **From A:** Barlow Condensed numerals for "1979", the 47-year counter and process step numbers. This adds craft and backbone.
2. **From B:** The cinematic hero treatment (slow image drift + masked headline reveal), so the first impression is memorable rather than template-like.

**Why:** J-Conn's advantage is *trust built over 47 years in one city, decades at one address*, not architectural prestige. The audit's top problems (P01 no CTA, P04 empty mobile hero, P05 weak form, P07 no service pages) are conversion and clarity problems. C solves them most directly. It also keeps the brand recognisable to existing customers, which matters if the concept is ever shown to the owner.

## Decisions needed from you
1. Approve C (as recommended), or choose A or B.
2. Photography: commission/licence real Austin roofing photos, or use clearly labelled licensed stock for the demo?
3. Wordmark: recreate the J-Conn wordmark (needs the owner's permission to publish), or use a neutral text lockup in the public demo?
