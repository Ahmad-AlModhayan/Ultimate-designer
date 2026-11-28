## What it does

`steer-ui` applies one named surgical refinement (**steer move**) to a specific existing screen or component while keeping surrounding routes, data contracts, and visual system rules untouched. Naming the exact move replaces vague requests like "make it pop" with targeted execution and rendered verification.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/steer-ui`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this on targeted edits (`bolder pricing cards`, `polish checkout`, `harden settings`); when building a brand-new surface from zero or critiquing an entire app without changing code yet, use a build workflow or [design-review](./design-review.md).

## The nine Steer Moves

| Move | Effect |
| --- | --- |
| `bolder` | Strengthens scale contrast, focal hierarchy, and CTA clarity |
| `quieter` | Tones down competing borders, loud accents, and visual noise |
| `distill` | Strips redundant labels, chrome, and decorative wrappers |
| `polish` | Tightens alignment rails, optical centering, radii, and focus polish |
| `harden` | Adds loading, empty, error, long-text safety, and confirmation guards |
| `clarify` | Rewrites unclear jargon and labels into crisp domain copy |
| `adapt` | Fixes mobile/tablet collapse, touch targets, and narrow overflow |
| `delight` | Adds one responsive, frequency-safe tactile micro-interaction |
| `overdrive` | Introduces expressive shader, physics, or scroll choreography by request |

## Common questions

**Can I combine two moves on one screen?**
Yes, run them cleanly in sequence on the target (for example `distill` clutter first, then `polish` alignment) so each change is verified in isolation.

**Does `steer-ui` rewrite unrelated components?**
No. Scope stays strictly locked to the named target component or screen.

## It's working if

- The requested adjustment shows up clearly in the rendered before/after comparison while neighboring screens and business logic stay untouched.

## Where it fits

`steer-ui` is the **surgical iteration step** between any surface build workflow and [design-review](./design-review.md). See [ask-designer](./ask-designer.md).
