# Shadcn and Tailwind Composition Rules

Use the project's configured package runner (`npx shadcn@latest`, `pnpm dlx shadcn@latest`, or `bunx --bun shadcn@latest`) when running CLI commands.

## Styling and Layout

| Rule | Prefer | Avoid |
| --- | --- | --- |
| Vertical / horizontal rhythm | `flex flex-col gap-4` | `space-y-4`, `space-x-2` |
| Equal dimensions | `size-10` | `w-10 h-10` |
| Text overflow | `truncate` | `overflow-hidden text-ellipsis whitespace-nowrap` |
| Theme colors | `bg-background text-muted-foreground` | `bg-white dark:bg-zinc-950`, `bg-blue-500` |
| Conditional classes | `cn("base", active && "active")` | Template literal ternaries with stray spaces |
| Icon sizing in buttons | `data-icon="inline-start"` (CSS-sized) | `className="w-4 h-4"` inside `Button` |

## Forms and Inputs

- Build structured forms with `FieldGroup` and `Field` rather than ad-hoc `div` stacks.
- Group related checkboxes or radio controls with `FieldSet` and `FieldLegend`.
- Inside `InputGroup`, use `InputGroupInput`, `InputGroupTextarea`, and `InputGroupAddon` instead of raw `Input` or `Textarea`.
- Use `ToggleGroup` for compact 2 to 7 option sets instead of mapping standalone `Button` loops with manual active classes.
- Wire invalid and disabled states consistently: `data-invalid` on `Field` paired with `aria-invalid` on the input; `data-disabled` on `Field` paired with `disabled` on the control.

## Radix vs. Base UI Trigger Pattern

Check `base` in `components.json` or `shadcn info --json`:

- **Radix UI**: pass `asChild` to trigger wrappers (`<DialogTrigger asChild><Button /></DialogTrigger>`) and use `sonner` (`toast()`) for notifications.
- **Base UI**: pass the `render` prop (`<DialogTrigger render={<Button />} />`) and use the configured Base UI `toast` primitive.
