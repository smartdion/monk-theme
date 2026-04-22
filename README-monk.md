# Monk Customs Theme

A Shopify theme, forked from [Dawn](https://github.com/Shopify/dawn), being progressively redesigned toward Monk Customs' new information architecture. Built with Claude pair-programming alongside the dev team.

> **New here?** Read [`CLAUDE.md`](./CLAUDE.md) first. It's written for Claude but it's also the clearest summary of how we build.

---

## Quickstart

```bash
# Prerequisites: Node 18+, Ruby, Shopify CLI 3.x
npm install -g @shopify/cli @shopify/theme

# Clone + enter
git clone <repo-url> monk-theme
cd monk-theme

# Connect to your dev store (one-time)
shopify login --store your-dev-store.myshopify.com

# Serve locally against the dev store
shopify theme dev
# Opens http://127.0.0.1:9292 with live reload
```

---

## Dawn baseline

This theme is forked from Shopify/dawn at tag **`v15.x.x`** (update once confirmed). Commits on or before the `dawn-baseline` git tag are unmodified Dawn. Everything after is Monk.

To see the diff from stock Dawn:
```bash
git diff dawn-baseline..HEAD
```

---

## Working loop

1. Pick a row from [`docs/section-inventory.md`](./docs/section-inventory.md).
2. Create a branch: `feat/<issue>-<slug>`.
3. Build the section. Follow [`CLAUDE.md`](./CLAUDE.md) §5 (section architecture) and [`docs/design-system.md`](./docs/design-system.md) (tokens).
4. `shopify theme check --fail-level error` — must pass.
5. Open a PR against `main`. GitHub integration deploys a preview theme automatically.
6. Paste the preview URL into the PR description.
7. Review → merge → updates staging. Production deploys are manual.

---

## Repo layout

See [`CLAUDE.md §3`](./CLAUDE.md) for the full tree. Top-level:

```
assets/      CSS, JS, static images. monk-*.css + monk-*.js are ours; dawn-* untouched.
config/      Theme-level settings. Schema in settings_schema.json; merchant content in settings_data.json (do not hand-edit).
layout/      theme.liquid — the root shell.
locales/     en.default.json — source of truth for all strings. Other locales come from merchants.
sections/    Composable page blocks. monk-*.liquid are new; unprefixed are forked Dawn.
snippets/    Reusable Liquid partials (monk-left-rail, monk-product-card, monk-button, etc.).
templates/   JSON templates composing pages from sections.
docs/        Human docs: design-system, section-inventory, IA map, ADRs, wireframes.
```

---

## Key docs

| File | Purpose |
|---|---|
| [`CLAUDE.md`](./CLAUDE.md) | Process + conventions. Read once, reference often. |
| [`docs/design-system.md`](./docs/design-system.md) | Tokens, type, spacing, components. Single source of visual truth. |
| [`docs/section-inventory.md`](./docs/section-inventory.md) | The backlog. 11 phases, every row is a PR. |
| [`docs/ia-map.md`](./docs/ia-map.md) | Flat nav, URL map, metafield taxonomy. |
| [`docs/wireframes/`](./docs/wireframes/) | Approved design exports. Match these closely. |
| [`docs/adr/`](./docs/adr/) | Architecture Decision Records — one per meaningful choice. |

---

## Stores

| Store | Purpose | Who deploys |
|---|---|---|
| `monk-customs-dev.myshopify.com` | Dev store with seeded content | Anyone, via `shopify theme dev` or preview branches |
| `monk-customs-staging.myshopify.com` | Pre-production, real content | `main` branch auto-deploy |
| `monkcustoms.com` (production) | Live | Manual theme publish, humans only |

Claude has access to: dev store via CLI, GitHub repo, preview branches.
Claude does **not** have access to: staging publish, production publish, merchant admin, customer data.

---

## Design review

Every design-touching PR must include:
- Screenshots (mobile + desktop) in the PR description.
- Preview URL from the Shopify GitHub integration.
- Confirmation that the change matches [`docs/wireframes/`](./docs/wireframes/) (or a justification + linked design update if not).

Design reviewers: check against the wireframes, not your head. Match the tokens. Flag any hardcoded values in CSS.

---

## Performance budgets

Enforced via Lighthouse CI. Regressions block merge.

- **LCP** < 2.5s (4G, mobile)
- **CLS** < 0.1
- **CSS per page** ≤ 60 KB (home) / 80 KB (PDP)
- **JS per page** ≤ 90 KB (home)

Full rules: [`CLAUDE.md §11`](./CLAUDE.md).

---

## License

Dawn's original MIT license applies to files that originate in Dawn. Monk-authored files are © Monk Customs, all rights reserved. Headers in new files should say so.
