---
name: brand-kit
description: Build a cohesive brand identity kit with semantic color tokens, typography pairing, voice rules, and an HTML Brand Board.
disable-model-invocation: true
---

# Brand Kit

Create or extract an unmistakable brand identity grounded in the product's world, documented in `docs/design/brand.md`, wired into semantic tokens, and previewed in a live HTML Brand Board.

If `docs/design/` is uninitialized in a multi-screen repository, tell the user to run `/setup-ultimate-designer` first (unless the user explicitly wants an isolated standalone brand kit).

## Process

1. **Activate foundations.** Call the Skill tool separately for "design-grilling", "design-language", and "visual-taste".
2. **Gather starting context.** Read `docs/design/product.md`, existing logos, assets, CSS tokens, and `DESIGN-GLOSSARY.md`. Never guess domain facts that already exist in files; inspect with a subagent carrying a **fresh context window** if the asset tree is large.
3. **Grill missing brand axes in frontier rounds**:
   - Brand posture and competitive contrast (what existing competitors look like so this brand does not clone them)
   - Palette temperature, light/dark surface support, and 4 to 6 named color roles (canvas, surface, primary ink, muted ink, accent, danger/status) with verified contrast ratios
   - Display, body, and monospace font pairing with scale ratios
   - Voice and microcopy rules (three concrete before/after copy examples showing how this brand speaks vs. generic SaaS)
   - Imagery, iconography, and motion temperament
4. **Render an editorial Brand Board HTML artifact.** Read [BRAND-BOARD-HTML.md](BRAND-BOARD-HTML.md), write a self-contained HTML file to the OS temp directory (`$TMPDIR`, `/tmp`, or `%TEMP%`) named `brand-board-<timestamp>.html`, and open it for the user to inspect visually.
5. **Refine and commit decisions.** Once the user approves or adjusts the Brand Board, write `docs/design/brand.md`, update `docs/design/design-system.md` (and CSS token definitions if in a web repo) so colors, fonts, and radii match verbatim, and record any hard-to-reverse brand choice as a DDR.

## Done When

The user has visually approved the Brand Board, contrast ratios pass AA standards, and `docs/design/brand.md` plus `docs/design/design-system.md` stay completely aligned.
