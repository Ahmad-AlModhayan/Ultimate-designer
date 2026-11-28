---
name: reference-to-ui
description: Translate a screenshot, Figma frame, or reference screen into native project components and iterate via render diffs.
disable-model-invocation: true
---

# Reference to UI

Turn a visual reference (screenshot, design mockup, Figma frame when Figma MCP is connected, or real app reference when Uizze MCP is connected) into working production UI built with your project's own tokens, components, and brand identity.

## Process

1. **Activate foundations.** Call the Skill tool separately for "design-systems", "component-craft", "visual-taste", and "visual-verification".
2. **Inspect the reference and local codebase.**
   - Analyze the source image, Figma node, or reference screen carefully without inventing unverified details. If the input is a Figma URL or Uizze reference and that MCP tool is authenticated, fetch exact structure/assets; if unavailable, continue with local screenshots or files and note the limitation honestly.
   - Read `docs/design/design-system.md`, `docs/design/brand.md`, `components.json`, and existing UI primitives in the target repo.
3. **Decompose structure before coding.** Break the reference down into:
   - Layout grid, column ratios, alignment rails, and responsive collapse order
   - Typography hierarchy (relative scale jumps, weights, line-heights, monospace data)
   - Spacing cadence (outer padding, internal card rhythm, row gaps)
   - Surface depth (borders vs. tonal layering vs. shadow elevation)
   - Interactive controls and implied states (hover, focus, empty, loading, error)
4. **Adapt faithfully onto project primitives.** Build the screen using the repo's own component library and semantic tokens. Replace third-party company logos, brand colors (unless copying a specific target spec intentionally), and placeholder names with the project's own brand and realistic domain copy.
5. **Run the iterative diff loop.** Read [DIFF-LOOP.md](DIFF-LOOP.md) and compare rendered output side-by-side against the reference across matching viewports until proportions, alignment, density, and visual hierarchy converge cleanly.

## Done When

The implemented UI reproduces the reference's layout geometry, rhythm, and hierarchy cleanly using native project components and tokens, covers required interactive states, and passes the visual diff check in [DIFF-LOOP.md](DIFF-LOOP.md).
