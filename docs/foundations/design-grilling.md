## What it does

`design-grilling` is the interactive interview primitive behind discovery and alignment sessions. Instead of drowning you in ten speculative questions at once, it models open design choices as a tree and asks only the settled **frontier** in crisp numbered rounds with recommended defaults.

## When to reach for it

- **Invocation mode.** Type `/design-grilling`, or the agent triggers it automatically when a brief, UX flow, or architecture trade-off needs structured clarification.
- **Trigger boundary.** Reach for this for lightweight or inline clarification; when starting a full feature or product brief saved to `docs/design/product.md`, use [design-brief](../workflows/design-brief.md).

## Facts stay with the agent, decisions stay with you

When a frontier branch depends on existing tokens, routes, or component props in the repo, `design-grilling` dispatches a fresh-context subagent to read those files rather than asking you. Only genuine product, audience, and taste calls come to the human.

## Common questions

**Why number questions and propose an answer for each one?**
Leading with a strong default turns multi-paragraph brainstorming into fast confirmation (`"yes"` accepts the recommendation, or override just Q2).

**Why not ask every possible edge-case question upfront?**
Questions downstream of an open decision waste attention; settling the frontier reshapes later branches cleanly.

## It's working if

- Every round ends on concrete choices rather than open-ended essay prompts.
- The agent inspects repo files itself instead of asking what framework or tokens you use.

## Where it fits

`design-grilling` is a **foundation underneath**, composed explicitly by [design-brief](../workflows/design-brief.md) and [brand-kit](../workflows/brand-kit.md). See [ask-designer](../workflows/ask-designer.md).
