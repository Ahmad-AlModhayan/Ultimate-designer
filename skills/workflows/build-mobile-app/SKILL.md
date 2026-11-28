---
name: build-mobile-app
description: Design and build touch-first mobile apps across iOS (SwiftUI), React Native/Expo, and Android with native ergonomics.
disable-model-invocation: true
---

# Build Mobile App

Design and implement touch-first, platform-respectful mobile interfaces for iOS (SwiftUI / UIKit), React Native / Expo (NativeWind / StyleSheet), or Android (Jetpack Compose). Respect native navigation paradigms, safe areas, thumb reach, and UI-thread motion.

## Process

1. **Activate foundations.** Call the Skill tool separately for "design-systems", "motion-craft", and "visual-verification".
2. **Detect target platform and read branch guidance.** Inspect project manifests (`app.json`, `package.json`, `Package.swift`, `*.xcodeproj`, `build.gradle*`) and `docs/design/` first:
   - For native iOS / SwiftUI or Apple HIG adherence, read [IOS-HIG.md](IOS-HIG.md).
   - For React Native / Expo (including NativeWind, StyleSheet, Reanimated gestures, and optional Sleek screen workflows), read [REACT-NATIVE.md](REACT-NATIVE.md).
3. **Design for touch ergonomics first.**
   - Place primary repetitive actions within natural bottom thumb reach; keep destructive or rare navigation actions clear of accidental tap zones.
   - Enforce `>= 44x44pt` (iOS) / `>= 48x48dp` (Android) hit targets, never relying on tiny icon bounds.
   - Honor system safe areas, dynamic keyboard avoidance, notch/island clearance, and Dynamic Type / font scaling (`<= 16px` floor on editable inputs to prevent zoom/clipping).
   - Keep list scrolling and sheet gestures completely off the JS thread using native primitives or Reanimated worklets, paired with subtle system haptics only on real physical state commits (toggle, snap detent, confirmation).
4. **Verify on real phone viewport or simulator.** Use `visual-verification` to capture and inspect both a **user shot** (exact phone viewport height showing fold balance) and a **review shot** (full vertical scroll, open sheets, empty/error states, and dark appearance). Verify zero clipped labels at narrow widths (`375px` to `390px`) and large text sizes.

## Done When

Every screen respects platform navigation conventions, hits touch target and safe-area guarantees, handles offline/loading/error/keyboard states gracefully, and passes simulator or mobile-viewport verification.
