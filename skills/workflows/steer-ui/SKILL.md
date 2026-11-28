---
name: steer-ui
description: Apply one targeted refinement move (bolder, quieter, distill, polish, harden, clarify, adapt, delight, or overdrive) to an existing screen or component.
disable-model-invocation: true
---

# Steer UI

Apply a named, surgical design refinement to an existing screen or component without rewriting unrelated pages, changing data contracts, or losing established visual memory.

## Process

1. **Pin the Steer Move and exact target.** Read [STEER-MOVES.md](STEER-MOVES.md) to match the user's request (`bolder`, `quieter`, `distill`, `polish`, `harden`, `clarify`, `adapt`, `delight`, or `overdrive`) and verify which specific file, route, or component is in scope.
2. **Inspect the current surface first.** Read `docs/design/design-system.md`, `docs/design/brand.md` (if present), and the target implementation before making edits. If visual tooling is available, capture a quick baseline view first.
3. **Activate only the relevant foundations.** Select the subset needed for this move:
   - Aesthetic or layout moves (`bolder`, `quieter`, `distill`, `clarify`):
     Call the Skill tool twice, for "visual-taste" and "design-systems".
   - Accessibility, responsive, and finish moves (`polish`, `harden`, `adapt`):
     Call the Skill tool twice, for "web-interface-guidelines" and "visual-verification".
   - Motion or expressive craft moves (`delight`, `overdrive`):
     Call the Skill tool separately for "motion-craft", "visual-taste", and "visual-verification".
   - Note: For any move that modifies rendered UI, also run `visual-verification` before concluding.
4. **Execute strictly inside target bounds.** Keep changes focused, preserve existing working behavior and component interfaces, and snap any new styling to existing design tokens.
5. **Verify the delta.** Inspect the updated render across desktop and mobile viewports and confirm the intended improvement landed without side effects.

## Done When

The named steer move is clearly visible on the target surface, existing behavior remains intact, unrelated files are untouched, and rendered verification passes.
