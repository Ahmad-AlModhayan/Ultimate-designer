# Design Glossary Format

Organize `DESIGN-GLOSSARY.md` into three short sections: a one-sentence product framing, **Language** (terms), and **Relationships**.

```markdown
# <Project Name> Design Glossary

<One-sentence description of the product, audience, and visual world.>

## Language

**<Canonical Term>**:
<One to three sentences defining the concept in sensory, structural, and user-task terms.>
_Avoid_: <fuzzy synonyms or overloaded words>

## Relationships

- <Canonical Term A> contains <Canonical Term B>
- <Canonical Term C> acts on <Canonical Term B>
```

## Rules

- Bold every defined term when referenced inside another term's definition so relationships stay visible.
- Keep implementation details (hex codes, Tailwind classes, React component names, file paths) out of `DESIGN-GLOSSARY.md`; those belong in `docs/design/design-system.md`.
- Record resolved ambiguities in a short `## Flagged Ambiguities` section only when two concepts previously collided.
