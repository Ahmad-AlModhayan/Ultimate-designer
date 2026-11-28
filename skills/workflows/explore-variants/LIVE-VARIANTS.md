# Live Variant Switching Spec

## Sub-shape A vs. Sub-shape B

- **Sub-shape A (Existing Page, Preferred)**: Mount variants inside the real destination route (`?variant=A|B|C`), keeping real auth, sidebar, header, and fetched data intact above the switcher. Variants look deceptively polished in an empty sandbox; judging against real chrome exposes real density problems immediately.
- **Sub-shape B (New Surface Fallback)**: Only when no host page exists yet, mount on a clearly named throwaway route (e.g., `/prototype/<feature>`) or self-contained static HTML viewer with realistic mock data.

## Floating Bottom Switcher Requirements

Build one shared dev-only floating pill anchored bottom-center (`z-50`, visually distinct high-contrast dark/light capsule so it never blends into the UI being evaluated):

- Left arrow (`←`) button cycling backward (wraps around)
- Active key and short thesis label (`B · Split Inspector`)
- Right arrow (`→`) button cycling forward (wraps around)
- Sync selection into the URL search param (`router.replace` or equivalent) so reloading or sharing a link preserves the variant
- Bind `ArrowLeft` and `ArrowRight` keys globally, ignoring events when focus sits inside `<input>`, `<textarea>`, `<select>`, or `[contenteditable]`
- Gate rendering strictly behind `process.env.NODE_ENV !== "production"` (or equivalent dev flag)

## Anti-Patterns

- Never share a rigid `<PageLayout>` wrapper across variants; let each variant own its layout tree.
- Never wire variants to destructive backend mutations; keep actions read-only or stubbed in memory.
- Never ship prototype variant branches or the switcher into production `main`.
