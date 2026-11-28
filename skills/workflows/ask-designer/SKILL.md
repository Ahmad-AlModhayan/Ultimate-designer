---
name: ask-designer
description: Ask which design workflow or foundation fits your situation. A router over the 20 skills in this ecosystem.
disable-model-invocation: true
---

# Ask Designer

You do not need to memorize all 20 skills. Describe what you are designing, changing, or reviewing, and route to the right path.

Before stating what any skill does or recommending that a step be skipped, read that skill's `SKILL.md`: summaries here are for orientation only.

## The Main Flow: Brief to Shipped UI

```text
/design-brief -> /brand-kit (if identity unformed)
              -> /explore-variants (if layout or visual direction uncertain)
              -> Surface Track:
                   /build-web-page     (marketing, editorial, landing sites)
                   /build-product-ui   (dashboards, SaaS apps, internal tools)
                   /build-mobile-app   (iOS SwiftUI, React Native/Expo, Android)
                   /build-motion-video (HTML/CSS/JS launch & demo videos)
              -> /steer-ui             (surgical adjustment: bolder, quieter, polish...)
              -> /design-review        (two-axis critique, browser gate, design retro)
```

1. **`/design-brief`**: Clarifies who the real human is, their primary task, sensory direction, and real content through frontier rounds, saving settled decisions to `docs/design/product.md` and `DESIGN-GLOSSARY.md`.
2. **`/brand-kit`**: When no visual identity exists yet (or a brand feels generic), creates semantic color tokens, typography pairing, voice rules, an interactive Brand Board HTML preview, and `docs/design/brand.md`.
3. **`/explore-variants`**: When layout or hierarchy is uncertain, uses parallel fresh subagents to design 3+ structurally distinct directions and mounts live `?variant=` prototypes inside the real page so you choose visually rather than debating in prose.
4. **Pick one Surface Track**:
   - **`/build-web-page`**: Marketing sites, product launches, studios, cafes, and editorial landing pages. Enforces subject-matter grounding, one-section-per-viewport rhythm, real imagery, and anti-slop typography.
   - **`/build-product-ui`**: Dashboards, admin tools, SaaS workspaces, settings, and data-rich apps. Enforces `docs/design/design-system.md` token memory, full state matrices, and accessible component composition.
   - **`/build-mobile-app`**: Touch-first iOS, React Native/Expo, and Android interfaces with safe areas, native gestures, `>=44pt` touch targets, and simulator verification.
   - **`/build-motion-video`**: Deterministic seekable HTML/CSS/JS motion films, product launches, and changelog videos built around continuous camera momentum and frame-accurate seams.
5. **`/steer-ui`**: Surgical refinement on an existing view (`bolder`, `quieter`, `distill`, `polish`, `harden`, `clarify`, `adapt`, `delight`, `overdrive`) without rewriting surrounding surfaces.
6. **`/design-review`**: Runs two parallel fresh-context review subagents (Craft/Taste/Brief Fit vs. Web Guidelines/Tokens/Live Browser Gate) and emits an editorial HTML report, or runs in `retro` mode to harden the repo's design system and lint checks.

## On-Ramp

- **Starting from a screenshot, Figma frame, or reference app screen** -> **`/reference-to-ui`**. Decomposes layout geometry, typography, and spacing from the reference, maps it cleanly onto your own project tokens and components, and runs an iterative render-diff loop until fidelity locks in.

## Precondition

- **`/setup-ultimate-designer`**: Run once per repository before stateful product work. Scans the frontend stack, existing CSS/Tailwind tokens, component library, and optional MCP/browser tools, then writes thin navigation pointers into `CLAUDE.md` or `AGENTS.md` and seeds `docs/design/`.

## Foundations Underneath (Model-Invoked)

Eight reusable disciplines that workflows compose automatically and the agent can invoke whenever needed:

- **`design-grilling`**: Frontier design-tree interview rounds with recommended answers and subagent fact lookups.
- **`design-language`**: Replaces vague aesthetic adjectives with precise sensory terms in `DESIGN-GLOSSARY.md` and records hard-to-reverse choices in `docs/ddr/`.
- **`visual-taste`**: Studio art direction, typography/color discipline, and anti-slop calibration.
- **`design-systems`**: Cross-session token, spacing, control-height, and elevation memory in `docs/design/design-system.md`.
- **`component-craft`**: Composable `shadcn/ui`, Radix, Base UI, and Tailwind primitive rules.
- **`motion-craft`**: Easing physics, GPU compositor rules, frequency gates, and reverse-lookup motion vocabulary.
- **`web-interface-guidelines`**: WCAG AA contrast, keyboard navigation, forms, overflow, and micro-craft rubric outputting `file:line` findings.
- **`visual-verification`**: Real rendered browser and device finish gate distinguishing user shots from full-height review shots.

## Context Hygiene and Phase Boundaries

Keep `/design-brief` and `/brand-kit` aligned in one clean session, then read [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) when deciding at a phase boundary between continuing, clearing context, writing a handoff, delegating to a fresh subagent, or compacting.
