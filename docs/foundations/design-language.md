## What it does

`design-language` replaces vague aesthetic requests ("make it pop", "clean modern dashboard") with precise sensory, structural, and product terms recorded in `DESIGN-GLOSSARY.md`. It also captures hard-to-reverse aesthetic or UX trade-offs sparingly as Design Decision Records under `docs/ddr/`.

## When to reach for it

- **Invocation mode.** Type `/design-language`, or the agent triggers it automatically when defining design terminology, maintaining `DESIGN-GLOSSARY.md`, or documenting a DDR.
- **Trigger boundary.** Reach for this when naming surfaces, aligning copy tone, or resolving overloaded words; for CSS variables, spacing numbers, and component dimensions, use [design-systems](./design-systems.md).

## Shared vocabulary without implementation bloat

`DESIGN-GLOSSARY.md` defines concepts, relationships, and avoided synonyms without mixing in hex literals, Tailwind classes, or component paths. Files stay lazy: nothing gets created until a real term or irreversible trade-off settles.

## Common questions

**When does a decision earn a DDR under `docs/ddr/`?**
Only when all three apply: changing it later is costly, a future reader would wonder why it was chosen, and real alternatives were rejected.

**How does it help AI output stay concise?**
Naming a surface (`Ledger Row` or `Command Strip`) stops agents from reinventing a three-sentence explanation in every prompt.

## It's working if

- Ambiguous requests resolve into specific visual levers (contrast ratio, surface hairline, typographic scale) before code changes begin.
- Overloaded words ("workspace", "panel", "card") never carry two conflicting meanings.

## Where it fits

`design-language` is a **foundation underneath**, paired with [design-grilling](./design-grilling.md) inside [design-brief](../workflows/design-brief.md) and [brand-kit](../workflows/brand-kit.md). See [ask-designer](../workflows/ask-designer.md).
