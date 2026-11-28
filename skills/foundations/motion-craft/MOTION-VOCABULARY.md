# Motion Vocabulary (Reverse-Lookup)

Translate plain-English descriptions into exact engineering terms and starting physics before writing code:

| Plain Description | Canonical Term | Implementation Pattern |
| --- | --- | --- |
| Popover or menu snapping in softly from its trigger | **Origin-aware pop-in** | `transform-origin` at trigger edge; scale `0.95 -> 1`, opacity `0 -> 1`, `160ms` `ease-out` |
| Bottom sheet overshooting slightly and catching cleanly on drag | **Interruptible spring sheet** | Spring physics carrying release pointer velocity into settle; rubber-band dampened past detent |
| List rows or cards appearing in crisp sequence | **Staggered waterfall** | Same `ease-out` curve per item, `24ms` to `35ms` offset, capped so last item finishes quickly |
| Pill background sliding smoothly from one active tab to the next | **Shared layout indicator** | Shared `layoutId` or measured `transform: translateX()` + `scaleX()`, `ease-in-out` or crisp critically damped spring |
| Element shrinking subtly while held down | **Tactile press detent** | `:active` scale `0.97` to `0.985`, `90ms` `ease-out`, immediate spring-back on release |
| Card or list item snapping cleanly back when released shy of dismiss threshold | **Velocity-gated snap-back** | Evaluate distance AND velocity (`vx`/`vy`) on pointer up; spring back cleanly if below threshold |
| Scrolling past content bounds on touch surfaces | **Rubber-banding** | Non-linear resistance formula `d / (1 + d * k)` beyond edge, released via spring |
| Tooltip opening immediately as pointer glides across toolbar icons | **Warm tooltip group** | Initial hover delay (`400ms`), zero delay (`0ms`) while switching siblings within `300ms` grace window |
| Subtle blur mask clearing during state transition | **Masked blur crossfade** | `opacity` + modest `blur(4px -> 0)` paired with short `6px` travel; avoid large `blur()` radii over complex layers |
| Elements waiting motionless right before a decisive camera or beat move | **Pre-climax stillness** | Hold intentional zero-motion beat right before high-impact transition so contrast sells the move |
