# Ultimate Designer Repository Rules

Skills live in bucket folders under `skills/`:

- `workflows/`: user-invoked orchestrators for discrete design tasks (12 promoted skills)
- `foundations/`: model-invoked craft disciplines, design vocabularies, and finish gates (8 promoted skills)
- `in-progress/`: experimental drafts excluded from the plugin manifest, root `README.md`, and `docs/`
- `deprecated/`: retired skills excluded everywhere

Every skill in `workflows/` or `foundations/` (the **promoted** buckets) must appear in:

1. Root `README.md`, linking its skill name to `SKILL.md`
2. Its bucket `README.md` (`skills/workflows/README.md` or `skills/foundations/README.md`)
3. `.claude-plugin/plugin.json`'s `skills` array
4. Its human-facing docs page at `docs/<bucket>/<skill-name>.md` (created and maintained per `.agents/writing-docs.md`)
5. The router map inside `skills/workflows/ask-designer/SKILL.md`

## Invocation & Composition Invariants

- Every `SKILL.md` in `workflows/` is **user-invoked**: set `disable-model-invocation: true` in frontmatter and `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. Write a one-line human-facing `description` without trigger lists.
- Every `SKILL.md` in `foundations/` is **model-invoked**: omit `disable-model-invocation` and omit `policy` from `agents/openai.yaml`. Write a model-facing `description` naming distinct trigger branches.
- Follow `.agents/invocation.md` for Skill tool dependencies: workflows may invoke model-invoked foundations via `Call the Skill tool with "<name>"`, never another user-invoked workflow, and never link across skill folders with `../`.
- Explicit pointers to `/setup-ultimate-designer` belong only on hard-dependency workflows per `.agents/adr/0001-explicit-setup-pointer-only-for-hard-dependencies.md`.

## Subagent & Prose Rules

- Every skill that dispatches a subagent must state explicitly to start it with a **fresh context window** so parent conversation bias never leaks into exploration or review.
- Zero em-dashes (`\u2014`) anywhere in any `.md` file (`SKILL.md`, `docs/`, `README.md`, ADRs, or reference files). Rewrite with commas, colons, periods, parentheses, or conjunctions.
- Keep install blocks synced with `.agents/install-block.md`.
- Run `npm run check` after every change and before finishing any edit.
