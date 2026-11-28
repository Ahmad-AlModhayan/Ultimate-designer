# Writing Human Docs Pages

Every promoted skill in `workflows/` and `foundations/` has one human-facing documentation page at `docs/<bucket>/<skill-name>.md`.

Human docs are not copies of `SKILL.md`. Their job is to minimize cognitive load so a designer or engineer knows when to reach for a skill, what artifact or outcome it guarantees, and where it sits in the workflow.

## Rules

- Do not include a top-level `# Title` (H1) heading.
- Do not include install commands (install instructions live centrally in `.agents/install-block.md` and root `README.md`).
- Keep zero em-dashes across every line.
- Put multi-way branches into a concise list or short table rather than burying them in prose paragraphs.
- Keep `## It's working if` criteria observable from outside the skill without opening `SKILL.md`.

## Required Frame & Order

```markdown
## What it does

One or two plain paragraphs leading with the skill's core job and its defining constraint (the single rule that makes it behave differently from a generic prompt).

## When to reach for it

- **Invocation mode.** State whether the human invokes `/<name>` or whether the agent also triggers it autonomously.
- **Trigger boundary.** State when to use it and which sibling skill to pick instead for adjacent needs.

## Prerequisites

Include only when the skill expects project setup, docs files, or optional external tools; omit otherwise.

## <Free-form substance section(s)>

One or two short sections surfacing the skill's leading words, main artifact, or key anti-pattern it eliminates.

## Common questions

Two to four real questions in **bold** with concise, honest answers beneath.

## It's working if

Three to five observable checks visible in the design output or session behavior.

## Where it fits

Role in the ecosystem (Main flow, Surface track, On-ramp, Foundation underneath, or Setup gateway), key neighbors, and a pointer to [ask-designer](./ask-designer.md) (or `../workflows/ask-designer.md` from `docs/foundations/`).
```
