## What it does

`design-brief` interviews you round by round to turn a loose idea into a concrete, decision-settled product brief before any layout or component code is written. It separates fact gathering (which fresh subagents check in the repo) from taste and audience decisions (which stay strictly with you).

## When to reach for it

- **Invocation mode.** You invoke this by typing `/design-brief`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this whenever starting a new product, feature area, or major redesign; if the screen already exists and just feels weak, use [steer-ui](./steer-ui.md) or [design-review](./design-review.md) instead.

## Prerequisites

Run [setup-ultimate-designer](./setup-ultimate-designer.md) first in a multi-screen repository so the brief lands cleanly at `docs/design/product.md`.

## The design tree and shared language

Each round clears the current **frontier** of questions with recommended defaults you can accept with `"yes"`. As concepts crystallize, ambiguous adjectives ("clean", "modern") are replaced with canonical product terms inside `DESIGN-GLOSSARY.md`, and hard-to-reverse choices earn a short DDR under `docs/ddr/`.

## Common questions

**Why does it pause before writing code?**
Misalignment on who opens the screen and what verb dominates costs far more than three rounds of focused questions up front.

**What if I cannot picture the layout during the brief?**
Pause grilling at that branch and run [explore-variants](./explore-variants.md) so you judge real rendered variations instead of arguing in prose.

## It's working if

- Your brief names a concrete person, their immediate task, realistic sample copy, and one chosen surface track (`build-web-page`, `build-product-ui`, `build-mobile-app`, or `build-motion-video`).
- `DESIGN-GLOSSARY.md` captures domain terms clearly without implementation jargon.

## Where it fits

`design-brief` is step one of the **main flow**, feeding [brand-kit](./brand-kit.md), [explore-variants](./explore-variants.md), and the surface build workflows. See [ask-designer](./ask-designer.md).
