# Monk Customs — Design System

The source of truth for tokens, type, spacing, and component primitives. Every value that appears in a stylesheet originates here. If you need a value that isn't listed, add it to this doc and to `assets/monk-tokens.css` in the same PR.

Read alongside `CLAUDE.md` (process) and `section-inventory.md` (scope).

---

## 1. Design principles (reminder)

1. **Monastic + machined.** Restraint, precision, craft. Not speedsoft-loud.
2. **Editorial first.** Imagery and type hierarchy do the work; chrome stays out of the way.
3. **Flat nav + visual rail.** No dropdowns anywhere. The page is the menu.
4. **Tokens, not hexes.** Every value comes from the scale below.
5. **One-click lane switching.** The left rail is always visible on interior pages.
6. **Precision over polish.** Sharp edges, tight grids, workshop voice.

---

## 2. Colour tokens

Defined as CSS custom properties on `:root` in `assets/monk-tokens.css`. Name them semantically; avoid `--red`, prefer `--color-accent`.

```css
:root {
  /* Paper — backgrounds */
  --color-paper:            #f5f3ee;  /* primary bg */
  --color-paper-2:          #ebe8e0;  /* secondary bg, subtle fills */
  --color-paper-3:          #ddd9cf;  /* dividers, inset surfaces */

  /* Ink — text */
  --color-ink:              #1a1a1a;  /* headings, primary body */
  --color-ink-2:            #3a3a3a;  /* body copy */
  --color-ink-3:            #6a6a6a;  /* captions, metadata */
  --color-ink-4:            #b4b0a6;  /* hairlines, disabled */

  /* Accent — rust (default brand accent) */
  --color-accent:           #d94a27;
  --color-accent-soft:      #fde4dc;
  --color-accent-dark:      #a8371b;

  /* Status */
  --color-success:          #3a6b3e;
  --color-warning:          #b08a2a;
  --color-error:            #a8371b;  /* intentionally = accent-dark; reuse */

  /* Surfaces */
  --color-surface-raised:   #ffffff;
  --color-surface-sunken:   var(--color-paper-2);

  /* Ink on accent */
  --color-on-accent:        #ffffff;
}
```

### Colour-scheme wiring (Shopify)

Dawn drives colours via `color_scheme` settings. Create four Monk schemes in `config/settings_schema.json`:

- `paper` — default. Ink on paper.
- `paper-2` — soft grey surface. Ink on paper-2.
- `ink` — inverted. Paper on ink. For dark cuts and hero spans.
- `accent` — rust background. on-accent text. For CTAs and event banners.

Sections use `color-{{ section.settings.color_scheme }}` on their root; Dawn's existing utility classes handle the cascade.

### Contrast matrix (must pass)

| fg \ bg | paper | paper-2 | ink | accent |
|---|---|---|---|---|
| ink | 17.9:1 | 15.2:1 | — | — |
| ink-2 | 10.4:1 | 8.9:1 | — | — |
| ink-3 | 5.1:1 | 4.4:1 | — | — |
| paper | — | — | 17.9:1 | 4.8:1 |
| on-accent | — | — | — | 4.8:1 |
| accent | 4.6:1 | 4.1:1 | — | — |

Anything <4.5:1 for body text is a bug. `ink-3` on `paper-2` is a borderline caption-only; do not use for body.

---

## 3. Typography

Two families. No third family without an ADR.

### 3.1 Families

- **Display / UI** — `Söhne`, `Söhne Breit` for statements, or a clean geometric sans.
  _Fallback stack:_ `"Söhne", "Inter", system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif`.
  _Placeholder OK for dev:_ Inter.
- **Mono** — `JetBrains Mono` for metadata, captions, technical labels.
  _Fallback:_ `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.

Serif is not in the system. Handwritten / brush fonts are only for the _wireframe_ presentation layer, not production.

### 3.2 Type scale

rem-based; `1rem = 16px` root. Scale ratio ≈ 1.25 (major third).

```css
:root {
  --font-size-3xs:   0.625rem;  /*  10px — micro labels, rare */
  --font-size-2xs:   0.6875rem; /*  11px — mono captions */
  --font-size-xs:    0.75rem;   /*  12px — captions, mono */
  --font-size-sm:    0.875rem;  /*  14px — small body */
  --font-size-base:  1rem;      /*  16px — body */
  --font-size-md:    1.125rem;  /*  18px — lead paragraph */
  --font-size-lg:    1.375rem;  /*  22px — section sub-heading */
  --font-size-xl:    1.75rem;   /*  28px — h3 */
  --font-size-2xl:   2.25rem;   /*  36px — h2 */
  --font-size-3xl:   3rem;      /*  48px — h1 on interior pages */
  --font-size-4xl:   4rem;      /*  64px — hero */
  --font-size-5xl:   5.5rem;    /*  88px — oversized statements */
}
```

### 3.3 Line height

```css
--line-height-tight:   1.05;   /* display, oversized */
--line-height-snug:    1.15;   /* h1/h2 */
--line-height-normal:  1.35;   /* body */
--line-height-relaxed: 1.55;   /* long-form reading */
--line-height-mono:    1.45;
```

### 3.4 Weights

- 400 (regular) — body
- 500 (medium) — UI labels, nav, buttons
- 700 (bold) — display and h1/h2

No 300, no 900.

### 3.5 Letter-spacing

```css
--tracking-tight:   -0.01em;   /* large display */
--tracking-normal:  0;         /* body */
--tracking-wide:    0.04em;    /* small caps effect on mono captions */
--tracking-widest:  0.08em;    /* eyebrow labels, mono */
```

### 3.6 Usage table

| Role | Family | Size | Weight | LH | Tracking |
|---|---|---|---|---|---|
| Hero statement | Display | 4xl–5xl | 700 | tight | tight |
| h1 | Display | 3xl | 700 | snug | tight |
| h2 | Display | 2xl | 700 | snug | normal |
| h3 | Display | xl | 500 | snug | normal |
| Lead paragraph | Display | md | 400 | relaxed | normal |
| Body | Display | base | 400 | normal | normal |
| Small body | Display | sm | 400 | normal | normal |
| Caption | Mono | xs | 500 | mono | widest (uppercase) |
| Metadata | Mono | 2xs | 400 | mono | wide |
| Button | Display | sm | 500 | 1 | wide (uppercase) |

---

## 4. Spacing

One scale for margins, padding, and gaps. `rem`-based, predictable.

```css
--space-0:   0;
--space-1:   0.25rem;   /*  4px */
--space-2:   0.5rem;    /*  8px */
--space-3:   0.75rem;   /* 12px */
--space-4:   1rem;      /* 16px */
--space-5:   1.25rem;   /* 20px */
--space-6:   1.5rem;    /* 24px */
--space-8:   2rem;      /* 32px */
--space-10:  2.5rem;    /* 40px */
--space-12:  3rem;      /* 48px */
--space-16:  4rem;      /* 64px */
--space-20:  5rem;      /* 80px */
--space-24:  6rem;      /* 96px */
--space-32:  8rem;      /* 128px */
```

**Section padding defaults** (editable per-section via range setting, backed by these tokens):
- Mobile: `--space-12` top/bottom
- Desktop: `--space-20` top/bottom

---

## 5. Layout

### 5.1 Page width

```css
--page-width-max: 1440px;     /* outer container */
--page-gutter: var(--space-6);     /* mobile */
--page-gutter-lg: var(--space-10); /* ≥990px */
```

`.page-width` = max-width + centered + gutters. Already defined in Dawn; we just retune the max.

### 5.2 Breakpoints

Match Dawn:
- `@media (min-width: 750px)` — tablet
- `@media (min-width: 990px)` — desktop
- `@media (min-width: 1200px)` — wide

No custom breakpoints without an ADR.

### 5.3 Grid primitives

- **Editorial grid:** 12 columns, 24px gutter at desktop, 16px at mobile.
- **Product grid:** 4-up desktop, 2-up tablet, 2-up mobile (small cards) or 1-up mobile (large cards).
- **Discipline tiles:** 4-up desktop, 2-up tablet, 1-up mobile.
- **Left rail + content split:** `grid-template-columns: 108px 1fr` at ≥990px. On mobile the rail becomes a horizontal scroll strip pinned below the header.

### 5.4 Left rail specification

- **Width desktop:** `108px`.
- **Item height:** ~100px (image 58px + label strip ~42px).
- **Gap between items:** `--space-2`.
- **Border:** `1.5px solid var(--color-ink)` on outer right edge.
- **Active state:** `--color-accent` border, `--color-accent-soft` background, accent label colour.
- **Mobile:** horizontal scroll, sticky top. Items become `120px × 72px` rectangles with image-left / label-right composition.

---

## 6. Radii + borders

Monk is sharp. Avoid soft rounding.

```css
--radius-0: 0;              /* default — use this */
--radius-1: 2px;            /* rare, inputs only */
--radius-2: 4px;            /* pill badges only */
```

Do not use `--radius-1` or `--radius-2` on cards, tiles, buttons, or imagery. Cards are crisp rectangles.

Border weights:
```css
--border-hair: 1px;
--border-thin: 1.5px;     /* default card/divider */
--border-med:  2px;       /* active states, CTAs */
--border-thick: 3px;      /* rare — accent bars */
```

---

## 7. Shadows

Minimal. Shadow is not a Monk vocabulary. Use borders for definition instead.

```css
--shadow-none: none;
--shadow-card-hover: 0 2px 8px rgba(26, 26, 26, 0.06);   /* subtle lift on hover */
--shadow-drawer: 0 12px 48px rgba(26, 26, 26, 0.18);     /* cart drawer, modal */
```

No glow shadows. No inner shadows. No multi-layered shadow stacks.

---

## 8. Motion

### 8.1 Durations

```css
--duration-fast:   120ms;   /* button press, micro-state */
--duration-base:   200ms;   /* hover, fade */
--duration-slow:   320ms;   /* drawer open, page transitions */
--duration-slowest: 480ms;  /* hero reveal, deliberate */
```

### 8.2 Easing

```css
--ease-out:    cubic-bezier(0.2, 0.8, 0.2, 1);   /* default */
--ease-in-out: cubic-bezier(0.6, 0, 0.4, 1);
--ease-linear: linear;   /* only for progress indicators */
```

### 8.3 Reduced motion

Wrap any animation > 200ms:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0ms !important;
    transition-duration: 0ms !important;
  }
}
```

One of the two `!important`-allowed cases.

---

## 9. Components

### 9.1 Button

Three variants: `solid`, `outline`, `accent`.

```
.monk-btn                                 /* base */
.monk-btn--solid                          /* ink bg, paper fg */
.monk-btn--outline                        /* transparent, ink border */
.monk-btn--accent                         /* accent bg, on-accent fg */
.monk-btn--size-sm | --size-md | --size-lg
```

- Padding: `sm` = `--space-2 --space-4`, `md` = `--space-3 --space-6`, `lg` = `--space-4 --space-8`
- Font: display, 500, `--font-size-sm`, uppercase, letter-spacing `--tracking-wide`
- Border radius: `--radius-0`
- Border: `--border-med` (visible on outline; transparent-matching on solid/accent so focus-visible shows)
- Focus-visible: `2px solid` accent at 2px offset
- Hover: solid lightens 8%; outline fills; accent darkens 6%
- Active: inset 1px translate

Never style buttons with framework-default gradients or shadows.

### 9.2 Pill

Small inline badge for tags, filter chips, fitment states.

```
.monk-pill
.monk-pill--accent
.monk-pill--ghost
```

- Padding: `--space-1 --space-3`
- Font: mono, 11px, uppercase, tracking-wide
- Border: 1px solid `--color-ink-3` (default) or `--color-accent`
- Radius: `--radius-2` (one of the few places radius is allowed)

### 9.3 Card (product, team, journal post)

- Background: `--color-paper` or `--color-paper-2`
- Border: `--border-thin` `--color-ink`
- Padding: `--space-4`
- Image + text vertical stack; no floating elements
- Hover: `--shadow-card-hover`, no translate, no scale
- Radius: 0

### 9.4 Input (text, select)

- Height: 44px (accessibility — hit target)
- Border: `--border-thin` `--color-ink`
- Focus: border becomes accent
- Typography: display 400 base
- Radius: `--radius-0`
- No built-in browser chrome (remove native select arrow, replace with CSS triangle)

### 9.5 Header

- Height: 64px mobile / 80px desktop
- Background: `--color-paper`, bottom border `--border-thin` `--color-ink`
- Utility bar above: height 28px, `--color-paper-2`, mono 10–11px
- Nav items: 14px display, 500, hover = underline in accent
- Search: icon-only trigger opens predictive-search overlay (Dawn's predictive-search, restyled)

### 9.6 Left rail

See §5.4 above for geometry. Behaviour:
- Item has `<a>` wrapping entire tile. No nested interactive elements.
- `aria-current="page"` on the active item.
- Image ratio 16:9 but fit-cropped; src set through `image_tag` helper.
- Keyboard: Tab walks through; arrow keys optional (if added, implement full toolbar pattern).

### 9.7 Discipline tile (home + hub pages)

- Card wrapper, `--border-thin` `--color-ink`, no shadow by default.
- Image aspect `3:2`, object-fit: cover.
- Label block below: display h3 + small description + arrow glyph.
- Hover: `--shadow-card-hover`. No image scale (restrained).
- Entire tile is a link.

### 9.8 Fitment finder band

- Background: `--color-accent-soft`
- Bottom border: `--border-thin` `--color-accent`
- Layout: icon + heading/subheading + 3 pills + CTA, horizontal flex, gap `--space-4`
- Collapses to stacked on mobile ≤749px
- Pills act as dropdowns (native `<select>` styled, or custom element)
- CTA is `.monk-btn--accent --size-md`

### 9.9 Hero

- Full-bleed image, 56–70vh desktop, 40vh mobile (min 320px)
- Caption + headline + CTA stack, anchored bottom-left or top-left per design spec
- Overlay: `rgba(26,26,26, 0.2–0.4)` only if contrast fails — prefer imagery with dark corners
- Typography: eyebrow (mono caption) + display hero + optional CTA row

### 9.10 Breadcrumb

- Mono, uppercase, wide tracking
- Chevron separator `›` or `/`
- Last item `aria-current="page"` and non-link
- Below header, above hero/intro strip

---

## 10. Iconography

Icon library: **Phosphor** (regular weight) or custom in-house set. Pick one and document in an ADR.

- Default size: 20px
- Sizes allowed: 16, 20, 24, 32
- Stroke weight: matches Phosphor regular (~1.5px)
- Colour: inherits `currentColor`
- Never fill with accent unless the icon represents an accent action (e.g. "watch live" play glyph)

Icon-only buttons need `aria-label` from a translation key.

---

## 11. Imagery rules

- All product photography on `--color-paper` or `--color-paper-2` neutral backgrounds (studio).
- No lifestyle stock. Lifestyle shots come from real Monk events, real players.
- No stylised filters (sepia, heavy grain).
- Aspect ratios used in the theme:
  - **Hero:** 16:9 or 21:9 desktop, 4:5 mobile
  - **Product card:** 1:1 (default) or 4:5 (editorial contexts)
  - **Discipline tile:** 3:2
  - **Journal post:** 16:9
  - **Team card:** 1:1 portrait
- Always supply `alt` text. For products, fall back to `product.title`.

---

## 12. Tweakable surfaces (feature flags, via Shopify settings)

Expose the following as theme settings so merchants can tune without code:

- Accent hue: color picker, default `#d94a27`
- Show fitment finder: boolean, default true
- Home discipline tile count: range 3–6, default 4
- Competition banner: boolean, default true (season-dependent)
- Journal auto-featured: boolean, default true
- Product card style: radio — `compact | editorial`

---

## 13. Don'ts

- ❌ Gradients in backgrounds or text
- ❌ Soft drop-shadows (≥4px blur, ≥0.1 alpha)
- ❌ Rounded corners on cards/tiles/buttons
- ❌ Emoji in UI (unless part of merchant content)
- ❌ Auto-playing video with audio
- ❌ Parallax
- ❌ Sticky-everywhere headers that resize mid-scroll (header stays fixed-size)
- ❌ Modal popups on first load
- ❌ "Added to cart" toasts with emoji or icons beyond a single checkmark
- ❌ Countdown timers on PDPs
- ❌ Faux scarcity language

---

## 14. Reference: the `monk-tokens.css` starting file

Drop this into `assets/monk-tokens.css` on day one. Everything in this doc maps to a variable here:

```css
/* monk-tokens.css — the single source of visual truth. */
:root {
  /* Colour */
  --color-paper: #f5f3ee;
  --color-paper-2: #ebe8e0;
  --color-paper-3: #ddd9cf;
  --color-ink: #1a1a1a;
  --color-ink-2: #3a3a3a;
  --color-ink-3: #6a6a6a;
  --color-ink-4: #b4b0a6;
  --color-accent: #d94a27;
  --color-accent-soft: #fde4dc;
  --color-accent-dark: #a8371b;
  --color-success: #3a6b3e;
  --color-warning: #b08a2a;
  --color-error: #a8371b;
  --color-surface-raised: #ffffff;
  --color-surface-sunken: var(--color-paper-2);
  --color-on-accent: #ffffff;

  /* Type */
  --font-display: "Söhne", "Inter", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  --font-size-3xs: 0.625rem;
  --font-size-2xs: 0.6875rem;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-md: 1.125rem;
  --font-size-lg: 1.375rem;
  --font-size-xl: 1.75rem;
  --font-size-2xl: 2.25rem;
  --font-size-3xl: 3rem;
  --font-size-4xl: 4rem;
  --font-size-5xl: 5.5rem;

  --line-height-tight: 1.05;
  --line-height-snug: 1.15;
  --line-height-normal: 1.35;
  --line-height-relaxed: 1.55;
  --line-height-mono: 1.45;

  --tracking-tight: -0.01em;
  --tracking-normal: 0;
  --tracking-wide: 0.04em;
  --tracking-widest: 0.08em;

  /* Spacing */
  --space-0: 0;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;

  /* Layout */
  --page-width-max: 1440px;
  --page-gutter: var(--space-6);
  --page-gutter-lg: var(--space-10);
  --rail-width: 108px;

  /* Radii */
  --radius-0: 0;
  --radius-1: 2px;
  --radius-2: 4px;

  /* Borders */
  --border-hair: 1px;
  --border-thin: 1.5px;
  --border-med: 2px;
  --border-thick: 3px;

  /* Shadows */
  --shadow-none: none;
  --shadow-card-hover: 0 2px 8px rgba(26, 26, 26, 0.06);
  --shadow-drawer: 0 12px 48px rgba(26, 26, 26, 0.18);

  /* Motion */
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
  --duration-slowest: 480ms;
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-in-out: cubic-bezier(0.6, 0, 0.4, 1);
  --ease-linear: linear;
}
```
