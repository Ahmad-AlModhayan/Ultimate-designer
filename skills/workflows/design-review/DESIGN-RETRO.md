# Design Environment Retro

Use retro mode to convert repeated visual or engineering mistakes into durable guardrails so future sessions start sharper.

## Five Retro Categories (Ranked by Leverage)

1. **Deterministic Checks (Highest Leverage)**: Mechanical defects caught automatically by ESLint/Stylelint/Tailwind/TypeScript or pre-commit checks (banning raw hex colors outside token files, banning `space-y-*` when `gap-*` is standard, enforcing `alt` props, or automating Playwright viewport overflow smoke checks).
2. **Design System Memory (`docs/design/design-system.md`)**: Missing spacing, height, radius, or depth rules that forced an agent to guess mid-build.
3. **Component Registry Gaps**: Custom `div` hacks written repeatedly because a shared primitive (`EmptyState`, `ConfirmDialog`, `PageHeader`, `DataTable`) did not exist yet in `src/components/ui/`.
4. **Design Language (`DESIGN-GLOSSARY.md` & `docs/ddr/`)**: Recurring aesthetic disputes or overloaded surface names that need canonical naming or an explicit DDR.
5. **Context & Verification Tooling**: Friction getting screenshots, seeding test auth/data, or waiting on slow dev servers during `visual-verification`.

Present findings ordered by severity and ask the user which automated check or doc update to apply first.
