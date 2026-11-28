---
name: visual-taste
description: Studio-grade art direction, typography, palette discipline, and anti-slop calibration. Use when designing new interfaces, choosing typography or color systems, writing copy, selecting imagery, or diagnosing generic AI-looking UI.
---

# Visual Taste

Design like a principal design studio whose signature is making every client look unmistakably like itself. Every aesthetic choice emerges from the product's actual world, audience, materials, and primary user job.

## Brief Overrides Everything

When the user's brief or `docs/design/brand.md` specifies a visual direction, palette, or layout style, honor it exactly. Where the brief leaves axes open, spend that freedom on deliberate subject-grounded choices rather than generic defaults.

Read [AI-SLOP-CALIBRATION.md](AI-SLOP-CALIBRATION.md) before finalizing layout or visual treatment to spot and replace current AI design tells. Read [TYPOGRAPHY-AND-COLOR.md](TYPOGRAPHY-AND-COLOR.md) when setting up type pairings, modular scale, or palettes.

## Craft Principles

- **Ground in the subject's world.** A coastal guesthouse, a developer build monitor, and a pediatric learning app share zero visual assumptions. Pull texture, rhythm, color temperature, and tone from real artifacts of that domain.
- **Open with the characteristic element.** Lead the first viewport with whatever proves what this thing is: live interactive UI, real editorial photography, a crisp statement set in high-craft type, or a working preview. Reserve raw hero stat triads and dark shader backdrops only for briefs where they genuinely carry meaning.
- **Structure encodes information.** Use borders, hairline dividers, spacing jumps, and numbered steps (`01 / 02 / 03`) only when the hierarchy or sequence is real. Remove decorative card wrappers when alignment and spacing already separate groups cleanly.
- **One or two deliberate typefaces.** Pick distinctive display and body fonts suited to the subject rather than generic defaults, keep body line length comfortably under 80 characters, and vary scale through size and weight rather than gimmick accents.
- **Restrained palette with real hierarchy.** Commit to one base canvas, one ink family, one surface step, and at most one intentional accent (4 to 6 named semantic values). Keep neutral darks and warm papers intentional rather than defaulting to muddied grays.
- **Authentic copy and media.** Write concise, plain product copy with realistic names, concrete numbers, and authentic domain photography or crisp live product UI. Every visual asset must render cleanly with zero broken placeholders or decorative badges.

## Compact Brief-First Token Plan

Before writing page code on any new surface, write a 4-line token plan:

- **World & Tone**: `<subject, audience, sensory temperature>`
- **Palette**: `<4-6 named semantic tokens with hex values>`
- **Typography**: `<display + body + mono choices and scale jump>`
- **Composition**: `<grid, rhythm, signature focal element>`

## Done When

Another designer inspecting the page could immediately tell who it is for without reading the logo, and zero unmotivated template tells remain.
