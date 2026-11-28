## What it does

`web-interface-guidelines` audits interface markup and styles against concrete accessibility, keyboard interaction, form usability, responsive overflow, and typographic micro-craft standards, reporting findings in terse `file:line` format ranked from `P0` (blocking) to `P3` (polish).

## When to reach for it

- **Invocation mode.** Type `/web-interface-guidelines`, or the agent triggers it automatically when reviewing UI code, hardening edge cases, or checking accessibility.
- **Trigger boundary.** Reach for this for source-level compliance (`aria-*`, semantic tags, focus handling, `min-w-0` wrapping, `tabular-nums`, form `autoComplete`); for rendered screenshot and runtime overflow inspection, pair with [visual-verification](./visual-verification.md).

## Severity tiers

- **`P0` (Blocking)**: inaccessible controls (`<div onClick>`), missing contrast, keyboard focus traps, unconfirmed destructive actions, or mobile overflow breaking navigation.
- **`P1` (High)**: missing `aria-label` on icon buttons, missing loading/error/empty states, clipped flex text, or layout-property animations.
- **`P2` / `P3` (Medium / Polish)**: missing `tabular-nums` on KPIs, `scroll-margin-top` offsets, `overscroll-behavior: contain`, or `text-wrap: balance` on multi-line headings.

## Common questions

**Does it modify code when run standalone?**
No, it outputs a precise `file:line` diagnostic report unless invoked inside a build or `steer-ui` workflow that explicitly asks to fix findings.

**Are findings padded with unrelated advice?**
No. Rules unrelated to the target component (such as audio tags on a text-only form) are skipped cleanly.

## It's working if

- Every reported issue cites an exact `file:line` and concrete repair rather than vague warnings.
- Keyboard-only users can tab, trigger, validate, and dismiss every feature reliably.

## Where it fits

`web-interface-guidelines` is a **foundation underneath**, invoked during [build-web-page](../workflows/build-web-page.md), [build-product-ui](../workflows/build-product-ui.md), [steer-ui](../workflows/steer-ui.md), and Subagent B of [design-review](../workflows/design-review.md). See [ask-designer](../workflows/ask-designer.md).
