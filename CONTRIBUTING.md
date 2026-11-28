# Contributing

Read [`SCOPE.md`](./SCOPE.md) and [`.out-of-scope/`](./.out-of-scope/) before proposing changes.

## What Belongs Here

| Contribution | Where it goes |
| --- | --- |
| Bug or failure in an existing skill | Open an issue with the prompt, target stack, and observed visual failure |
| Sharpening a foundation rule or anti-slop tell | Describe the repeated agent default and the positive rule that fixes it |
| Adding or updating a skill | Must maintain parity across `SKILL.md`, `agents/openai.yaml`, `docs/`, `README.md`, `.claude-plugin/plugin.json`, and `ask-designer` |

## Validation

Every pull request must pass:

```bash
npm run check
```

Keep skill prompts concise, positive-prompted, free of em-dashes, and backed by concrete design craft rather than generic slogans.
