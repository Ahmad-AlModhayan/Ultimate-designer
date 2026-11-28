## What it does

`visual-taste` supplies studio-grade art direction, typography discipline, restrained color craft, and AI-slop calibration. Its defining rule is brief-first grounding: aesthetic freedom goes into domain-authentic choices derived from the subject's real world rather than safe, templated defaults.

## When to reach for it

- **Invocation mode.** Type `/visual-taste`, or the agent triggers it automatically when designing new screens, picking fonts or palettes, authoring copy, or spotting templated AI UI.
- **Trigger boundary.** Reach for this for aesthetics, art direction, and anti-slop discipline; for interactive code primitives (`shadcn/ui`) or cross-session spacing lock, combine with [component-craft](./component-craft.md) and [design-systems](./design-systems.md).

## Positive craft and slop calibration

Rather than applying one fixed visual look everywhere, `visual-taste` checks for unrequested AI defaults (unmotivated cream-plus-terracotta palettes, neon cyber glow on ordinary apps, uniform SaaS card grids, decorative `01 / 02 / 03` badges, uppercase eyebrow clutter, and hype buzzwords) and replaces them with real hierarchy, clean measure (`<80ch`), restrained 4 to 6 color palettes, and authentic media.

## Common questions

**What if my brief specifically asks for a dark technical aesthetic or warm serif editorial look?**
The brief always wins. Slop tells are flagged only when they show up unrequested as default filler regardless of subject matter.

**Does it write CSS tokens for me?**
On standalone pages it starts with a 4-line brief-first token plan; for persistent multi-screen apps, [design-systems](./design-systems.md) persists those tokens into `docs/design/design-system.md`.

## It's working if

- Visitors can guess the industry and product personality from layout rhythm, typography, and imagery alone.
- Zero generic placeholder copy, fake stat badges, or gratuitous card wrappers survive into the final screen.

## Where it fits

`visual-taste` is a **foundation underneath**, powering [brand-kit](../workflows/brand-kit.md), [explore-variants](../workflows/explore-variants.md), [build-web-page](../workflows/build-web-page.md), [steer-ui](../workflows/steer-ui.md), and Subagent A of [design-review](../workflows/design-review.md). See [ask-designer](../workflows/ask-designer.md).
