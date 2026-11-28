## What it does

`ask-designer` is the single map over all 20 skills in Ultimate Designer, matching your current design situation to the exact workflow or foundation that fits. Because most orchestration skills are user-invoked and carry zero background context load, this router lets you remember one command instead of twelve.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/ask-designer`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this whenever you are unsure which workflow to start with, when a session crosses a phase boundary, or when choosing between sibling tracks like `build-web-page` and `build-product-ui`.

## How the ecosystem splits

| Situation | Path to take |
| --- | --- |
| Setting up a repository for the first time | `setup-ultimate-designer` |
| Unclear user, task, or visual direction | `design-brief` -> `brand-kit` |
| Uncertain layout or competing structural ideas | `explore-variants` |
| Marketing, launch, or editorial site | `build-web-page` |
| Dashboard, SaaS workspace, or internal tool | `build-product-ui` |
| iOS, Android, or Expo mobile interface | `build-mobile-app` |
| Launch film or seekable HTML motion video | `build-motion-video` |
| Implementing from a screenshot or Figma frame | `reference-to-ui` |
| Targeted surgical improvement on existing UI | `steer-ui` |
| Two-axis pre-ship critique or session retro | `design-review` |

## Common questions

**Does `ask-designer` launch other workflows directly?**
No. User-invoked workflows can only be fired by the human, so `ask-designer` tells you which command to run next and explains what phase boundary decision fits best.

**When should I clear context between workflows?**
Keep `design-brief` and `brand-kit` together in one sharp session, then clear or hand off once decisions are saved in `docs/design/` so implementation starts fresh without conversation bloat.

## It's working if

- You pick the right surface track immediately instead of blending marketing rules into an admin workspace.
- You know whether to continue, clear, spawn a subagent, or compact between phases.

## Where it fits

`ask-designer` is the top-level **router** for the entire kit, linking every node across the main flow (`design-brief` -> `brand-kit` -> `explore-variants` -> surface track -> `steer-ui` -> `design-review`), the `reference-to-ui` on-ramp, `setup-ultimate-designer`, and all eight foundations underneath.
