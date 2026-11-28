# Product UI States Matrix

Every application view and interactive widget must account for all applicable states before shipping:

| State | Requirement |
| --- | --- |
| **Populated (Default)** | Realistic domain data, proper alignment, `tabular-nums` on figures, scannable primary vs. secondary contrast |
| **Loading** | Geometry-matched `Skeleton` placeholders or inline button spinner (`disabled` + spinner) preventing layout shift |
| **Empty (First Run / Zero Filter Matches)** | Separate zero-data onboarding (clear next step CTA) from zero-search-results ("No matching rows" + "Clear filters" action) |
| **Error (Inline & Page-Level)** | Actionable plain-English reason and a concrete retry or recovery control without wiping user form input |
| **Validation / Disabled** | Clear field-level message linked via `aria-describedby` and `aria-invalid`, plus disabled controls explained cleanly |
| **Boundary / Long Content** | Long titles, emails, multi-line notes, and localized text tested with `min-w-0` + `truncate` or controlled wrapping |
| **Interactive Overlays** | Hover, active, `:focus-visible`, open `Dialog`/`Sheet`/`Popover`, `Escape` dismissal, and focus restoration back to trigger |
| **Destructive Confirmation** | Explicit confirm modal or reversible undo path for delete, revoke, or overwrite operations |
