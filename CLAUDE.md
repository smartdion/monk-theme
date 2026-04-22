# CLAUDE.md — Monk Customs Shopify Theme

Welcome. You are working on the **Monk Customs** Shopify theme — a fork of Shopify's **Dawn** reference theme, being progressively redesigned toward a new information architecture and visual language.

Read this file **in full** before your first change in this repo. It is the single source of truth for how we build. If this file conflicts with something you recall from training or from Shopify's public docs, **this file wins** — raise the conflict in your PR description instead of silently deviating.

---

## 1. The project in one paragraph

Monk Customs sells high-end airsoft gear: complete builds, upgrade parts, apparel, and competition sponsorships. The current site is a lightly-customised Dawn theme. We are rebuilding the front-end around a new IA — **flat top navigation, no dropdowns, with a persistent visual left rail on every interior page**. The design language is editorial, restrained, precision-engineered: monastic + machined, not speedsoft-loud. Wireframes live in `docs/wireframes/`. Tokens live in `assets/monk-tokens.css`. The section backlog lives in `docs/section-inventory.md` — work down that list.

---

## 2. Ground rules

1. **Never edit checkout, payment, shipping, tax, or customer-account logic.** A human does those.
2. **Never install a Shopify app, add an app-proxy route, or add a runtime dependency** without an explicit approval in the issue.
3. **Never push to `main` directly.** Every change is a feature branch → PR → review → merge.
4. **Never commit secrets** (API keys, store access tokens, private app credentials). If you see one, stop and flag it.
5. **Never modify `.shopify/` generated files or `config/settings_data.json` by hand** — the latter is merchant-owned content and will be overwritten by the theme editor. Schema changes go in the section's `{% schema %}` block, not in `settings_data.json`.
6. **Never add a build step (webpack, Vite, Tailwind JIT, esbuild, etc.)** without an RFC. Dawn is build-less by design; we want to stay that way until there is a concrete reason not to.
7. **Never add jQuery, Bootstrap, or any CSS framework.** Dawn uses modern vanilla JS and custom CSS. Match that.
8. **Never add emoji to user-facing copy** unless explicitly part of a design spec.
9. **Never use `!important`** unless you leave a comment explaining why the cascade can't solve it. Three `!important`s in one PR is a review-blocker.
10. **Always run `shopify theme check`** before opening a PR. Zero errors. Warnings reviewed case-by-case.

---

## 3. Repo layout

```
monk-theme/
├── .github/workflows/        CI: theme-check, lighthouse-ci, deploy-preview
├── .theme-check.yml          Theme-check config (stricter than Dawn default)
├── assets/                   CSS, JS, static images, fonts
│   ├── monk-tokens.css       Design tokens — the source of truth for color/type/spacing
│   ├── monk-base.css         Global resets + typography (loaded on every page)
│   ├── section-*.css         Per-section styles; loaded only on pages that include the section
│   ├── monk-*.js             Behaviours, one file per feature
│   └── dawn-*.css / *.js     Unmodified Dawn assets — do not touch without a MONK comment
├── config/
│   ├── settings_schema.json  Theme-level settings (colors, fonts, social, etc.)
│   └── settings_data.json    MERCHANT-OWNED. Do not edit by hand.
├── layout/
│   └── theme.liquid          The root shell. Touch rarely and carefully.
├── locales/
│   ├── en.default.json       Source of truth for all user-facing strings
│   └── *.json                Translations (do not author; they come from the merchant)
├── sections/
│   ├── header.liquid                    Forked from Dawn — flat nav
│   ├── footer.liquid                    Forked from Dawn
│   ├── monk-*.liquid                    New sections, always monk-prefixed
│   └── dawn-*.liquid (unprefixed)       Original Dawn sections; replace one at a time
├── snippets/
│   ├── monk-left-rail.liquid            The persistent left rail
│   ├── monk-product-card.liquid         Our product card
│   └── (Dawn snippets unprefixed)       Do not touch unless necessary
├── templates/
│   ├── index.json            Home
│   ├── collection.json       Category pages
│   ├── product.json          PDP
│   ├── page.hub.json         Hub pages (Builds, Upgrades, Competition) — custom template suffix
│   └── ...
├── docs/
│   ├── design-system.md      Tokens, type scale, spacing, components
│   ├── section-inventory.md  The backlog. Work down this list.
│   ├── ia-map.md             Information architecture + URL map
│   ├── wireframes/           PNG exports from the design file
│   └── adr/                  Architecture Decision Records (one per meaningful choice)
├── CLAUDE.md                 This file.
└── README.md                 Human onboarding.
```

---

## 4. Dawn-fork discipline

We are forked from `Shopify/dawn` at tag `v15.x.x` (see `README.md` for exact version). The rules:

### 4.1 Prefer NEW over MODIFIED

When you need functionality that doesn't exist, **create a new file** (`monk-*.liquid`, `section-monk-*.css`) rather than editing a Dawn file. New files are risk-free; modified Dawn files need a merge strategy forever.

### 4.2 When modifying a Dawn file is unavoidable

- Leave a breadcrumb. At the top of the modified block:
  ```liquid
  {%- comment -%}
    MONK: <short reason>. See <issue number or ADR path>.
    Original Dawn behaviour: <one line>.
  {%- endcomment -%}
  ```
- Keep the diff minimal. Don't reformat the file, don't reorder imports, don't "clean up" adjacent code. Reviewers should be able to see *exactly* what you changed.
- If the modification is substantial (>~30 lines, or changes semantics), fork the file instead: copy to `sections/monk-<name>.liquid`, modify there, switch the template to use the new section. Leaves Dawn's version untouched for reference.

### 4.3 Never rename Dawn files

Dawn's filenames are referenced by Shopify internals and update tooling. If you want a different name, create a new file with the new name and leave the old one in place.

### 4.4 Upstream merges

We pull Dawn upstream on a schedule (quarterly or on security releases). The merge is done by a human. Your job: **make your diffs as small and as localised as possible** so the merge is cheap.

---

## 5. Section architecture

A "section" is the unit of design and content on a Shopify page. Merchants compose pages from sections in the theme editor.

### 5.1 Every section must have

1. **A liquid file** in `sections/` — markup, using `section.settings` for content.
2. **A `{% schema %}` block** defining `settings`, `blocks`, `presets`, and `name`.
3. **A `name` from a translation key** — `"t:sections.monk_discipline_tiles.name"`, never a hardcoded string.
4. **A preset** so merchants can add it from the theme editor.
5. **A scoped stylesheet** in `assets/section-monk-<name>.css`, loaded by the section with `{{ 'section-monk-<name>.css' | asset_url | stylesheet_tag }}`.
6. **All user-facing strings** declared in `locales/en.default.json` and referenced via `{{ 'key' | t }}`.

### 5.2 Schema type allowlist

Only use these setting types. Shopify accepts more, but we've scoped down for consistency:

`text`, `textarea`, `richtext`, `number`, `range`, `checkbox`, `radio`, `select`, `color`, `color_background`, `color_scheme`, `image_picker`, `video`, `video_url`, `url`, `link_list`, `collection`, `collection_list`, `product`, `product_list`, `page`, `blog`, `article`, `html`, `header`, `paragraph`.

Anything else — ask first.

### 5.3 Settings naming convention

- snake_case
- Descriptive, not abbreviated: `heading_font_size`, not `h_fs`
- Prefix boolean toggles with `show_` or `enable_`: `show_accent_bar`, `enable_fitment_filter`
- Group related settings with a `header` pseudo-setting above them

### 5.4 Blocks

Prefer blocks for anything the merchant might want 3+ of (e.g. discipline tiles, team cards). Use `max_blocks` only when the design actually breaks beyond a limit — document *why* the limit exists in a `paragraph` setting above the blocks list.

### 5.5 Presets

Every section has at least one preset. If the section has blocks, the preset should include 2–4 example blocks so the editor UI isn't empty on first add.

### 5.6 Example skeleton (copy this)

```liquid
{{ 'section-monk-example.css' | asset_url | stylesheet_tag }}

<section
  class="monk-example color-{{ section.settings.color_scheme }}"
  style="--section-padding-top: {{ section.settings.padding_top }}px;
         --section-padding-bottom: {{ section.settings.padding_bottom }}px;"
  aria-label="{{ section.settings.heading | escape }}"
>
  <div class="monk-example__inner page-width">
    {%- if section.settings.heading != blank -%}
      <h2 class="monk-example__heading">{{ section.settings.heading }}</h2>
    {%- endif -%}

    <div class="monk-example__grid">
      {%- for block in section.blocks -%}
        <article class="monk-example__tile" {{ block.shopify_attributes }}>
          {%- if block.settings.image -%}
            {{ block.settings.image | image_url: width: 800 | image_tag:
              loading: 'lazy',
              widths: '300, 600, 900, 1200',
              sizes: '(min-width: 1200px) 25vw, (min-width: 750px) 50vw, 100vw',
              alt: block.settings.image.alt | default: block.settings.title
            }}
          {%- endif -%}
          <h3 class="monk-example__tile-title">{{ block.settings.title }}</h3>
        </article>
      {%- endfor -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "t:sections.monk_example.name",
  "tag": "section",
  "class": "section",
  "settings": [
    { "type": "text", "id": "heading", "label": "t:sections.monk_example.settings.heading.label", "default": "Section heading" },
    { "type": "color_scheme", "id": "color_scheme", "label": "t:general.color_scheme.label", "default": "background-1" },
    { "type": "header", "content": "t:general.padding.header" },
    { "type": "range", "id": "padding_top", "min": 0, "max": 100, "step": 4, "unit": "px", "label": "t:general.padding.top", "default": 40 },
    { "type": "range", "id": "padding_bottom", "min": 0, "max": 100, "step": 4, "unit": "px", "label": "t:general.padding.bottom", "default": 40 }
  ],
  "blocks": [
    {
      "type": "tile",
      "name": "t:sections.monk_example.blocks.tile.name",
      "settings": [
        { "type": "image_picker", "id": "image", "label": "t:general.image.label" },
        { "type": "text", "id": "title", "label": "t:general.title.label" }
      ]
    }
  ],
  "presets": [
    {
      "name": "t:sections.monk_example.presets.default.name",
      "blocks": [{ "type": "tile" }, { "type": "tile" }, { "type": "tile" }, { "type": "tile" }]
    }
  ]
}
{% endschema %}
```

---

## 6. CSS architecture

### 6.1 Tokens first

All visual values come from `assets/monk-tokens.css`. See `docs/design-system.md` for the full list. If you need a value that isn't tokenised, **add it to tokens first**, then use it. Don't hardcode hex or px.

### 6.2 File organisation

- `monk-tokens.css` — CSS variables only. No selectors.
- `monk-base.css` — element-level resets, typography, `.page-width`, `.visually-hidden`, focus-visible styles. Loaded globally via `theme.liquid`.
- `section-monk-<name>.css` — one file per section. Loaded by that section. Only contains selectors scoped to that section's root class (`.monk-<name>`).

### 6.3 Class naming

BEM-ish:
```
.monk-left-rail              /* block */
.monk-left-rail__tile        /* element */
.monk-left-rail__tile--active  /* modifier */
```

Global utility classes live in `monk-base.css` and are prefixed `u-`: `.u-visually-hidden`, `.u-no-scroll`. Rare — prefer semantic classes.

### 6.4 Selectors

- Never style bare elements globally in a section stylesheet. `h2 { ... }` in `section-monk-hero.css` is a bug.
- Max specificity in section stylesheets: one class + one element, or two classes. If you need more, the markup is probably wrong.
- No IDs as selectors.

### 6.5 Responsive

Mobile-first. Dawn's breakpoints are the source of truth:
- `750px` — tablet / small desktop
- `990px` — desktop
- `1200px` — wide desktop

Use `@media (min-width: 750px)`, not max-width, not custom values.

### 6.6 `!important`

Forbidden unless:
- You are overriding a third-party embed you can't modify.
- You are in a `@media print` block.
Leave a comment explaining, every time.

---

## 7. JavaScript

### 7.1 Vanilla, modern, no framework

Dawn uses custom elements and vanilla JS. Match it. No React, Vue, Svelte, Alpine, Stimulus — not even for a single component.

### 7.2 Custom elements

Encapsulate behaviour as a custom element:

```js
class MonkFitmentFinder extends HTMLElement {
  connectedCallback() {
    this.addEventListener('change', this.onChange);
  }
  onChange = (e) => { /* ... */ };
  disconnectedCallback() { /* cleanup */ }
}
customElements.define('monk-fitment-finder', MonkFitmentFinder);
```

Use in markup: `<monk-fitment-finder> ... </monk-fitment-finder>`.

### 7.3 Loading

- Defer by default. Add `defer` to every `<script>` tag that isn't inline-critical.
- Don't block rendering.
- No synchronous third-party JS, ever.
- Prefer dynamic `import()` for JS that isn't needed above the fold.

### 7.4 No globals

Don't attach things to `window`. Custom elements give you all the scope you need.

### 7.5 Events

Use standard DOM events. For cross-component messages, use `document.dispatchEvent(new CustomEvent('monk:cart:updated', { detail: {...} }))` with the `monk:` namespace.

---

## 8. Liquid style

- 2-space indent.
- Whitespace-trim tags (`{%- -%}`, `{{- -}}`) on block-level logic to keep HTML clean; skip trimming inside inline content where a space matters.
- snake_case for variables.
- `{% liquid %}` for multi-line logic blocks instead of stacked `{% %}` tags.
- Prefer filter chains over intermediate variables, but stop when the chain exceeds ~4 filters.
- Always `| escape` user-supplied text when rendering in an HTML attribute.
- Always `| image_url: width: N | image_tag: ...` for product/merchant images — never bare `src`.
- Never `{% include %}` — use `{% render %}`. (Dawn is already clean on this; don't regress.)

---

## 9. Internationalisation

Every user-facing string lives in `locales/en.default.json`. Reference via `{{ 'key' | t }}`.

Key structure mirrors file structure:
```
sections.monk_discipline_tiles.name
sections.monk_discipline_tiles.settings.heading.label
sections.monk_discipline_tiles.presets.default.name
sections.monk_discipline_tiles.blocks.tile.settings.title.label
general.padding.top
general.image.label
accessibility.skip_to_content
```

Never hardcode English in Liquid. Never hardcode English in schema strings.

For dynamic content with variables: `{{ 'products.product.add_to_cart_with_name' | t: name: product.title }}`.

---

## 10. Accessibility (non-negotiable)

- **Every interactive element is keyboard-reachable** and has a visible `:focus-visible` state.
- **Every image has an `alt`** — from product data, block setting, or blank string for decorative. Never skip the attribute.
- **Every icon-only button has `aria-label`** (from a translation key).
- **Heading order is linear** — no h2 → h4 skips. Use `u-visually-hidden` headings if you need a landmark without visual weight.
- **Colour contrast ≥ 4.5:1** for body text, ≥ 3:1 for large text and UI.
- **The left rail is a `<nav aria-label="...">`** with `<ul>` + `<li>` inside. Active item: `aria-current="page"`.
- **Modals and drawers** trap focus, close on Esc, return focus to the trigger.
- **Reduced motion** — respect `prefers-reduced-motion: reduce`. Any animation longer than ~200ms gets wrapped.

---

## 11. Performance budgets

Per page:
- **LCP < 2.5s** on 4G simulated, cold cache.
- **CLS < 0.1**.
- **Total transferred CSS** ≤ 60 KB gzipped for the home page, ≤ 80 KB for PDP.
- **Total transferred JS** ≤ 90 KB gzipped for the home page. Defer anything non-critical.
- **No layout shift from web fonts** — use `font-display: swap` + matching fallback metrics.
- **Images** always sized via `image_tag` with widths + sizes. Lazy-load everything below the fold.

Lighthouse CI runs on every PR preview and will flag regressions.

---

## 12. Metafields + product data

Monk's products carry metafields that drive filtering and fitment. Known metafield definitions (set in Shopify admin; documented here so you can reason about them):

- `product.monk.platform` — `single_line_text`, one of: `m4_ar`, `aeg`, `hpa`, `gbb`, `other`
- `product.monk.platform_generation` — `single_line_text_list`, e.g. `["omg", "g1", "g2"]`
- `product.monk.engine_compatibility` — `single_line_text_list`, e.g. `["polarstar", "wolverine", "not_applicable"]`
- `product.monk.part_category` — `single_line_text`, one of: `trigger_control`, `air_flow`, `frame`, `small_parts`
- `product.monk.discipline` — `single_line_text`, one of: `build`, `upgrade`, `apparel`, `competition`
- `product.monk.drop_id` — `single_line_text`, e.g. `autumn_26`
- `collection.monk.hero_image` — `file_reference`, category hero
- `collection.monk.tagline` — `single_line_text`

When building, **read metafields, don't duplicate**. If a value isn't in metafields yet, add a `TODO(metafield):` comment and open an issue rather than hardcoding.

---

## 13. Branching + PR conventions

### 13.1 Branch names

```
feat/<issue-id>-<short-slug>         e.g. feat/123-discipline-tiles
fix/<issue-id>-<short-slug>          e.g. fix/145-header-overlap
refactor/<issue-id>-<short-slug>
chore/<issue-id>-<short-slug>
docs/<issue-id>-<short-slug>
```

### 13.2 Commit messages

Conventional Commits:
```
feat(header): flat nav, no dropdowns
fix(left-rail): active state on nested routes
refactor(tokens): move spacing scale to rem
docs(claude): clarify section preset rule
```

### 13.3 PR description template

Every PR uses this structure (paste into the description box):

```markdown
## What
One-line description.

## Why
Link to the issue / section-inventory row / ADR.

## Visual (for design-touching PRs)
- Preview URL: <shopify-preview-link>
- Before/after screenshots (mobile + desktop)

## Risk
- Modifies Dawn file? (yes/no — if yes, list which, and explain)
- Touches checkout / cart / customer flow? (yes/no)
- Adds runtime dependency? (yes/no)

## Checklist
- [ ] `shopify theme check` passes
- [ ] Lighthouse CI within budget
- [ ] All strings in locales/en.default.json
- [ ] Keyboard-accessible and screen-reader sane
- [ ] Respects prefers-reduced-motion
- [ ] Section has preset and schema `name` is a translation key
- [ ] CSS scoped to section's root class
```

### 13.4 PR size

Aim for PRs under ~400 lines of diff. If it grows larger, split.

One section per PR is the default. A whole template (e.g. new collection template that ties 4 sections together) can be one PR if the sections landed previously.

---

## 14. Testing

### 14.1 Must pass before opening PR

1. `shopify theme check --fail-level error` — zero errors.
2. `shopify theme dev` — page loads, no console errors.
3. Manually tab through the page with keyboard. Every interactive element reachable, visible focus.
4. Resize from 320 → 1440px. No horizontal scroll, no broken layouts.

### 14.2 CI will run

- `shopify theme check` (error-level)
- Lighthouse CI against preview URL — performance, accessibility, best-practices
- Link-check on `docs/`

### 14.3 Manual QA (for design-touching PRs)

Include these in the PR description:
- [ ] Chrome desktop
- [ ] Safari desktop
- [ ] Chrome Android (or emulation)
- [ ] Safari iOS (or emulation)

---

## 15. Content + copywriting

- **Tone:** precise, understated, workshop-voiced. Think `field notes`, not `marketing`. Short sentences. Materials and processes mentioned by name.
- **Avoid:** superlatives ("the best"), generic lifestyle language, speedsoft tropes, exclamation marks.
- **Prefer:** specifics (alloy, tolerance, where it was milled), verbs over adjectives, small moments of dry humour.
- **Headlines:** sentence case, not Title Case. No trailing periods.
- **Product titles:** `<Line> <Name> — <material/variant>`, e.g. `ESG Grip — Rust`.

Ask a human to write marketing copy. You can scaffold placeholders — make them obviously placeholders (`LOREM`, `REPLACE_ME`), not plausible-but-fake copy.

---

## 16. How to use the wireframes

`docs/wireframes/` contains PNG exports and the source HTML of the approved design. Each wireframe is labelled `NN-<screen>.png`. Match layouts closely — spacing, hierarchy, block order. Don't freelance compositionally. If a wireframe doesn't cover your case (e.g. mobile breakpoint, error state, empty state), apply the design system consistently and flag it in the PR.

The master wireframe file is `docs/wireframes/Monk IA Wireframes.html` — open it locally to see the full set, including the intro brief and nav-pattern reference.

---

## 17. When you are stuck

In order of preference:

1. **Re-read this file** and `docs/design-system.md`. The answer is usually there.
2. **Check existing code** for precedent. Dawn has implementations of almost everything; copy the pattern before inventing.
3. **Open a draft PR early** with your approach + questions in the description. Cheaper than debating in chat.
4. **Write an ADR** (`docs/adr/NNNN-decision.md`) for anything non-obvious. It keeps the reasoning permanent.
5. **Ask in the issue comments.** Don't silently guess on architecture.

---

## 18. Known pitfalls (learned the hard way)

- **`section.id` changes between renders in the theme editor.** Don't use it as a CSS anchor. Use stable class names.
- **`settings_data.json` is rewritten by the theme editor.** Never commit manual edits; they'll be clobbered.
- **`paginate` has a max of 50 per page** and doesn't work inside blocks. Plan collection templates accordingly.
- **`{% section %}` tags can only be used in `theme.liquid` and JSON templates.** Sections can't include sections directly; use snippets.
- **Metafield filters on collection pages** require Shopify's Storefront Filtering setup — turned on per collection via admin. Document which collections have which filters enabled.
- **`product.media` vs `product.images`** — use `media` for everything; Dawn already does.
- **`image_url`** requires a `width` parameter. `product.featured_image | image_url` alone returns `nil` — easy to miss until production.
- **Translation keys must exist in `en.default.json`** or theme-check errors. Add the key first, then use it.

---

## 19. What "done" looks like for a section PR

- Liquid file is idiomatic, scoped, schema-complete.
- CSS is in `assets/section-monk-<name>.css`, scoped to `.monk-<name>`.
- All strings in `locales/en.default.json`.
- Section has a preset with realistic default content.
- Tested in theme editor: add section, duplicate block, remove block, reorder — all work.
- Mobile ≤ 375px and desktop ≥ 1440px both look right.
- Keyboard-navigates, announces sensibly to a screen reader, passes axe.
- Lighthouse CI green.
- `shopify theme check` zero errors.
- PR description filled out, preview URL attached.
- `docs/section-inventory.md` row checked off.

---

## 20. Glossary

- **Dawn** — Shopify's open-source reference theme. Our starting point.
- **Section** — a composable block of design + content, selectable in the theme editor.
- **Block** — a repeatable sub-unit inside a section (e.g. one tile within a tile grid).
- **Snippet** — a reusable Liquid partial, rendered via `{% render %}`.
- **Template** — a JSON file that composes a page from sections (`index.json`, `product.json`, etc.).
- **Metafield** — custom structured data attached to a Shopify resource (product, collection, customer, etc.).
- **Theme editor** — Shopify Admin's visual editor. What merchants use to compose pages.
- **Dev store / preview theme** — unpublished theme, accessible via preview URL, used for review.
- **Hub page** — Monk-specific: a custom template-suffixed page like `page.hub.json` used for Builds / Upgrades / Competition landing pages.
- **Left rail** — the persistent visual navigation column on interior pages. See `snippets/monk-left-rail.liquid`.
- **Fitment Finder** — the platform/gen/engine filter band on Upgrades. See `sections/monk-fitment-finder.liquid`.

---

_Last updated: keep this line; update the date when you materially change this file._
_Updated: initial version._
