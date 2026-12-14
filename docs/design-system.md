# Design System — "Elm Forest" v1 (WEB-01-T05)

Direction C, approved 2026-12-14. Visual reference: the "Elm Forest design system v1" board on the design canvas (https://claude.ai/artifact/YNkpLAjYC7RK99kpjWHZ1H, page "Homepage design · Direction C").

## Brand colours
| Token | HEX | Use | Contrast |
|---|---|---|---|
| `navy-950` | #0A1828 | Utility bar, footer | chartreuse on it 10.9:1 |
| `navy-900` | #12263F | Primary brand, dark sections, secondary buttons | white 15.3:1 |
| `navy-700` | #1C3657 | Hover on dark, dividers on dark | white 12.3:1 |
| `chartreuse-400` | #C8D23F | Primary CTA fill, tags, numerals on navy | navy text 9.27:1 |
| `chartreuse-500` | #B5BF2E | CTA hover | navy text 7.61:1 |
| `cream-50` | #FAF7F0 | Page background | navy 14.3:1 |
| `sand-200` | #EDE6D8 | Alternating sections, info cards | slate 6.1:1 |
| `line` | #E2D9C8 | Decorative borders (not for inputs) | — |
| `slate-600` | #4A5563 | Secondary text | 7.08:1 on cream |
| `slate-400` | #7B8594 | Input borders (non-text ≥3:1) | 3.7:1 on white |
| `mist` | #DCE3EC | Body text on navy | 11.8:1 |
| `success` | #2F6B45 | Confirmations, "verified" | 6.34:1 white |
| `danger` | #B42318 | Errors | 6.57:1 white / 6.14:1 on cream |
| `clay` | #B4532A | Storm/urgent emphasis | 4.99:1 white |
| `amber` | #E9A23B | Small highlights on navy only | 7.05:1 on navy |

Rule: chartreuse covers ≤10% of any viewport. It is never used for body text on light backgrounds.

## Typography
| Role | Font | Desktop | Mobile |
|---|---|---|---|
| Display / H1 | Plus Jakarta Sans 800, -0.025em | 66–72 / 1.03 | 36–40 / 1.08 |
| H2 | Plus Jakarta Sans 800, -0.015em | 40–44 / 1.08 | 28–30 / 1.12 |
| H3 | Plus Jakarta Sans 700 | 28 | 22 |
| Eyebrow | Plus Jakarta Sans 700, caps, 0.08em | 14 | 12 |
| Body L | Source Sans 3 400 | 20 / 1.55 | 18 |
| Body | Source Sans 3 400 | 18 / 1.6 | 17 |
| Small / caption | Source Sans 3 400–600 | 15–16 | 14–15 |
| Numerals | Barlow Condensed 700 | "1979", step numbers, stats only | |
| Wordmark (demo) | Barlow Condensed 800 italic "J-CONN" | Neutral text lockup, not J-Conn's logo | |

Minimum reading text is 16px. Never below 14px for any label.

## Layout
- Container max 1280px. Gutters 20 (≤767) / 32 (768–1279) / 48 (≥1280).
- Breakpoints: 390 · 768 · 1024 · 1280 · 1440.
- 12-column grid desktop, 4-column mobile. Section padding 104–112 desktop, 48–64 mobile.
- Spacing scale: 4 8 12 16 24 32 48 64 96 128.
- Radius: 6 (badges) · 10 (inputs) · 12 (buttons, chips) · 16–20 (cards, media) · pill.
- Shadows: `sm 0 1px 2px rgba(10,24,40,.06)` · `md 0 8px 24px rgba(10,24,40,.08)` · `lg 0 24px 48px rgba(10,24,40,.12)`. Used sparingly, mainly on floating tags and map labels.

## Components
- **Buttons:** min-height 48 (54 in forms). Primary = chartreuse/navy. Secondary = navy/white. Outline = 2px navy (white on dark). Text link with 4px underline offset. Disabled = line bg + slate text. Focus = 3px outline, 3px offset (navy on light, chartreuse on dark). Press scale 0.98, 120ms.
- **Inputs:** visible label above, helper below, error below in danger with a 2px danger border, and `aria-describedby`. 52–56px tall. 17–18px text. `autocomplete` on every personal field.
- **Chips (single-select):** ≥52px tall. Selected = navy fill + white text. Rendered as `role="radio"` within `radiogroup`, or `aria-pressed` buttons.
- **Cards:** white, 1px line border, 18px radius. Media 4:3. Meta line (category · location) → title → spec line → text link.
- **Badges:** "SAMPLE PROJECT" (sand) on every non-authentic project. "VERIFIED <month year>" (success tint) on credentials, with `verified_at` from the CMS.
- **Before/after:** drag handle + visible range input (keyboard, screen reader) + "Show before / Show after" buttons. Uses `clip-path`, not width animation.
- **Accordion (FAQ):** button with `aria-expanded`, ≥64px rows, one open at a time.
- **Sticky mobile bar:** 76px, Call (outline) + Free Estimate (primary, 2× width). Hidden while the estimate form is open.

## Motion
| Token | Value | Use |
|---|---|---|
| `dur-press` | 120ms | Button press |
| `dur-hover` | 200ms | Colour/underline hover |
| `dur-swap` | 300ms | Service image crossfade, chip state |
| `dur-reveal` | 600ms | Hero headline mask, section fade-up (16px) |
| `ease-out` | `power2.out` / cubic-bezier(.33,1,.68,1) | Entrances |
| `ease-in` | `power2.in`, 30% shorter | Exits |

At most 1–2 animated elements per viewport. No pinning or scroll-jacking. Hero photo drift ≤1.04 scale over 12s. Under `prefers-reduced-motion`, final states only: no drift, parallax or line-draw.

## Accessibility checklist (applies to every page)
WCAG 2.2 AA contrast (pairs above) · ≥44px targets with ≥8px gaps · skip link · visible focus · labels on all inputs · errors announced (`role="alert"` / `aria-live`) · alt text on all content images (decorative `alt=""`) · no information by colour alone · drag always has a non-drag alternative.
