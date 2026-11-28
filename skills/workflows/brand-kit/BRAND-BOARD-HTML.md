# Brand Board HTML Template

Write a single self-contained HTML file to the OS temp directory (`brand-board-<timestamp>.html`) so zero scratch files pollute the repo. Use Google Fonts or local font links where available, inline CSS tokens using the exact proposed values, and present the brand cleanly without corporate dashboard clutter.

## Required Sections

1. **Identity Header**: Brand name, one-line positioning statement, sensory keywords, and light/dark mode toggle button right in the header so contrast is testable live.
2. **Palette Swatches**: Large swatches showing token name, hex/OKLCH value, intended role, and verified WCAG contrast ratio badge against paired text.
3. **Typography Specimen**: Real domain headline at display scale, subheading, `60ch` body paragraph, tabular numeral sample, and small UI caption/metadata row.
4. **Live Component Sample**: Real primary/secondary buttons, input with label and validation state, surface card vs. hairline border comparison, and semantic alert banner rendered using the exact brand tokens.
5. **Voice and Copy Contrast**: Three short side-by-side pairs (`Generic Copy` vs. `This Brand`) covering a hero headline, an empty state, and a confirmation button.

Open the file in the user's default browser (`start` on Windows, `open` on macOS, `xdg-open` on Linux) and report its absolute path.
