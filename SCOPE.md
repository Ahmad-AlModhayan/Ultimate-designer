# Scope

`Ultimate-designer` is a curated ecosystem of 20 composable design skills (12 workflows + 8 foundations). Every addition or change must clear both parts of the bar below.

## The Bar

A proposed change stays open only if it satisfies **both** requirements:

1. **Observed design failure.** It documents something that failed in a real design or UI implementation session: what workflow ran, what the agent produced, and where craft, hierarchy, accessibility, or verification broke down.
2. **Fits the ecosystem architecture.** It respects [`.out-of-scope/`](./.out-of-scope/), keeps workflows distinct from model-invoked foundations, and cannot be achieved simply by composing existing skills or editing a project's `docs/design/` files.

## By Bucket

- **`workflows/`, `foundations/`**: governed by the bar above and validated by `npm run check`.
- **`in-progress/`**: experimental ideas under validation before promotion.
- **`deprecated/`**: retired skills kept only for historical pointer stability.
- **New standalone style packs**: rejected when they duplicate or conflict with `visual-taste`, `design-systems`, or `component-craft`. See [`overlapping-style-packs.md`](./.out-of-scope/overlapping-style-packs.md).

## Out-of-Scope Decisions

- [`hardcoded-vendor-lock-in.md`](./.out-of-scope/hardcoded-vendor-lock-in.md)
- [`monolithic-mega-skills.md`](./.out-of-scope/monolithic-mega-skills.md)
- [`overlapping-style-packs.md`](./.out-of-scope/overlapping-style-packs.md)
- [`single-pass-without-verification.md`](./.out-of-scope/single-pass-without-verification.md)
