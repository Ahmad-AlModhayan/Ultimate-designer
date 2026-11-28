## What it does

`motion-craft` governs UI animation timing, physics curves, GPU compositor safety, frequency restraint, and a reverse-lookup motion glossary. It stops agents from picking slow `ease-in` entrances, animating layout properties (`width`/`height`/`top`), or adding repetitive animations that wear out frequent users.

## When to reach for it

- **Invocation mode.** Type `/motion-craft`, or the agent triggers it automatically when adding UI transitions, gestures, springs, keyframes, fixing frame drops, or removing noisy animations.
- **Trigger boundary.** Reach for this for interactive motion rules and vocabulary; for multi-scene timed launch videos or seekable camera tracks, invoke [build-motion-video](../workflows/build-motion-video.md).

## Frequency gate and physics defaults

| Motion type | Curve & duration | Restraint rule |
| --- | --- | --- |
| Popover / drawer enter | Strong `ease-out` (`150ms` to `280ms`) | Scale from `0.95` at trigger origin, never from `0` |
| Shared tab / pill glide | Smooth `ease-in-out` or fast spring | Skip motion on rapid keyboard tabbing |
| Gesture / bottom sheet | Interruptible UI-thread spring | Preserve release velocity; never trap mid-drag |
| Keyboard shortcut palette | `0ms` instant or ultra-subtle opacity | Zero slide/bounce on high-frequency commands |

## Common questions

**What does "frequency gate" mean?**
An animation you enjoy on first visit becomes friction when triggered fifty times an hour via keyboard shortcuts or table navigation. High-frequency actions stay immediate.

**How do I ask for a motion effect when I do not know its technical name?**
Describe what you see ("the bouncy origin scale from a button") and `motion-craft` maps it through its built-in reverse-lookup vocabulary (`origin-aware pop-in`, `warm tooltip group`, `velocity-gated snap-back`).

## It's working if

- Animations feel crisp, responsive to interruption, smooth at 60/120fps, and degrade cleanly under `prefers-reduced-motion: reduce`.

## Where it fits

`motion-craft` is a **foundation underneath**, powering [build-web-page](../workflows/build-web-page.md), [build-mobile-app](../workflows/build-mobile-app.md), [build-motion-video](../workflows/build-motion-video.md), and `delight`/`overdrive` moves in [steer-ui](../workflows/steer-ui.md). See [ask-designer](../workflows/ask-designer.md).
