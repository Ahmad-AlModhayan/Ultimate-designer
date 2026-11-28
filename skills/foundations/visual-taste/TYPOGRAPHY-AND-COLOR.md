# Typography and Color Discipline

## Typography Rules

- **Deliberate pairing**: Use 1 versatile family across weights, or 2 families with clear structural contrast (e.g., geometric display + humanist sans, or expressive serif display + crisp sans body). Add a monospace face only when displaying code, timestamps, financial figures, or tabular IDs.
- **Measure & leading**: Constrain running prose to `55ch` to `75ch`. Give serifs slightly more line height (`1.55` to `1.65`) than compact sans UI labels (`1.3` to `1.45`). Tighten display headline tracking (`-0.02em` to `-0.035em`) and line-height (`0.98` to `1.12`).
- **Tabular numerals**: Apply `font-variant-numeric: tabular-nums` to KPIs, tables, pricing columns, countdowns, and aligned data lists.
- **Weight & contrast jump**: Create hierarchy via meaningful size jumps (at least `1.25x` between tiers) and deliberate weight contrast (`400` body vs. `600`/`700` headings) rather than tiny 1px tweaks.

## Color & Contrast Rules

- **Semantic naming over raw hues**: Name CSS tokens by job (`--canvas`, `--surface`, `--ink`, `--ink-muted`, `--accent`, `--border`) or domain world (`--paper`, `--graphite`, `--signal`) rather than raw `gray-700` or `blue-500`.
- **Intentional surface stepping**: Separate canvas, card/panel, and elevated popover layers with subtle luminance steps (`3%` to `6%` lightness difference) or crisp `1px` hairlines rather than muddy drop shadows.
- **No muted gray text on colored fills**: Never place low-opacity neutral gray text over saturated or tinted backgrounds; derive ink tokens from the background's own hue family and verify `>= 4.5:1` AA contrast for body text (`>= 3:1` for large text and UI boundaries).
- **Accent discipline**: Keep the primary accent strictly for primary actions, active states, and genuine emphasis (under 10% of screen area). Never scatter accent borders and gradients across passive containers.
