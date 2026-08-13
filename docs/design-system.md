# Design system

**Status: v1.0 — ratified.** Implemented in `src/app/globals.css` and
`src/components/`. Verified live at `/{locale}/design`.

Every ratio below was computed, not estimated. Every token below is rendering
in the browser, not just declared.

## Token architecture

Three layers, each referring only to the one above:

1. **Primitive** — raw values (`--color-sand`, `--radius-md`). Never used in a
   component.
2. **Semantic** — role (`--color-surface-base`, `--color-text-muted`,
   `--color-accent-technical`). This is what components consume.
3. **Component** — only where a component needs its own knob. Kept minimal.

Declared with Tailwind v4's `@theme`, so every token is simultaneously a CSS
custom property and a utility class. **No component contains a raw hex, a raw
px, or a raw duration.**

## Colour

### Surfaces

| Token | Value | Use |
|---|---|---|
| `surface-base` | `#080808` | page background |
| `surface-raised` | `#111111` | cards, footer |
| `surface-overlay` | `#181818` | modals, drawers, popovers |
| `surface-inset` | `#1F1F1F` | inputs, wells, active tabs |

Obsidian is `#080808`, **not** `#000000`. Pure black smears on OLED during
scroll and collapses the separation between stacked surfaces. (This one point
of the UI/UX Pro Max output was correct and was kept.)

### Text — measured against `surface-inset`, the worst case

| Token | Value | Ratio | Grade |
|---|---|---|---|
| `text-primary` | `#F5F5F5` | 15.12:1 | AAA |
| `text-muted` | `#A1A1A1` | 6.38:1 | AA |
| `text-subtle` | `#8A8A8A` | 4.77:1 | AA |

`text-subtle` was moved from the originally proposed `#7A7A7A`, which measured
**3.84:1** on `surface-inset` and failed AA for body text.

### Accents

| Token | Value | On base | On inset | Rule |
|---|---|---|---|---|
| `accent-premium-bright` | `#E2C79A` | 12.27:1 | 10.10:1 | text, focus ring |
| `accent-premium` | `#C8A878` | 8.90:1 | 7.32:1 | text, fills, borders |
| `accent-premium-deep` | `#A98B5C` | 6.23:1 | 5.13:1 | borders, hover |
| `accent-technical` | `#18A879` | 6.60:1 | 5.43:1 | text, fills |
| `accent-technical-deep` | `#0F6B4F` | 3.09:1 | **2.54:1** | **structural only** |

**Hard rule:** `accent-technical-deep` never carries text and never sits behind
text. It is for borders, large graphic shapes and 3D lighting. Anywhere emerald
must be legible, `accent-technical` is used.

Fills invert to obsidian text: `#080808` on sand is 8.90:1, on emerald 6.60:1.

### Borders and status

`border-subtle` `#262626` is decorative — separators and hairlines.
`border-strong` `#6E6E6E` bounds real controls and meets the 3:1 non-text
requirement (3.23:1 on `surface-inset`).

`status-danger` `#EC5F64` (5.01:1) — moved up from `#E5484D`, which measured
4.21:1 on raised surfaces. `status-warning` `#E2A03F` (7.33:1).
`status-success` reuses `accent-technical`.

Focus ring is `accent-premium-bright`, which clears **10:1 on every surface we
ship**. It is never removed.

### Discipline

Black is the foundation. Sand and champagne are the premium accent. Emerald is
the technological accent. Not all colours everywhere — each accent needs a
reason to appear.

## Typography

| Script | Family | Role |
|---|---|---|
| Arabic | IBM Plex Sans Arabic (300–700) | display + body |
| Latin | Manrope (variable) | display + body |
| Numeric / technical | IBM Plex Mono (400, 500) | prices, codes, step numbers |

Plex Arabic and Plex Mono share a design system, so the technical layer sits
coherently against Arabic copy. Self-hosted by `next/font` — no runtime request
to Google, no layout shift, no third-party origin.

### Per-script leading

Arabic and Latin do **not** share a line-height. Arabic ascenders and
descenders need more vertical room, and Arabic has no capitals, so its
effective x-height runs larger. `:lang(ar)` overrides the tokens:

| Token | Latin | Arabic |
|---|---|---|
| `--lh-tight` | 1.1 | 1.3 |
| `--lh-heading` | 1.2 | 1.4 |
| `--lh-body` | 1.6 | **1.9** |
| `--tracking-display` | −0.02em | **0** |

Arabic is never letter-spaced. The script is cursive; tracking breaks the joins
between glyphs and makes it read as broken rather than airy.

### Scale

`2xs` 11 · `xs` 12 · `sm` 14 · `base` 16 · `lg` 18 · `xl` 22 · `2xl` 28 ·
`3xl` 36 · `4xl` 48 · `5xl` 64 · `6xl` 88 · `7xl` 120.

Body never goes below 16px. Headings and body carry `overflow-wrap: break-word`
— a single long token (a brand name at display size, a URL) is wider than a
phone viewport and will otherwise force horizontal scroll.

## Spacing, radius, elevation

4px base spacing scale. Radius is restrained and deliberate — `xs` 2 · `sm` 4 ·
`md` 8 · `lg` 12 · `xl` 16 · `pill`. Nothing above 16px except pills, because
the brief rejects uniformly rounded cards.

Elevation comes from **surface value plus a hairline top edge**, not drop
shadows — a shadow against `#080808` renders as nothing. `shadow-overlay` is
reserved for genuinely floating layers.

## Motion

| Tier | Token | Duration | Use |
|---|---|---|---|
| Fast | `--duration-fast` | 180ms | hover, focus, toggle, press |
| Normal | `--duration-normal` | 380ms | reveals, cards, accordions |
| Slow | `--duration-slow` | 700ms | hero entrance, section change |
| Cinematic | `--duration-cinematic` | 1000ms | full-screen transitions |

Easings: `--ease-out-expo` `cubic-bezier(0.16, 1, 0.3, 1)` for entrances,
`--ease-out-soft` for UI feedback, `--ease-in-out-cine` for cinematic moves.

Keyframes: `mg-fade-in`, `mg-rise`, `mg-scale-in`, `mg-slide-in-start`,
`mg-accordion-open`, `mg-accordion-close`.

Press feedback is `scale(0.98)` — a nudge, not a bounce. Only `transform` and
`opacity` animate.

**Reduced motion** collapses all animation and transition to 1ms, so motion
resolves to its *end state* instantly rather than being cancelled mid-flight.
Verified present in the compiled stylesheet.

## RTL foundations

- Logical properties exclusively — `ms/me`, `ps/pe`, `start/end`, `text-start`.
- `--mg-dir` is `1` in LTR and `−1` in RTL. Multiplying any x-axis transform by
  it makes physical transforms express *logical* direction. The Drawer uses it:
  `side="end"` resolves to the right edge in French and the left edge in
  Arabic, verified in both.
- Radix `DirectionProvider` is mounted in the root layout. Without it, Select
  and Tooltip resolve `start`/`end` as if the document were always LTR and open
  off the wrong edge.
- Numerals stay Western in all locales — Mauritanian usage, and consistent with
  prices and phone numbers.

## Components

**Primitives** (`src/components/ui/`): Button, IconButton, Card, GlassCard,
Badge, Field, Input, Textarea, Select, Modal, Drawer, Tabs, Accordion, Tooltip,
Toast.

**Layout** (`src/components/layout/`): Navbar, Footer, Container, Wordmark,
LanguageSwitcher, MobileNav, Providers.

Radix supplies behaviour and accessibility (focus trap, focus restore, roving
tabindex, typeahead, `aria-*`); all styling is our own tokens. Toast is
hand-rolled — Radix's is deprecated, and it is a live region plus a stack.

Notable contracts:

- `IconButton` **requires** a `label`. An icon-only control is invisible to
  screen readers without one, so the type system enforces it.
- `Field` owns the label/helper/error wiring and sets `aria-describedby` and
  `aria-invalid`. Placeholder-only labels are impossible by construction.
- `GlassCard` is for panels over *moving* content only. It is not the default
  card, and its blur is dropped below `md` where it costs more than it gives.
- `Badge variant="placeholder"` marks unreal content (ADR-009).

## Responsive

Breakpoints: `sm` 480 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1440 ·
`3xl` 1920.

Touch targets are ≥44px on coarse pointers. The dense `sm` control size is a
*desktop* size and grows via `pointer-coarse:` — verified: zero undersized
controls at 375px with touch emulation, where previously four were 36px.

## Verified

At 1280 and 375, in `ar` (RTL) and `en` (LTR):

- ✅ `dir`/`lang` correct, per-script leading applied (1.9 vs 1.6)
- ✅ Drawer `end` → left in Arabic, right in English
- ✅ No horizontal scroll
- ✅ No undersized touch targets on coarse pointer
- ✅ No console errors, no failing resources
- ✅ Focus ring, reduced-motion block and all six keyframes present in CSS
- ✅ `npm run check` green

## Open for Phase 03

1. Does obsidian + sand + emerald hold across twelve sections, or does it need
   a fourth value to avoid monotony?
2. Does Plex Arabic hold at `6xl`/`7xl`, or does the hero need a display face?
3. How literal should the "M" be in 3D, given no logo exists?
4. Where does the sand-particle motif earn its place — and where would it just
   be decoration?
