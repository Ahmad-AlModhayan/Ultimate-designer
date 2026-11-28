# Design Review HTML Report

Write a crisp, self-contained HTML report to the OS temp directory (`$TMPDIR`, `/tmp`, or `%TEMP%` on Windows) as `design-review-<timestamp>.html` so nothing pollutes the target repository. Open it for the user (`start` on Windows, `open` on macOS, `xdg-open` on Linux) and report the absolute path.

## Report Structure

- **Header**: Project/route title, review date, target scope, and two-axis scorecards (`Craft & Brief Fit` vs. `Guidelines, Tokens & Browser Gate`) shown side-by-side without combining them into one blended number.
- **Axis 1 Panel (Craft, Taste, and Brief Fit)**: Ranked `P0` to `P3` cards naming exact surface, observed issue, why it weakens hierarchy or brand voice, and concrete direction fix.
- **Axis 2 Panel (Guidelines, Tokens, and Browser Gate)**: Ranked `P0` to `P3` cards with monospaced `file:line` references, token/component mismatches, viewport test matrix (`1440`, `1024`, `768`, `390` pass/fail badges), and exact console/overflow findings.
- **Next Fix Order**: Top 3 highest-leverage repairs clearly called out at the bottom.

Style cleanly with Tailwind CDN or compact inline editorial CSS (`stone-50` canvas, crisp `1px` borders, semantic emerald/amber/red status badges, zero corporate dashboard clutter). Keep every finding terse and evidence-backed.
