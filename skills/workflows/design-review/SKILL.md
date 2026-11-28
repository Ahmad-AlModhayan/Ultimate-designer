---
name: design-review
description: Run a two-axis parallel design critique with browser Finish Gate, editorial HTML report, or design retro.
disable-model-invocation: true
---

# Design Review

Evaluate finished or in-progress UI across two orthogonal axes in parallel so visual polish never hides accessibility bugs, and compliance checks never hide generic AI slop. Also supports `retro` mode to harden the repo's design system and automated guardrails after a session.

If `docs/design/` is absent in a stateful multi-screen repository, tell the user to run `/setup-ultimate-designer` so future reviews have durable product and system baselines (you may still audit against code and guidelines directly).

## Standard Mode: Two-Axis Parallel Critique

1. **Activate foundations.** Call the Skill tool separately for "visual-taste", "web-interface-guidelines", "design-systems", and "visual-verification".
2. **Pin the review target.** Identify the exact route(s), component(s), or git diff (`git diff <fixed-point>...HEAD`) plus existing baselines (`docs/design/product.md`, `docs/design/brand.md`, `docs/design/design-system.md`, `DESIGN-GLOSSARY.md`). Read [BROWSER-GATE.md](BROWSER-GATE.md) if live browser verification applies.
3. **Spawn two parallel review subagents.** Launch both together, each starting with a **fresh context window** so neither pollutes the other's findings:
   - **Subagent A (Craft, Taste, and Brief Fit)**: Evaluate visual hierarchy, subject-matter authenticity, AI-slop tells, typography scale and measure, copy voice, motion restraint, and alignment against `product.md` and `brand.md`. Rank findings `P0` to `P3`.
   - **Subagent B (Guidelines, Tokens, and Live Browser Gate)**: Evaluate code against `web-interface-guidelines` (`file:line`), detect token/geometry/primitive drift against `design-system.md` and `component-craft`, and inspect real rendered viewports (`1440`, `1024`, `768`, `390`) and interactive states per [BROWSER-GATE.md](BROWSER-GATE.md). Rank findings `P0` to `P3`.
4. **Aggregate side-by-side.** Present `## Craft and Brief Fit` and `## Guidelines, Tokens, and Browser Gate` separately. Never merge or re-rank across axes (a screen can be visually striking while failing keyboard access, or compliant while looking generic). End each axis with total counts and its sharpest issue.
5. **Render the editorial HTML critique report.** Follow [HTML-REPORT.md](HTML-REPORT.md) to write a self-contained HTML summary to the OS temp directory (`design-review-<timestamp>.html`), open it for the user, and share the path. Ask which `P0`/`P1` items to fix first.

## Retro Mode (`/design-review retro`)

When asked for a design retrospective (especially after repeated visual drift or manual cleanup):

1. Read [DESIGN-RETRO.md](DESIGN-RETRO.md).
2. Inspect session history, recent diffs, and `docs/design/` files for repeated failures (token mismatches, custom div clones, unverified mobile overflow, missing glossary terms).
3. Propose prioritized environment improvements: deterministic lint/token rules first, updated `docs/design/design-system.md` invariants second, new `DESIGN-GLOSSARY.md` terms or DDRs third.

## Done When

Both isolated review axes are reported side-by-side with concrete `file:line` or rendered evidence, the editorial HTML report is saved in OS temp and opened, and any retro proposals prioritize deterministic checks over prose reminders.
