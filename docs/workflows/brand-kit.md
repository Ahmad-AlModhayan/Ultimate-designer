## What it does

`brand-kit` defines a cohesive brand identity (positioning, semantic palette of 4 to 6 colors, typography pairing, copy voice rules, and motion temperament) and renders an editorial HTML Brand Board in your browser before committing tokens to the repo. It forces color and type choices to earn their keep against real contrast ratios and sample UI instead of floating as unverified hex lists.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/brand-kit`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this when creating a new brand, refreshing an identity that feels generic, or locking semantic tokens across marketing and app surfaces; to refine an existing component without changing brand identity, use [steer-ui](./steer-ui.md).

## Prerequisites

Works best after [setup-ultimate-designer](./setup-ultimate-designer.md) and [design-brief](./design-brief.md) so the palette and voice align with `docs/design/product.md`.

## The HTML Brand Board

Before saving `docs/design/brand.md` or updating `docs/design/design-system.md`, the workflow writes a self-contained `brand-board-<timestamp>.html` preview in your OS temp folder showing live light/dark toggles, AA contrast pairings, typography specimens, real component controls, and generic-vs-brand copy pairs.

## Common questions

**Does it pollute my repo with temporary HTML files?**
No. The Brand Board lives strictly in the OS temp directory; only finalized decisions land in `docs/design/brand.md` and `docs/design/design-system.md`.

**Can it extract a brand kit from an existing codebase?**
Yes. It inspects current CSS variables, fonts, and logos first so existing brand equity is preserved and sharpened rather than overwritten blindly.

## It's working if

- You inspect palette contrast, font weights, and live button/input states in a real browser before any page is built.
- Every downstream workflow shares identical semantic palette tokens and copy voice.

## Where it fits

`brand-kit` sits right after [design-brief](./design-brief.md) in the **main flow** and feeds tokens directly into [build-web-page](./build-web-page.md) and [build-product-ui](./build-product-ui.md). See [ask-designer](./ask-designer.md).
