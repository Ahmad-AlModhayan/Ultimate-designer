# ADR 0002: Cross-Harness Plugin and skills.sh Distribution

## Status

Accepted

## Context

Design teams work across Claude Code, Codex, Cursor, Gemini CLI, Windsurf, Copilot, and Antigravity. Plugin loaders expect explicit manifest lists or recursive directories, whereas bucketed repos separate promoted daily skills from drafts and retired skills.

## Decision

1. Keep promoted skills strictly inside two clean top-level buckets: `skills/workflows/` (user-invoked) and `skills/foundations/` (model-invoked).
2. Ship `.claude-plugin/plugin.json` listing all 20 promoted skill directories explicitly alongside `.claude-plugin/marketplace.json` for self-hosted plugin installation.
3. Ship `agents/openai.yaml` beside every promoted `SKILL.md` with matching `policy.allow_implicit_invocation` parity.
4. Keep bucket paths compatible with `npx skills@latest add` (`skills.sh`) and `gemini skills install --path`.
5. Validate manifest parity, frontmatter syntax, and invocation sync on every CI run via `npm run check`.

## Consequences

- Claude Code and Codex plugin users receive the exact promoted 20-skill bundle without `in-progress/` or `deprecated/` leaks.
- `skills.sh` and Gemini CLI users can install individual workflows or foundations cleanly.
- CI catches any drift between `skills/`, `.claude-plugin/plugin.json`, `agents/openai.yaml`, `docs/`, `README.md`, and `ask-designer`.
