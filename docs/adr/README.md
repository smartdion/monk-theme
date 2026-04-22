# Architecture Decision Records

Short docs capturing *why* a non-obvious choice was made. One file per decision. Naming: `NNNN-short-slug.md` starting at `0001`.

## Format

```markdown
# NNNN — Title

Status: proposed | accepted | superseded by NNNN
Date: YYYY-MM-DD

## Context
What situation prompted this decision?

## Decision
What did we decide?

## Consequences
What gets easier, what gets harder, what's the exit cost?
```

## When to write one

- Forking a Dawn file instead of extending it
- Adding a runtime dependency (rare)
- Choosing an icon library
- Choosing a font strategy
- Departing from any rule in `CLAUDE.md`
- Anything a future reviewer would squint at and ask "why?"

## Starter ADRs to write on day one

- `0001-fork-dawn-v15.md` — pinning the Dawn baseline
- `0002-color-schemes.md` — replacing Dawn's default schemes with Monk's four
- `0003-icon-library.md` — Phosphor vs custom
- `0004-font-strategy.md` — Söhne + JetBrains Mono, loading + fallbacks
- `0005-left-rail-global-placement.md` — injection point in theme.liquid
- `0006-fitment-finder-state.md` — URL params vs localStorage vs cart attributes
