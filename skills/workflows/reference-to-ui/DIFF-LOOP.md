# Reference Render Diff Loop

Never assume a single pass matches a visual reference. Run concrete comparison rounds:

1. **Match Viewport Framing**: Capture your rendered page at the same aspect ratio and width as the source reference (plus `390x844` mobile to confirm clean responsive collapse).
2. **Audit Six Structural Axes Side-by-Side**:
   - Outer margins and alignment rails (left/right edges line up identically)
   - Typographic weight, tracking, line height, and size jump ratios
   - Vertical whitespace and padding ratios inside containers
   - Surface contrast, border weight, and corner radius nesting
   - Icon scale, stroke weight consistency, and media aspect ratios
   - Interactive states (active tabs, selected chips, subtle hover/focus polish)
3. **Patch Only Concrete Deltas**: List specific measured differences (e.g., "header height 64px vs. 48px target; card gap too wide at 24px vs. 16px") and patch them without altering unrelated files.
4. **Re-render and Confirm**: Re-capture after the fix pass and stop once proportions, density, and hierarchy align cleanly without visual defects.
