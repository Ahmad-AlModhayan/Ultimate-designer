## What it does

`reference-to-ui` translates a screenshot, mockup, Figma frame, or reference application screen into production code using your repository's own design tokens, component library, and brand identity. Its defining rule is faithful structural extraction plus iterative render comparison, fixing measured layout deltas rather than cloning third-party branding or stopping after one code draft.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/reference-to-ui`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this when building from an existing visual target; when inventing layout direction from scratch, start with [design-brief](./design-brief.md) or [explore-variants](./explore-variants.md) instead.

## Prerequisites

Works directly from local screenshots or URLs; integrates optionally with Figma MCP or Uizze MCP when authenticated in your client.

## Structural decomposition and render diff loop

1. Extract grid geometry, type hierarchy, spacing cadence, surface elevation, and interactive states from the reference.
2. Map every piece onto existing repo components (`component-craft`) and semantic tokens (`design-systems`), swapping any external logos or copy for your own brand.
3. Render your implementation at matching viewport dimensions, measure spacing/proportion deltas side-by-side, and patch until visual fidelity locks in.

## Common questions

**Does it copy external screenshots or third-party brand logos verbatim?**
No. It treats references strictly as structural, typographic, and spacing blueprints while building with your own components, semantic tokens, and copy.

**What if Figma or Uizze MCP is not connected?**
The workflow runs completely locally from any screenshot, design file export, or image attachment you provide.

## It's working if

- Proportions, alignment rails, whitespace, and typographic contrast match the reference at equal viewport width while still honoring your project's own tokens and brand voice.
- Loading, empty, error, and mobile views work even when the static screenshot only showed the happy path.

## Where it fits

`reference-to-ui` is the **reference on-ramp**, flowing straight into [steer-ui](./steer-ui.md) or [design-review](./design-review.md). See [ask-designer](./ask-designer.md).
