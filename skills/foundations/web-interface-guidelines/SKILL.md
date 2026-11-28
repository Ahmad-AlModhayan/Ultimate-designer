---
name: web-interface-guidelines
description: Audit web and UI code against strict Web Interface Guidelines covering accessibility, keyboard navigation, forms, semantic HTML, contrast, touch ergonomics, i18n overflow, and layout stability. Use when reviewing UI code, auditing UX quality, checking accessibility, or hardening edge cases.
---

# Web Interface Guidelines

Audit UI source files against concrete interaction, accessibility, and engineering craft standards. Report findings in terse, actionable `file:line` format grouped by severity (`P0` blocking to `P3` polish).

Read [GUIDELINES-CHECKLIST.md](GUIDELINES-CHECKLIST.md) before every audit to inspect the full rule inventory.

## Audit Process

1. Identify all files, routes, and shared components in scope.
2. Read [GUIDELINES-CHECKLIST.md](GUIDELINES-CHECKLIST.md) and evaluate every applicable rule against the source code (skip rules unrelated to the codebase surface, such as audio rules when no media exists).
3. Classify every finding by severity:
   - **P0 (Blocking)**: broken keyboard access, trapped focus, unreadable contrast, inaccessible form control, data-losing action with no confirmation, horizontal overflow breaking mobile layout, or click-handler `div` masking native semantics.
   - **P1 (High)**: missing loading/empty/error handling, missing `aria-label` on icon buttons, missing `alt`, clipped flex/grid text (`min-w-0`), missing form `autocomplete`/validation association, or non-composited layout animation.
   - **P2 (Medium)**: missing `tabular-nums` on aligned numbers, missing `:focus-visible` polish, scroll-margin missing under sticky headers, unquoted/ugly typographic punctuation, or missing `overscroll-behavior: contain` on overlays.
   - **P3 (Polish)**: subtle optical alignment tweaks, `text-wrap: balance` on headings, or minor whitespace inconsistencies.
4. Report in terse `file:line` format with the rule and concrete fix, or state clearly when no violations were found.

## Output Format

```markdown
### P0
- `src/components/Navbar.tsx:42` - Icon-only menu button lacks accessible label; add `aria-label="Open navigation menu"`.

### P1
- `src/app/billing/page.tsx:88` - Flex child title lacks `min-w-0`, causing long workspace names to push action button off screen.
```

## Done When

Every file in scope has been checked against [GUIDELINES-CHECKLIST.md](GUIDELINES-CHECKLIST.md), each genuine issue has an exact `file:line`, severity, and concrete fix, and zero false positives are fabricated.
