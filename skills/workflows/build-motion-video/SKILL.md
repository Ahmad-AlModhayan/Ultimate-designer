---
name: build-motion-video
description: Create deterministic HTML/CSS/JS motion graphics, launch films, and changelog videos with seamless camera cuts.
disable-model-invocation: true
---

# Build Motion Video

Author programmable HTML/CSS/JS motion compositions (standalone seekable GSAP/CSS timelines or HyperFrames-ready MP4 projects) that read like one continuous camera film rather than disconnected slides wobbling in place.

## Process

1. **Activate foundations.** Call the Skill tool twice, for "motion-craft" and "visual-taste".
2. **Read brand truth and motion grammar.** Load `docs/design/brand.md`, `docs/design/product.md`, and [VECTOR-LAW.md](VECTOR-LAW.md) before writing timeline code.
3. **Author a beat sheet and vector ledger first.** Map every scene beat (`duration`, primary message, incoming vector, outgoing vector, carrier element, and climax stillness beats) so every cut preserves axis, direction, and mid-motion momentum.
4. **Build deterministic seekable timelines.**
   - Drive every frame deterministically from timeline progress (`seek(t)`) or GSAP master timelines rather than non-deterministic wall-clock timeouts or CSS hover states.
   - Keep text sparse (`<= 6` words per beat when fast-paced) so motion carries meaning and captions stay readable.
   - Enforce continuous purposeful movement or intentional **stillness-before-climax**; never add idle floating wobble between cuts.
   - If the project uses `hyperframes` CLI, wire the project layout, fonts, captions, and MP4 render pipeline cleanly without requiring React.
5. **Audit every seam and render.** Inspect transitions frame by frame against [SEAM-CHECKLIST.md](SEAM-CHECKLIST.md) for mirrored Z vectors, zero-velocity dead cuts, white-flash frames between scenes, and audio/caption alignment.

## Done When

Every scene transition preserves axis and momentum, zero idle wobble exists, text beats are punchy and legible, all assets preload cleanly, and [SEAM-CHECKLIST.md](SEAM-CHECKLIST.md) passes across the full timeline.
