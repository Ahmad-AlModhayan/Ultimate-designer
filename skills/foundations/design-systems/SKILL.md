---
name: design-systems
description: Maintain persistent cross-session design memory, semantic tokens, spacing scales, surface elevation, and component dimensions in docs/design/design-system.md. Use before styling product interfaces, extending design tokens, or preventing visual drift across sessions.
---

# Design Systems

Prevent cross-session visual drift by keeping every core decision (spacing scale, surface depth strategy, radii, control heights, semantic color tokens, typography scale) recorded once and enforced everywhere.

## Load First, Update Incrementally

1. Check `docs/design/design-system.md` (and `DESIGN.md`, CSS token files, or Tailwind `@theme` config) before writing any styling or layout code.
2. If `docs/design/design-system.md` does not exist yet and design choices are being settled for a project, inspect existing code tokens first, confirm or define the system once, and create `docs/design/design-system.md` lazily using [TOKEN-ARCHITECTURE.md](TOKEN-ARCHITECTURE.md).
3. Never invent ad-hoc button heights (`36px` on one page, `38px` on the next), random spacing (`14px`, `17px`, `22px`), or mixed elevation strategies. Snap every control to the documented grid and update the doc immediately if a new pattern is intentionally introduced.

## Core System Decisions

- **Pick one surface depth strategy**: Commit to crisp hairline borders (`1px`), tinted luminance steps, or restrained shadow layers across the entire product. Never mix flat borders on one view with heavy drop shadows on another.
- **Name tokens semantically**: Separate primitive palette scales from semantic UI roles (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--text-muted`, `--border-subtle`, `--accent`) so dark mode, brand updates, and theming work without rewriting components.
- **Lock control geometry**: Document standard heights (`sm`/`md`/`lg` inputs and buttons), corner radius hierarchy (`outer >= inner + padding`), and spacing cadence (`4px` / `8px` base unit).
- **Verify light/dark parity**: Every semantic surface, ink, border, and state token (`hover`, `active`, `focus`, `disabled`, `destructive`, `warning`, `success`) must define valid contrast in every supported theme.

## Done When

All new or modified UI consumes documented semantic tokens and rhythm from `docs/design/design-system.md`, and any newly established pattern is recorded back into the system doc.
