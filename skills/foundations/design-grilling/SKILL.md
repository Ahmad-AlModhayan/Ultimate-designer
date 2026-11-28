---
name: design-grilling
description: Interview the user relentlessly about a design brief, brand direction, layout, or UX flow until every branch of the design tree is settled. Use when clarifying product intent, target user, visual direction, or resolving ambiguous design choices.
---

# Design Grilling

Interview the user until shared understanding is concrete enough to design without guessing. Map the open space as a **design tree**: every settled choice branches into the choices that depend on it.

## Frontier Rounds

Work the design tree in **rounds**. The **frontier** is every decision whose prerequisites are settled: questions you can ask right now without guessing upstream answers. Present the entire frontier in one numbered round, propose a concrete recommendation for each question, and wait for answers before advancing.

Format each round cleanly:

```markdown
❓ **Q1** - **<decision title>**: <concise question with trade-offs or options>

➡️ <recommended answer>

---

❓ **Q2** - **<decision title>**: <concise question with trade-offs or options>

➡️ <recommended answer>
```

Word each question so `"yes"` accepts your recommended answer. Never ask a question whose prerequisite is still unsettled in the current round; hold downstream branches for the next round.

## Facts vs. Decisions

- **Finding facts is your job.** When a frontier branch depends on existing tokens, routes, component libraries, assets, or prior briefs in the repo, dispatch a subagent with a **fresh context window** to inspect those files rather than asking the user. Do not block unrelated frontier questions on a running lookup; ask the ready frontier now and hold only the dependent branch until the subagent reports back.
- **Taste and product direction belong to the user.** Never silently assume the audience, emotional register, primary user verb, layout priority, or brand personality.
- **Stop when talking stops helping.** When a question is purely visual or interactive ("which layout feels calmer?" or "how does this state flow feel?"), pause grilling and recommend `/explore-variants` instead of arguing in prose.

## Done When

The frontier is empty, every material branch of the design tree is settled, nothing load-bearing is silently assumed, and the user confirms shared understanding.
