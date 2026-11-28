## What it does

`build-product-ui` builds dashboards, SaaS workspaces, settings views, developer tools, and data-heavy interfaces anchored in your project's persistent design system and existing UI primitives. Unlike marketing workflows, it prioritizes operational hierarchy, exact geometry memory, full interactive/async state coverage, and accessible primitive composition.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/build-product-ui`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this for authenticated apps, tables, forms, workspaces, and internal tools; for launch sites or marketing pages, use [build-web-page](./build-web-page.md) instead.

## Prerequisites

Expects `docs/design/design-system.md` and `docs/design/product.md` from [setup-ultimate-designer](./setup-ultimate-designer.md) (or inspects current tokens to initialize `docs/design/design-system.md` on the first screen).

## Memory and state completeness

- **Cross-session system lock**: reads documented heights, grid cadence, semantic tokens, and surface depth before styling so controls never drift across sessions.
- **Full states matrix**: builds populated, loading (`Skeleton`), empty (clear onboarding vs. zero-filter states), inline validation/error recovery, long-text overflow (`min-w-0`), and destructive confirmation states upfront.

## Common questions

**Does it work with my existing shadcn/ui or Tailwind components?**
Yes. It inspects `components.json` and your existing UI directory first so new views compose project primitives cleanly instead of introducing raw styled `div` clones.

**What if a new dashboard pattern is needed?**
It updates `docs/design/design-system.md` once the new pattern settles so later screens follow the exact same geometry.

## It's working if

- Every screen aligns cleanly on your grid with consistent button heights, dark/light token parity, and zero raw color hacks.
- Tabbing through the screen, triggering validation errors, and shrinking to mobile width all work without layout breakage.

## Where it fits

`build-product-ui` is the **application UI surface track**, backed by `design-systems` and `component-craft` and audited by [design-review](./design-review.md). See [ask-designer](./ask-designer.md).
