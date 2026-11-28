## What it does

`component-craft` enforces disciplined composition with existing UI component libraries such as `shadcn/ui`, Radix UI, Base UI, and Tailwind CSS. Its central constraint is reuse-first composition: inspect `components.json` and installed primitives before writing custom JSX, keep `className` reserved for layout rather than overriding semantic styling, and preserve complete accessible anatomy.

## When to reach for it

- **Invocation mode.** Type `/component-craft`, or the agent triggers it automatically when building forms, dialogs, cards, menus, tables, or Tailwind layouts.
- **Trigger boundary.** Reach for this for primitive structure and library mechanics; for spacing tokens and theme variables, pair with [design-systems](./design-systems.md).

## Composition rules that stop component rot

- **Native library components over styled `div` clones**: use `Alert`, `Empty`, `Skeleton`, `Separator`, `Badge`, `FieldGroup`/`Field`, `InputGroup`, and `ToggleGroup` directly.
- **Framework-accurate trigger APIs**: use `asChild` on Radix projects and `render` props on Base UI projects based on `components.json`.
- **Clean Tailwind conventions**: prefer `flex` with `gap-*` over `space-*`, `size-*` for equal dimensions, `cn()` for conditionals, and zero manual `z-index` overrides on overlays.
- **Required accessibility children**: always include `DialogTitle`/`SheetTitle`/`DrawerTitle` (`sr-only` if hidden), `AvatarFallback`, and grouped `Select`/`Command` items.

## Common questions

**Does it assume every project uses `shadcn/ui`?**
No. It inspects `components.json` and your existing UI directory first, applying `shadcn` CLI commands only when configured and following your project's own primitives otherwise.

**Why avoid `space-y-*` and color overrides on shared components?**
`gap-*` handles wrapping and responsive direction cleanly without fragile sibling selector margins, and overriding component colors breaks global token updates.

## It's working if

- New views look and behave like native extensions of your component kit without duplicate wrapper `div`s or missing `DialogTitle` warnings.

## Where it fits

`component-craft` is a **foundation underneath**, composed by [build-product-ui](../workflows/build-product-ui.md) and [reference-to-ui](../workflows/reference-to-ui.md). See [ask-designer](../workflows/ask-designer.md).
