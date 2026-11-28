# ADR 0001: Explicit Setup Pointer Only for Hard Dependencies

## Status

Accepted

## Context

Design workflows rely on project files created by `/setup-ultimate-designer`: `docs/design/stack.md`, `docs/design/product.md`, `docs/design/design-system.md`, and optionally `docs/design/brand.md`. Putting a mandatory setup blocker inside every skill wastes tokens and blocks quick standalone tasks like polishing an isolated component or building a landing page from a one-off brief.

## Decision

Split skills into **hard-dependency** and **soft-dependency** groups:

- **Hard-dependency workflows** (`design-brief`, `brand-kit`, `build-product-ui`, `design-review`): check for `docs/design/` configuration first. When missing in an uninitialized repo, tell the user to run `/setup-ultimate-designer` (or allow explicit lazy creation only when the user explicitly requests a single-file standalone session).
- **Soft-dependency workflows and foundations** (`build-web-page`, `build-mobile-app`, `build-motion-video`, `explore-variants`, `reference-to-ui`, `steer-ui`, and all `foundations/*`): read `docs/design/` and `DESIGN-GLOSSARY.md` when present, and degrade gracefully without blocking when absent.

## Consequences

- Quick component or landing page requests stay frictionless.
- Stateful multi-session product work enforces persistent design memory so tokens, spacing, and brand choices never drift.
