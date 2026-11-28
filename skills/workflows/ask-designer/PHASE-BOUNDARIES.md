# Phase Boundaries in Design Sessions

A **phase** is a distinct stage of design work: discovery grilling, brand exploration, variant prototyping, screen implementation, or final review. Make context decisions strictly at the boundary between two phases rather than mid-build.

## Five Moves at a Phase Boundary

Work top to bottom; the first **yes** wins.

| Order | Option | When It Wins |
| --- | --- | --- |
| 1 | **Continue** | The next phase directly consumes nuance from the brief or critique just finished, and the context window still sits inside its sharp reasoning zone. |
| 2 | **Clear context** | Previous exploration or rejected prototype variants are fully captured in `docs/design/` or a throwaway branch and nothing in raw chat helps the build ahead. |
| 3 | **Handoff note** | Work moves to a different agent harness, another directory, or a colleague, or spins off an isolated spike without derailing the active brief. |
| 4 | **Fresh subagent** | The task needs zero interactive human taste calls and runs independently with its own clean context window (parallel variant exploration, repo fact lookup, or two-axis design review). |
| 5 | **Compact with instructions** | The session stays in the same repo and harness, history matters, and context pressure requires summarizing what to preserve (e.g., preserve token plan and settled layout choices). |

## Why This Order Matters

Clearing too early loses the subtle reasoning behind why a layout or contrast choice won. Continuing past context bloat causes generic default drift to override your brief. Let durable artifacts (`docs/design/product.md`, `docs/design/brand.md`, `docs/design/design-system.md`, `DESIGN-GLOSSARY.md`) hold cross-session truth so fresh sessions stay sharp.
