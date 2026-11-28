## What it does

`design-review` audits finished or in-progress UI using two parallel, fresh-context review subagents (Craft & Brief Fit vs. Guidelines, Tokens & Browser Gate) and reports both axes side-by-side alongside an editorial HTML report. It also includes `retro` mode to convert recurring design drift into deterministic lint checks and updated system docs.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/design-review` (or `/design-review retro`); the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this before merging UI PRs, after finishing a screen build, or after a bumpy session; when you already know the exact fix you want to apply directly, use [steer-ui](./steer-ui.md).

## Prerequisites

Works best with `docs/design/` seeded via [setup-ultimate-designer](./setup-ultimate-designer.md) so Subagent A checks brief fidelity (`product.md`, `brand.md`) and Subagent B checks token drift (`design-system.md`).

## Why two unmerged axes matter

A screen can pass every WCAG contrast and keyboard check while still looking like generic AI template output, or look stunning in a desktop screenshot while blowing out mobile overflow and trapping focus. Keeping both axes separate ensures neither hides defects in the other.

## Common questions

**Does `/design-review` modify code automatically?**
In standard review mode it is read-only and outputs ranked `P0` to `P3` findings plus an HTML report in the OS temp folder so you decide what to patch first.

**When should I run `/design-review retro`?**
Whenever you catch yourself repeatedly fixing the same spacing drift, raw hex color, or broken mobile state across sessions.

## It's working if

- Both axes report concrete evidence (`file:line` pointers, measured viewport checks, or honest blocked-tool notes) without blending scores into one vague grade.
- Retro proposals target root environment causes (lint rules, missing UI primitives, updated `design-system.md` geometry) rather than adding verbose prompt reminders.

## Where it fits

`design-review` closes the **main flow** after surface implementation and [steer-ui](./steer-ui.md), feeding learnings back into `docs/design/` for the next build. See [ask-designer](./ask-designer.md).
