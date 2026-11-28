---
name: design-brief
description: Clarify product audience, user verbs, sensory direction, and constraints before building UI.
disable-model-invocation: true
---

# Design Brief

Turn a vague product or feature idea into a crisp, decision-settled design brief grounded in real users, real tasks, and shared domain language.

If `docs/design/` does not exist in a multi-screen repository, tell the user to run `/setup-ultimate-designer` first (or ask whether they want a standalone one-off brief).

## Process

1. **Read existing truth.** Inspect `docs/design/product.md`, `docs/design/stack.md`, `docs/design/brand.md`, `DESIGN-GLOSSARY.md`, and relevant existing screens first. If deep repo lookup is needed, dispatch a subagent with a **fresh context window**.
2. **Drive interactive discovery.** Call the Skill tool twice, for "design-grilling" and "design-language".
3. **Pin down the five essentials across frontier rounds**:
   - **Who**: the exact person using this, when they open it, and what they came from 5 minutes ago.
   - **Primary verbs**: the 1 to 3 concrete actions that must dominate visual hierarchy.
   - **Surface track**: `build-web-page`, `build-product-ui`, `build-mobile-app`, or `build-motion-video`.
   - **Sensory world**: physical metaphors, density, and emotional tone expressed in non-cliché words.
   - **Hard constraints and real content**: breakpoints, themes, accessibility targets, realistic sample copy, and out-of-scope boundaries.
4. **Record truth inline.** As terms and irreversible trade-offs settle, update `DESIGN-GLOSSARY.md` and offer a DDR under `docs/ddr/` when warranted. Once the frontier clears and the user confirms alignment, write the finalized brief to `docs/design/product.md`.
5. **Hand off cleanly.** Recommend the matching next workflow (`/brand-kit`, `/explore-variants`, or the target surface workflow) without rushing straight into code unless the user asks to start building now.

## Done When

Every core user, task, surface, tone, and scope decision is confirmed by the user and recorded in `docs/design/product.md` and `DESIGN-GLOSSARY.md`.
