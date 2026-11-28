# Performance and Physics Guide

## Timing & Curve Reference

| Interaction | Duration | Curve |
| --- | --- | --- |
| Button / toggle press or hover color | `90ms` to `150ms` | `ease-out` |
| Dropdown / popover / tooltip enter | `150ms` to `200ms` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Dropdown / modal exit | `110ms` to `150ms` | `ease-out` (always slightly faster than enter) |
| Modal / drawer / sheet enter | `220ms` to `320ms` | `cubic-bezier(0.22, 1, 0.36, 1)` or tuned spring |
| Shared element glide / tab pill | `200ms` to `280ms` | `cubic-bezier(0.45, 0, 0.55, 1)` or fast spring (`stiffness: 420, damping: 34`) |

## Performance Guardrails

- **Origin-aware scaling**: Never animate dialogs or popovers from `scale(0)` (`0.94` to `1.0` reads crisp without feeling cartoonish).
- **Avoid animating `backdrop-filter` and large shadows**: Apply backdrop blur on a non-scaling layer or swap shadow opacity via a `::after` pseudo-element rather than re-rasterizing box shadows every frame.
- **Avoid `transition: all`**: List exact transitioned properties (`transition-property: transform, opacity`) so layout shifts never unexpectedly animate.
- **Keep React Native motion on the UI thread**: Drive gestures and scroll-linked effects with Reanimated worklets (`useSharedValue`, `useAnimatedStyle`, Gesture Handler) rather than React state or JS `Animated` loops.
- **Hardware promotion hygiene**: Do not scatter permanent `will-change: transform` across dozens of idle cards; apply sparingly only while active or on genuine continuous animations.
