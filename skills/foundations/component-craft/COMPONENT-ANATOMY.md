# Component Anatomy Checklist

Verify every primitive carries its required structural companions before moving on:

- **Overlays (`Dialog`, `Sheet`, `Drawer`)**: include `DialogTitle` / `SheetTitle` / `DrawerTitle` (use `className="sr-only"` when visually omitted) and descriptive copy where helpful so screen readers announce context.
- **Cards**: compose `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter` when sections exist rather than dumping ungrouped headings and buttons directly into `CardContent`.
- **Lists & Menus (`Select`, `DropdownMenu`, `Command`)**: wrap items inside their semantic Group (`SelectGroup`, `DropdownMenuGroup`, `CommandGroup`).
- **Tabs**: render `TabsTrigger` strictly inside `TabsList`.
- **Loading Actions**: compose `Button` with `disabled` and `<Spinner data-icon="inline-start" />` rather than inventing non-standard `isLoading` or `isPending` props.
- **Avatars**: always pair `AvatarImage` with `AvatarFallback`.
- **Icons**: pass icon components directly (`icon={CheckIcon}` or JSX elements) rather than string key lookups.
