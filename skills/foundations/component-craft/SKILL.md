---
name: component-craft
description: Composable component architecture for shadcn/ui, Radix, Base UI, and Tailwind systems. Use when inspecting component registries, composing forms/dialogs/cards/menus, replacing raw custom divs with system primitives, or enforcing accessible component anatomy.
---

# Component Craft

Compose existing UI primitives rather than re-inventing styled `div` wrappers. Respect the project's component library (`components.json`, Radix vs. Base UI, internal design-system modules) and keep `className` reserved for layout rather than fighting component styles.

## Inspect Before Building

1. Inspect `components.json` and the project's UI directory (`src/components/ui/`, `packages/ui/`, etc.) first.
2. When `shadcn` CLI is configured, search and inspect available primitives (`npx shadcn@latest search`, `npx shadcn@latest docs <component>`) before authoring custom widgets.
3. Read [SHADCN-RULES.md](SHADCN-RULES.md) when building forms, inputs, overlays, icons, or Tailwind layouts, and [COMPONENT-ANATOMY.md](COMPONENT-ANATOMY.md) when checking accessible composition across primitives.

## Core Principles

- **Reuse existing primitives first.** Callouts use `Alert`, empty states use `Empty`, placeholders use `Skeleton`, dividers use `Separator`, status tags use `Badge`. Never hand-roll styled `div` clones when a primitive exists.
- **`className` controls layout only.** Set gaps, margins, grid placement, and widths through props or layout classes; preserve semantic surface, border, and text tokens inside components.
- **Explicit Tailwind discipline.** Use `flex` with `gap-*` (not `space-x-*`/`space-y-*`), `size-*` when width equals height, `truncate` shorthand, `cn()` for conditional classes, semantic colors (`bg-primary`, `text-muted-foreground`), and zero manual `dark:` overrides.
- **Accessible anatomy is mandatory.** Always supply `DialogTitle`, `SheetTitle`, `DrawerTitle` (`sr-only` if hidden), `AvatarFallback`, grouped menu/select items inside their Group parent, and matching trigger pattern (`asChild` for Radix, `render` prop for Base UI).
- **Zero manual `z-index` hacks on overlays.** Dialog, Sheet, Popover, Tooltip, and Toast manage stacking internally.

## Done When

Every interactive widget uses existing system primitives, obeys the library's exact composition contract, passes semantic color tokens cleanly across light and dark modes, and omits zero required accessibility subcomponents.
