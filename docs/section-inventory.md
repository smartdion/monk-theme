# Section Inventory

The backlog. Every row is a PR (or small cluster of PRs). Work top-to-bottom — later items often depend on earlier ones.

Status values: `todo` · `in-progress` · `in-review` · `done` · `blocked`
Priority: `P0` (must ship for redesign parity) · `P1` (round 1 nice-to-have) · `P2` (later)
Origin: `new` · `fork-dawn` (copy Dawn version, rename, modify) · `modify-dawn` (edit Dawn file in place — avoid when possible)

Cross-reference wireframe screens by label: `01 Home`, `02 Builds hub`, `03 Upgrades hub`, `04 Competition`.

---

## Phase 0 — Foundations (P0)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| F01 | `assets/monk-tokens.css` — design tokens | Asset | new | — | todo | Paste contents from `design-system.md` §14. Loaded in `theme.liquid` before any section CSS. |
| F02 | `assets/monk-base.css` — resets, typography, `.page-width`, focus-visible | Asset | new | F01 | todo | Element-level only; no component styles. |
| F03 | Color schemes in `settings_schema.json` — `paper`, `paper-2`, `ink`, `accent` | Config | modify-dawn | F01 | todo | Add 4 schemes under `color_schemes` block; remove default Dawn `background-1..5` or remap. ADR required. |
| F04 | Typography settings in `settings_schema.json` — display + mono | Config | modify-dawn | F01 | todo | Wire `--font-display` and `--font-mono` to Shopify font pickers. Fallback to Inter + JetBrains Mono. |
| F05 | `layout/theme.liquid` — include tokens, base, set `<html lang>`, load fonts | Layout | modify-dawn | F01, F02 | todo | Minimal diff; breadcrumb comment per `CLAUDE.md §4.2`. |
| F06 | `snippets/monk-icon.liquid` — icon renderer (Phosphor set, inline SVG) | Snippet | new | — | todo | Accepts `name`, `size`, `class`. See `design-system.md §10`. |
| F07 | `snippets/monk-button.liquid` — button renderer, 3 variants × 3 sizes | Snippet | new | F01 | todo | Accepts `label`, `url`, `variant`, `size`, `aria_label`, `icon`. |
| F08 | `snippets/monk-pill.liquid` — pill badge | Snippet | new | F01 | todo | Accepts `label`, `variant` (`default`/`accent`/`ghost`). |

---

## Phase 1 — Header + nav (P0)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| H01 | `sections/header.liquid` — flat nav, no dropdowns | Section | fork-dawn | F01–F07 | todo | Utility bar + main bar. 5 links + search + cart. No megamenu. `active-menu` class from route match. Wireframe: 01 Home top. |
| H02 | `snippets/monk-cart-count.liquid` | Snippet | new | — | todo | Live-updates via `cart:updated` event. |
| H03 | `sections/monk-utility-bar.liquid` — optional, extracted for reuse | Section | new | F01 | todo | Region selector, Dealer, Sponsorship, Help, Monastery, Account, Bag. Uses `link_list` setting. |
| H04 | Predictive search — keep Dawn's, restyle | Modify | modify-dawn | H01 | todo | Replace Dawn's styling with Monk tokens; keep JS behaviour intact. |
| H05 | Mobile nav drawer — flat list, no nested | fork-dawn | fork-dawn | H01 | todo | On mobile the 5 primary links become the drawer content; left rail appears as horizontal strip instead. |

---

## Phase 2 — Home page (P0, Wireframe 01)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| HM01 | `sections/monk-hero.liquid` — full-bleed hero with eyebrow + headline + CTAs | Section | new | F01–F07, H01 | todo | Background image OR video. CTA row supports 2 buttons. See 01 Home. |
| HM02 | `sections/monk-discipline-tiles.liquid` — 4 big visual tiles | Section | new | F01–F07 | todo | 4 blocks default, 3–6 range via `max_blocks`. Each tile: image, title, short description, target URL. Wireframe: 01 Home mid. |
| HM03 | `sections/monk-drop-strip.liquid` — horizontal product carousel, "New this week" | Section | new | F01, F07 | todo | Pulls from a collection; 5-up desktop, 2-up mobile. Link to "View all". |
| HM04 | `sections/monk-competition-callout.liquid` — event strip | Section | new | F01, F07 | todo | Next NSL event. Eyebrow, headline, meta row, CTA. Paper-2 background, ink top/bottom borders. |
| HM05 | `sections/monk-journal-grid.liquid` — "From the workshop" 3-up article grid | Section | new | F01 | todo | Pulls from a blog; 3 articles by default. Caption (category · read time) + title. |
| HM06 | `templates/index.json` — compose the home template | Template | modify-dawn | HM01–HM05 | todo | Replace Dawn's index preset with Monk's stack. Add presets for all new sections. |

---

## Phase 3 — Left rail + interior shell (P0)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| LR01 | `snippets/monk-left-rail.liquid` — the persistent rail | Snippet | new | F01, F06 | todo | Renders 5 items from a `link_list` setting. Active-state via `request.path` match. `<nav aria-label>` + `<ul>`. See `design-system.md §5.4`. |
| LR02 | `assets/section-monk-left-rail.css` | Asset | new | LR01 | todo | Desktop column @ 108px, mobile horizontal scroll. |
| LR03 | `snippets/monk-left-rail-mobile.liquid` — horizontal strip variant | Snippet | new | LR01 | todo | Sticky below header on mobile. Overflow-x scroll, snap points. |
| LR04 | `layout/theme.liquid` — wire rail into interior templates only | Modify | modify-dawn | LR01 | todo | Conditional: if `template.name != 'index'` AND `template.name != 'cart'` AND `template.name != 'search'`. ADR required. |
| LR05 | Dawn `section.main` wrappers — adjust for rail offset | Modify | modify-dawn | LR04 | todo | `.page-width` nests inside a grid that leaves `--rail-width` on the left at ≥990px. |

---

## Phase 4 — Hub pages: Builds + Upgrades (P0, Wireframes 02 + 03)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| HB01 | `templates/page.hub.json` — template suffix for hub pages | Template | new | LR01 | todo | Merchant creates a Page with `page.hub` suffix. Composes: intro + part-category tiles + platform tiles + featured. |
| HB02 | `sections/monk-hub-intro.liquid` — intro strip with caption + H1 + lead | Section | new | F01 | todo | Used across all hub pages. See 02, 03 top strips. |
| HB03 | `sections/monk-part-category-tiles.liquid` — 4 big visual tiles | Section | new | F01, F07 | todo | Variant of HM02 but tuned for interior. Shows count per category. Wireframe: 03 Upgrades mid. |
| HB04 | `sections/monk-build-grid.liquid` — 2-up big build cards | Section | new | F01 | todo | Used on `02 Builds hub`. 2 columns desktop, 1 mobile. Each card: hero image, title, tag, meta, CTA. |
| HB05 | `sections/monk-platform-tiles.liquid` — 4 secondary tiles (M4/AR, AEG, HPA, GBB) | Section | new | F01 | todo | Smaller than part-category tiles. Shows count. Used on 03 Upgrades. |
| HB06 | `sections/monk-pro-loadouts.liquid` — 3-up pro loadout teaser | Section | new | F01 | todo | Links to competition hub. See 03 Upgrades bottom. |
| HB07 | Pages: Builds, Upgrades, Apparel, Competition, Journal — created in admin with `page.hub` template | Content | new | HB01 | todo | Content seed only; no code. |

---

## Phase 5 — Fitment Finder (P1, Wireframe 03)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| FF01 | Metafield definitions: `platform`, `platform_generation`, `engine_compatibility`, `part_category` | Shopify admin | new | — | todo | Set up in `Settings → Custom data → Products`. Document in `docs/metafields.md`. |
| FF02 | `sections/monk-fitment-finder.liquid` — accent band with 3 selects + CTA | Section | new | F01, F07, FF01 | todo | Custom element `<monk-fitment-finder>`. Persists choice to localStorage. Emits `monk:fitment:changed` event. |
| FF03 | `assets/monk-fitment-finder.js` — custom element | Asset | new | FF02 | todo | Reads URL params or localStorage; writes URL params on apply; redirects to Upgrades collection with filter state. |
| FF04 | `sections/main-collection-product-grid.liquid` — respect fitment state | Modify | modify-dawn | FF01–FF03 | todo | On Upgrades collection, if fitment state present, apply as tag/metafield filter. Surface chips at top showing active fitment. ADR required. |
| FF05 | Fitment "remembered" badge in header | Snippet | new | FF02 | todo | Small mono chip showing "M4 · OMG · Polarstar" in utility bar when set. Click to clear. |

---

## Phase 6 — Collection + PDP (P0)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| CP01 | `sections/main-collection-banner.liquid` — restyle to Monk | Modify | modify-dawn | F01 | todo | Replace Dawn aesthetic with Monk hero. Keep schema surface intact. |
| CP02 | `sections/main-collection-product-grid.liquid` — restyle, keep filtering | Modify | modify-dawn | F01, LR01 | todo | Product card swap (CP03). Left rail remains. Filtering + sorting UI restyled. |
| CP03 | `snippets/monk-product-card.liquid` — replace Dawn card-product | Snippet | new | F01, F07 | todo | Variants: `compact` (default) vs `editorial`. Replaces Dawn's `card-product.liquid` via `{% render 'monk-product-card' %}` at every call site. |
| CP04 | `templates/collection.json` — use `monk-product-grid` and new banner | Template | modify-dawn | CP01–CP03 | todo | |
| CP05 | `sections/main-product.liquid` — restyle PDP | Modify | modify-dawn | F01, F07, LR01 | todo | Keep Dawn's variant picker logic; restyle gallery, info column, buy box. |
| CP06 | `sections/monk-pdp-specs.liquid` — technical specs table | Section | new | F01 | todo | Reads metafields; renders mono table. Slot below buy box. |
| CP07 | `sections/monk-pdp-fitment.liquid` — fitment on this product | Section | new | F01, FF01 | todo | Shows platform/gen/engine this product fits. |
| CP08 | `sections/monk-pdp-loadout-context.liquid` — "runs with" related parts | Section | new | F01 | todo | Pulls related by metafield + manual linking. |
| CP09 | `templates/product.json` — compose PDP | Template | modify-dawn | CP05–CP08 | todo | |

---

## Phase 7 — Competition hub (P1, Wireframe 04)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| CO01 | `sections/monk-event-hero.liquid` — event banner with date, meta, CTAs | Section | new | F01, F07 | todo | Next-event content; live stream CTA. See 04 top. |
| CO02 | `sections/monk-comp-tabs.liquid` — inline tab nav (Sponsored teams / Schedule / Pro loadouts / Past / Apply) | Section | new | F01 | todo | Tabs are anchor links in-page or separate page sections. Keep IA simple. |
| CO03 | `sections/monk-team-grid.liquid` — 3-up team card grid | Section | new | F01, F08 | todo | Team = metaobject (define in admin). Card: logo, name, region/players/rank, loadout CTA. |
| CO04 | Metaobject definition: `team` | Shopify admin | new | — | todo | Fields: name, region, logo, rank, players, loadout_products (list of products). |
| CO05 | `sections/monk-team-loadout.liquid` — shoppable loadout page | Section | new | F01, CP03 | todo | Product grid filtered to team's loadout list. |
| CO06 | `sections/monk-sponsorship-cta.liquid` — apply band | Section | new | F01, F07 | todo | See 04 bottom. Apply links to a page with a form. |
| CO07 | `templates/page.competition.json` — compose competition hub | Template | new | CO01–CO06, HB01 | todo | |

---

## Phase 8 — Journal + content (P1)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| JR01 | `sections/main-blog.liquid` — restyle | Modify | modify-dawn | F01 | todo | Blog index → editorial grid matching HM05 style. |
| JR02 | `sections/main-article.liquid` — restyle | Modify | modify-dawn | F01 | todo | Long-form reading; max-width content, generous line-height, captions. |
| JR03 | `sections/monk-article-meta.liquid` — category, read-time, author | Section | new | F01 | todo | Renders above H1. |
| JR04 | `sections/monk-related-journal.liquid` — 3-up related at article end | Section | new | F01, HM05 | todo | |

---

## Phase 9 — Utility + support (P1/P2)

| # | Item | Type | Origin | Depends on | Status | Notes |
|---|---|---|---|---|---|---|
| UT01 | `sections/monk-dealer-locator.liquid` — map + list | Section | new | F01 | todo | Uses metaobject `dealer` (to define). No runtime deps; use static geojson + a minimal map lib only if required. ADR. |
| UT02 | `sections/monk-monastery-hero.liquid` — loyalty page | Section | new | F01 | todo | Marketing shell; integration with a loyalty app out of scope. |
| UT03 | `sections/main-search.liquid` — restyle | Modify | modify-dawn | F01 | todo | Keep Dawn logic; restyle. |
| UT04 | `sections/main-404.liquid` — restyle | Modify | modify-dawn | F01 | todo | Minimalist; suggest the 5 hub pages. |
| UT05 | `sections/footer.liquid` — restyle | Modify | modify-dawn | F01 | todo | Column layout, Monk newsletter signup, link columns. |
| UT06 | `sections/monk-newsletter.liquid` — inline newsletter form | Section | new | F01 | todo | Uses Shopify's customer email capture. |

---

## Phase 10 — Content seeding (P0 before go-live)

| # | Item | Type | Origin | Status | Notes |
|---|---|---|---|---|---|
| CS01 | Seed metafield values across all active products | Content | — | todo | Use Matrixify or similar bulk tool. Validate via filter on admin. |
| CS02 | Create 5+ products per discipline with real imagery | Content | — | todo | For dev store AND production. |
| CS03 | Create "Builds", "Upgrades", "Apparel", "Competition", "Journal" pages (template `page.hub`) | Content | — | todo | |
| CS04 | Write eyebrow + hero copy for Home | Content | — | todo | Human-written. See `CLAUDE.md §15`. |
| CS05 | Write category descriptions for 4 part-categories | Content | — | todo | |
| CS06 | Populate 6+ teams as metaobjects | Content | — | todo | |
| CS07 | Write first 3 Journal articles | Content | — | todo | |

---

## Phase 11 — Cleanup (pre-launch, P0)

| # | Item | Type | Origin | Status | Notes |
|---|---|---|---|---|---|
| CL01 | Audit: every `monk-*` section has preset, schema `name` = translation key | QA | — | todo | |
| CL02 | Audit: no hardcoded English outside `locales/en.default.json` | QA | — | todo | Regex scan. |
| CL03 | Audit: no `!important` without comment | QA | — | todo | |
| CL04 | Audit: Lighthouse ≥90 performance on home + PDP (mobile) | QA | — | todo | |
| CL05 | Audit: axe-core zero violations on home + PDP + collection | QA | — | todo | |
| CL06 | Remove unused Dawn sections (ones we've replaced) | Cleanup | — | todo | Only after confirming no templates reference them. |
| CL07 | Tag `v1.0` release on merge to production theme | Release | — | todo | |

---

## Not doing (out of scope)

- **Oracle P\* builder** — dropped per stakeholder decision. Oracle products remain as standard PDPs under Builds.
- **Custom checkout** — Shopify Plus-only; uses default checkout styled via brand settings.
- **Subscription products** — no subscription model at launch.
- **User-generated build configurator** — requires custom app; re-evaluate post-launch.

---

## Dependencies summary (for scheduling)

```
F01–F08 (Phase 0)           Week 1
  └── H01–H05 (Phase 1)     Week 1–2
        └── HM01–HM06       Week 2–3     (Home ships)
        └── LR01–LR05       Week 2
              └── HB01–HB07 Week 3–4     (Hubs ship)
              └── CP01–CP09 Week 3–5     (Collection + PDP ship)
                    └── FF01–FF05 Week 5  (Fitment ships)
                          └── CO01–CO07 Week 5–6 (Competition ships)
                                └── JR01–JR04, UT01–UT06 Week 6–7
                                      └── CS01–CS07 (content seeding, parallel)
                                            └── CL01–CL07 Week 8 (launch prep)
```

Roughly 8 weeks of focused work to launch parity, assuming one dev + Claude pair.
