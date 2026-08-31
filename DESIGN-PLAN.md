# Design Plan — Lab Website (Pass 1 + Pass 2)

Per `design-process.md`. Written before code; kept with the site as its record.

## Framing

- **Purpose:** the persona's canonical home — the harbor every platform
  (store, YouTube, Patreon, GitHub) links back to; trust surface for
  privacy-conscious visitors; SEO surface for problem searches.
- **Tone:** calm-epic. Day pages sit near "calm craftsman"; dusk pages may
  lean epic (Voyage, Stoa). Functional copy stays 100% Creator everywhere.
- **Constraints:** static GitHub Pages, no build step, no analytics, no
  payments (Patreon only), responsive 320px→wide, reduced-motion honored.
- **Differentiation:** the two-light system + the star-map opening + the
  voyage chart. No competitor can paste these — they're built from the lab's
  own emblem, palette inversion test, and myth-world.

## Subject grounding

The site's world is the *harbor*: the fleet moored on day pages, the sea and
the porch at dusk. Vocabulary follows (fleet, chart, ship's log, at sea,
harbor) — structure encodes it: URLs are flat (each product a root-level slug,
endorsed-house style), categories only appear when non-empty.

## Type roles

- Display: **Cinzel** — the lab surface's carved-capital face (recorded reason:
  the emblem is an inscription; the site is its stone). Hero, wordmark,
  section-title caps, Stoa quotes. Never in body copy or buttons.
- Body/UI: system stack. Scale: hero `clamp(2rem,6vw,3.1rem)`, sub
  `~1.1-1.25rem`, body `1rem/1.6`, meta `0.85-0.92rem`. Type in rem
  throughout; tracking tightened only on hero (-0.02em).

## Layouts (one sentence each)

- **index:** hero (emblem/tagline/lede) → fleet cards → principles chips →
  elsewhere → quiet support line.
- **cyclops:** eye hero + CTA → lede → feature grid (8 specifics) → store
  shots → dark portrait panel → permission table → known limitations → FAQ →
  CTA.
- **voyage:** Greek first line → persona prose → SVG nautical chart (islands =
  shipped work).
- **stoa:** intro (Stoa Poikile) → entries: decision-question + Stoic quote +
  the lab's reasoning; print stylesheet.
- **log / now / privacy / 404 / night:** single-column, minimal.

## Signature element (exactly one, site-level)

**The sky**: the star-map opening that draws the emblem as a constellation,
resolving into the two-light world (ivory day / umber dusk). Everything else
(meander progress, the watching eye, chart) are quiet supporting gestures —
boldness is spent once.

## Myth-per-surface ledger

index: "Many turns. One craft." · cyclops: "One eye. The whole page." ·
voyage: the Odyssey line · stoa: the Painted Porch · log: ship's-log framing ·
now: "At sea" · 404: "This isn't Ithaca." · night: the Odyssey XI line.
One each; functional copy plain.

## Pass 2 critique (answered)

- *Same if painted another color?* No — the intro, chart and portrait are
  emblem- and myth-specific; the dusk theme is the brand's own inversion test.
- *Decorative structure?* The chart encodes real shipping history; principles
  chips are facts; no fake numbering/timelines.
- *Boldness in one place?* Yes — the sky; other gestures are sub-200ms or
  static.
- *Complexity matches intent?* Maximal on index/cyclops/voyage (full
  execution), precision-minimal on log/now/privacy.

## Review checklist result

Semantic landmarks + one h1/page (night: sr-only h1); keyboard: links/buttons
native, focus-visible gold ring; contrast: umber-on-ivory body, dusk body
#F3EBD5 on #1E1707 (>10:1); touch targets ≥44px on nav/buttons; motion:
reduced-motion kills intro/blink/twinkle, transitions ≤250ms ease-out; copy:
specific verbs, honest limitations; responsive verified at 320/390/1280 via
headless Chromium screenshots; zero blue; English-only (privacy page carries
the required TR section).
