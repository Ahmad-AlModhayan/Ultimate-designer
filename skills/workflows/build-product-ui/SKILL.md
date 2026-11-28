---
name: build-product-ui
description: Design and build high-craft dashboards, SaaS workspaces, internal tools, and data interfaces with persistent token memory.
disable-model-invocation: true
---

# Build Product UI

Build interactive application interfaces (dashboards, admin panels, settings pages, workflows, data tables, developer tools) with unmistakable hierarchy, persistent token memory, and complete state resilience. Not for marketing landing pages (use `/build-web-page` for those).

If `docs/design/design-system.md` and `docs/design/product.md` do not exist in this repository, tell the user to run `/setup-ultimate-designer` first (or inspect existing CSS tokens and lazily create `docs/design/design-system.md` if the user wants to start on a single screen immediately).

## Process

1. **Activate foundations.** Call the Skill tool separately for "design-systems", "component-craft", "web-interface-guidelines", and "visual-verification".
2. **Load memory and existing components.** Read `docs/design/design-system.md`, `docs/design/product.md`, `DESIGN-GLOSSARY.md`, `components.json`, and neighboring routes so heights, radii, surface depth, and navigation chrome stay 100% consistent.
3. **Establish screen intent first.** Before editing code, state in 3 lines:
   - Who is opening this screen and what primary action they take
   - Information hierarchy (what dominates, what supports, what stays tucked behind disclosure)
   - Chosen depth strategy and navigation fit
4. **Build with craft and full states.**
   - Reuse existing UI primitives via `component-craft` and snap every dimension, gap, and color to `docs/design/design-system.md`.
   - Turn raw numbers into clear decisions (comparisons, baselines, status meaning, `tabular-nums`) instead of generic identical KPI boxes.
   - Implement every required state listed in [STATES-MATRIX.md](STATES-MATRIX.md): populated, loading, empty, inline error, long-text overflow (`min-w-0`), and destructive confirmations.
   - Update `docs/design/design-system.md` immediately if a new shared token or geometry rule was introduced.
5. **Run the rendered Finish Gate.** Verify via `visual-verification` across desktop (`1440`, `1024`), tablet (`768`), and mobile (`390`) in both light and dark modes (when supported), testing keyboard navigation, focus rings, open dialogs/menus, and error states.

## Done When

The interface extends the project's documented design system seamlessly, handles all state transitions in [STATES-MATRIX.md](STATES-MATRIX.md), passes `web-interface-guidelines`, and clears real-browser verification with zero overflow or console errors.
