## What it does

`design-systems` gives coding agents persistent cross-session design memory via `docs/design/design-system.md`. Before styling a screen, the agent reads your locked spacing grid, surface depth model, corner radius hierarchy, control heights, and semantic tokens so interface decisions stop drifting session by session.

## When to reach for it

- **Invocation mode.** Type `/design-systems`, or the agent triggers it automatically before modifying product UI, defining CSS variables, or extending a token system.
- **Trigger boundary.** Reach for this for tokens, heights, spacing cadence, and theme parity; for composing React/Tailwind component primitives, pair with [component-craft](./component-craft.md).

## Prerequisites

Reads `docs/design/design-system.md` when present (seeded via [setup-ultimate-designer](../workflows/setup-ultimate-designer.md)) and creates or updates it lazily as shared patterns settle.

## Single depth strategy and semantic roles

| Dimension | Enforced invariant |
| --- | --- |
| Surface depth | One consistent strategy (hairlines, luminance steps, or restrained shadows) |
| Spacing cadence | `4px` / `8px` grid scale with zero arbitrary mid-step pixels |
| Token naming | Semantic roles (`--bg-surface`, `--text-muted`) over raw palette names |
| Theme parity | Verified contrast across both light and dark themes when supported |

## Common questions

**When should a new token or spacing pattern be added to `design-system.md`?**
Only when a component introduces a genuine new shared role across screens, updated immediately in the same edit so subsequent sessions inherit it.

**Is `design-systems` for landing pages too?**
Yes for brand token parity, though marketing sites have freer layout rhythm than strict operational dashboards.

## It's working if

- Button heights (`36px`), input padding, card radii, and muted ink contrast remain uniform across features built weeks apart.
- Dark mode works cleanly via semantic variables without scattered `dark:` color overrides.

## Where it fits

`design-systems` is a **foundation underneath**, backing [build-product-ui](../workflows/build-product-ui.md), [explore-variants](../workflows/explore-variants.md), [reference-to-ui](../workflows/reference-to-ui.md), and [design-review](../workflows/design-review.md). See [ask-designer](../workflows/ask-designer.md).
