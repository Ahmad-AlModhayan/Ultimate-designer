## What it does

`setup-ultimate-designer` inspects your repository's frontend stack, styling tokens, component primitives, and browser verification tools, then writes thin navigation pointers and starter design docs into `docs/design/`. It explores and confirms every choice interactively with you before writing anything to disk.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/setup-ultimate-designer`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this once per repository before stateful design work; for one-off visual refinement on an already configured screen, use [steer-ui](./steer-ui.md) instead.

## What it inspects and writes

- **Inspects**: package runner and framework, Tailwind or CSS variable definitions, `components.json` (`shadcn/ui`), existing `CLAUDE.md` or `AGENTS.md`, `DESIGN-GLOSSARY.md`, and local browser/MCP runners.
- **Writes**: a compact `## Ultimate Designer` pointer block inside `CLAUDE.md` or `AGENTS.md` plus editable files under `docs/design/` (`stack.md`, `product.md`, `design-system.md`, and optionally `brand.md`).

## Common questions

**Will it overwrite my existing `CLAUDE.md` or `AGENTS.md`?**
No. It updates only its own `## Ultimate Designer` block in place and asks first if neither steering file exists yet.

**Do I have to re-run it when design tokens evolve?**
No. Edit `docs/design/*.md` directly whenever tokens or stack tools change; re-run only if switching platforms or resetting from scratch.

## It's working if

- Downstream workflows immediately use your project's package runner, token file, and browser verification URL without re-asking.
- Your `CLAUDE.md` or `AGENTS.md` holds five lines of clean pointers rather than giant copied style guides.

## Where it fits

`setup-ultimate-designer` is the **run-once setup gateway** feeding `design-brief`, `brand-kit`, `build-product-ui`, and `design-review`. See [ask-designer](./ask-designer.md) for the full map.
