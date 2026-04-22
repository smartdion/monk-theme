# Information Architecture + URL map

The canonical IA for the redesigned Monk Customs site. Use this as the source of truth when naming collections, pages, navigation, and metafield values. Wireframe references use screen labels from `docs/wireframes/`.

---

## 1. Top-level nav (flat, 5 items)

| Label | URL | Template | Purpose |
|---|---|---|---|
| Builds | `/pages/builds` | `page.hub` | Complete replicas — DIO, Oracle, M-Adapter, limited colorways |
| Upgrades | `/pages/upgrades` | `page.hub` | Parts — trigger/control, air/flow, frame, small parts |
| Apparel | `/pages/apparel` | `page.hub` | Jerseys, tees, headwear, patches |
| Competition | `/pages/competition` | `page.competition` | NSL events, sponsored teams, loadouts, sponsorship apply |
| Journal | `/blogs/journal` | (Dawn blog) | Build logs, event reports, workshop stories |

**Utility bar (above main nav):** Dealer · Sponsorship · Help · Monastery · Account · Region · Bag

---

## 2. Hub page structure (Builds / Upgrades / Apparel)

Each hub page is a composition of sections, not a collection listing. Order:

1. `monk-hub-intro` — caption + H1 + lead paragraph
2. (Upgrades only) `monk-fitment-finder` — accent band
3. `monk-part-category-tiles` — 4 big visual tiles (part-cats or sub-lines)
4. `monk-platform-tiles` — 4 secondary tiles (platforms, or colorways, etc.)
5. `monk-pro-loadouts` or `monk-build-grid` depending on hub
6. (optional) editorial callouts, cross-sells

Each tile links to a **collection page**, not another hub.

---

## 3. Collection taxonomy

Collections are the leaf-level browse surfaces. URL pattern: `/collections/<handle>`.

### Builds collections
- `/collections/builds-all`
- `/collections/builds-dio`
- `/collections/builds-oracle`
- `/collections/builds-m-adapter`
- `/collections/builds-limited`

### Upgrades collections (by part category)
- `/collections/upgrades-all`
- `/collections/upgrades-trigger-control`
- `/collections/upgrades-air-flow`
- `/collections/upgrades-frame`
- `/collections/upgrades-small-parts`

### Upgrades collections (by platform — secondary)
- `/collections/upgrades-m4-ar`
- `/collections/upgrades-aeg`
- `/collections/upgrades-hpa`
- `/collections/upgrades-gbb`

_Note: platform collections and part-category collections overlap. A single product can appear in both. Dawn handles this natively via smart collections + tags/metafields._

### Apparel collections
- `/collections/apparel-all`
- `/collections/apparel-jerseys`
- `/collections/apparel-tees`
- `/collections/apparel-headwear`
- `/collections/apparel-patches`

### Competition (collections used for loadouts)
- `/collections/team-<handle>-loadout` per sponsored team

---

## 4. Product URL pattern

`/products/<handle>` — default Shopify. No custom product URLs.

---

## 5. Metafield-driven taxonomy

| Metafield | Values | Used for |
|---|---|---|
| `product.monk.discipline` | `build`, `upgrade`, `apparel`, `competition` | Left-rail active state, smart collections |
| `product.monk.part_category` | `trigger_control`, `air_flow`, `frame`, `small_parts` | Upgrades part-cat tiles, filters |
| `product.monk.platform` | `m4_ar`, `aeg`, `hpa`, `gbb`, `other` | Platform tiles, fitment finder |
| `product.monk.platform_generation` | list: `omg`, `g1`, `g2`, … | Fitment finder |
| `product.monk.engine_compatibility` | list: `polarstar`, `wolverine`, `not_applicable` | Fitment finder |
| `product.monk.drop_id` | e.g. `autumn_26` | Drop strip on home |
| `collection.monk.hero_image` | file | Collection banner |
| `collection.monk.tagline` | text | Under H1 on collection |
| `team.metaobject` | — | Competition team cards |
| `dealer.metaobject` | — | Dealer locator |

---

## 6. Left-rail items (always)

```
BROWSE
  Builds       complete   → /pages/builds
  Upgrades     parts      → /pages/upgrades
  Apparel      worn       → /pages/apparel
  Competition  NSL        → /pages/competition
  Journal      read       → /blogs/journal
```

Active state resolves by matching `request.path` against the rail items, with a prefix match so `/collections/upgrades-*` and `/products/*` (when their discipline metafield is `upgrade`) both highlight the Upgrades rail item.

---

## 7. Footer link groups

Keep it to 4 columns. No more.

1. **Shop** — Builds · Upgrades · Apparel · Gift cards · Sale
2. **Competition** — NSL · Sponsored teams · Apply · Past events · Watch
3. **Support** — Help · Fitment · Shipping · Returns · Dealer · Contact
4. **Company** — About · Journal · Monastery · Press · Careers

Newsletter signup sits above the columns or inline in column 4.

---

## 8. Redirects (from legacy Monk IA)

Audit existing URLs and create 301 redirects via Shopify admin → Online Store → Navigation → URL Redirects. Common cases:

| Old | New |
|---|---|
| `/collections/all` | `/collections/builds-all` (if general "shop" is builds-led) |
| `/collections/replicas` | `/collections/builds-all` |
| `/collections/parts` | `/collections/upgrades-all` |
| `/pages/build-your-own` | `/pages/builds` (Oracle builder EOL) |
| `/collections/<brand-tags>` | map to part category or platform |

Document in `docs/redirects.md` as the audit progresses.
