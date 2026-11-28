## What it does

`build-motion-video` creates deterministic, seekable HTML/CSS/JS motion films, product launch videos, and changelog animations built around continuous camera grammar. Instead of independent slides wobbling between cuts, it authors a vector ledger so every scene transition carries matched axis, direction, and mid-motion momentum.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/build-motion-video`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this when creating scripted motion videos or HyperFrames MP4 projects; for interactive CSS/React UI transitions inside an app, use [steer-ui](./steer-ui.md) (`delight` or `overdrive`) or the `motion-craft` foundation directly.

## The Vector Law and deterministic seams

| Law | What it prevents |
| --- | --- |
| Matched axis and Z scale sign | Jarring camera reversals across cuts |
| Mirrored entry/exit eases | Dead velocity pauses at scene seams |
| Dominant film current | Aimless scattered camera direction |
| Pre-climax stillness (no idle wobble) | Nervous floating loops that dilute impact |

Every composition runs deterministically via timeline seeking (`seek(t)`) and passes a frame-level seam audit preventing white-flash gaps, clipped captions, or unloaded web fonts.

## Common questions

**Do I need HyperFrames or React to use this?**
No. It works natively with pure HTML, CSS, and JS/GSAP timelines, and also pairs seamlessly with the `hyperframes` CLI for MP4 rendering when installed.

**Why ban subtle idle floating on text and cards?**
Constant micro-wobble blurs focus and steals punch from intentional action beats and stillness-before-climax reveals.

## It's working if

- Seeking to any cut boundary (`t +/- 1 frame`) shows clean overlapping layers, matched motion direction, and zero background flashes.
- The entire video reads as one continuous camera track rather than a slide deck.

## Where it fits

`build-motion-video` is the **motion film surface track**, applying `motion-craft` and `visual-taste` to timed video narratives. See [ask-designer](./ask-designer.md).
