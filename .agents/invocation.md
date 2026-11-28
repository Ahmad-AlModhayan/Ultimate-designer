# Model-Invoked vs. User-Invoked Skills

Every `SKILL.md` in `Ultimate-designer` sits on one side of a single split axis: **invocation** (who can reach it).

- **Workflows (`skills/workflows/`, User-invoked)**: reachable **only by the human typing `/<skill-name>`**. Set `disable-model-invocation: true` in `SKILL.md` frontmatter and `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. Write a concise one-line human-facing `description` with no trigger lists. Zero context load until explicitly invoked.
- **Foundations (`skills/foundations/`, Model-invoked)**: reachable by **model or user**. Omit `disable-model-invocation` from `SKILL.md` and omit the `policy` block from `agents/openai.yaml`. Write a model-facing `description` listing the distinct trigger branches so autonomous invocation fires reliably.

Every promoted skill carries an `agents/openai.yaml` alongside `SKILL.md` with `interface.display_name` and `interface.short_description`. Keep `SKILL.md` and `agents/openai.yaml` synchronized on invocation mode.

## Dependencies Between Skills

- Express operative dependencies as explicit Skill tool calls targeting **foundations only**:
  - `Call the Skill tool with "visual-taste".`
  - `Call the Skill tool twice, for "design-grilling" and "design-language".`
  - When a workflow needs three or more foundations, list explicit separate calls: `Call the Skill tool separately for "design-systems", "component-craft", "web-interface-guidelines", and "visual-verification".`
- Never link across skill folders using relative `../other-skill/FILE.md` paths.
- Never call a user-invoked workflow from another skill. When a precondition requires a user-invoked workflow (such as `/setup-ultimate-designer`), address the human: `"tell the user to run /setup-ultimate-designer"`.
- Shared reference docs belong inside the foundation skill that owns the discipline, or in a plain doc under `.agents/` if shared only by workflows that do not share a foundation.
