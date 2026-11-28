---
name: motion-craft
description: Purposeful UI animation physics, easing selection, choreography, GPU performance, and restraint. Use when adding transitions, gestures, springs, keyframes, removing unnecessary animations, debugging dropped frames, or translating vague motion descriptions into exact terms.
---

# Motion Craft

Great motion is invisible until you miss it: it clarifies spatial cause, confirms intent, and responds instantly to interruption. Poor motion slows down repeat users, stalls keyboard interactions, and drops frames.

Read [PERFORMANCE-AND-PHYSICS.md](PERFORMANCE-AND-PHYSICS.md) for curves, durations, GPU rules, and React/native patterns. Read [MOTION-VOCABULARY.md](MOTION-VOCABULARY.md) when mapping a user's plain-English description ("the bouncy popover thing") to the exact technical effect and parameters.

## Core Laws

1. **Choose curves by physics, never default `ease`.**
   - Entering or exiting elements: strong `ease-out` (fast immediate response, gentle settle; `cubic-bezier(0.22, 1, 0.36, 1)` or spring). Never `ease-in` on UI entrances, which feels sluggish at tap time.
   - Moving or morphing while staying on screen: smooth `ease-in-out` (`cubic-bezier(0.45, 0, 0.55, 1)`).
   - Direct manipulation, drags, sheets, drawers: interruptible springs so mid-gesture reversals preserve velocity.
   - Hover color or opacity nudges: crisp `ease` (`120ms` to `180ms`).
2. **Enforce the frequency gate.** Animations felt once on onboarding or hero load feel delightful; the exact same animation felt 50 times a day feels broken. Remove motion entirely on:
   - Keyboard shortcut commands (command palettes, quick switchers, tab cycling)
   - High-frequency list arrow navigation and bulk multi-select
   - Subsequent tooltip moves within an open tooltip group (`skipDelayDuration`)
   - Unrequested scroll fade-ins on every content block down a page
3. **Animate compositor properties only.** Stick to `transform`, `opacity`, `clip-path`, and compositor-safe filters. Never transition `width`, `height`, `top`, `left`, `margin`, or `padding` on interactive hot paths.
4. **Orchestrate one focal moment.** On initial page load, run one deliberate entrance sequence or stagger (`20ms` to `40ms` per item, capped total spread under `240ms`) rather than ten independent competing fades.
5. **Respect reduced motion everywhere.** Honor `prefers-reduced-motion: reduce`: replace spatial travel with subtle opacity crossfades or instant state flips, while preserving functional feedback.

## Done When

Every animation serves spatial continuity or direct user feedback, stays under `300ms` for standard UI transitions (under `180ms` for micro-interactions), runs smoothly on compositor properties, passes the frequency gate, and honors reduced-motion preferences.
