---
name: explore-variants
description: Generate 3+ structurally distinct UI variants side by side via parallel subagents and live route switching.
disable-model-invocation: true
---

# Explore Variants

Settle uncertain layout, hierarchy, and visual direction with runnable variations rather than debating abstract mockups in prose. Variants must disagree about **structure, information hierarchy, and primary affordance**, never just palette or corner radius.

## Process

1. **Activate taste and system constraints.** Call the Skill tool twice, for "visual-taste" and "design-systems".
2. **Pin the exact design question and count.** Write one clear sentence naming what the prototype settles (e.g., "Three structural layouts for the billing overview inside `/settings`, switchable via `?variant=`"). Default to **3** variants and cap at **5**.
3. **Design It Twice in parallel.** Read [DESIGN-IT-TWICE.md](DESIGN-IT-TWICE.md). Spawn 3+ subagents in parallel, each with a **fresh context window**, giving each subagent a distinct structural mandate and full context (`docs/design/product.md`, `docs/design/brand.md`, `docs/design/design-system.md`, and host page data shape).
4. **Mount live switchable prototypes.** Read [LIVE-VARIANTS.md](LIVE-VARIANTS.md). Strongly prefer **Sub-shape A** (rendering variants directly inside the existing host route with real header, sidebar, and data, gated by `?variant=`) over **Sub-shape B** (a throwaway `/prototype/<name>` route or standalone HTML board when no host page exists). Build the floating bottom switcher (`←` / `→` arrows, variant label, keyboard navigation, dev-only guard).
5. **Review and pick.** Present the local URL and summarize the structural thesis of each variant so the user can flip between them and pick a winner or combine pieces ("navigation from B with detail drawer from C").
6. **Capture primary source and clean up.** Commit the full multi-variant exploration to a throwaway `prototype/<name>` branch out of `main` as primary evidence, fold only the clean winning direction into production code using your surface workflow, and remove prototype scaffolding and losing variants from `main`.

## Done When

The user has visually compared structurally distinct live variants, selected a clear direction or hybrid, and `main` keeps only the clean winning implementation while the exploration branch preserves the primary evidence.
