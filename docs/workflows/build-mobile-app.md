## What it does

`build-mobile-app` designs and builds touch-first mobile interfaces across iOS (SwiftUI/UIKit), React Native / Expo (NativeWind or StyleSheet), and Android (Compose). It enforces native navigation stacks, safe areas, thumb-zone ergonomics, `>=44pt`/`48dp` hit targets, and UI-thread animations rather than shrinking web layouts onto phone frames.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/build-mobile-app`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this for native mobile or Expo apps; for responsive mobile breakpoints of a web application, use [build-web-page](./build-web-page.md), [build-product-ui](./build-product-ui.md), or `/steer-ui adapt`.

## Platform craft and verification shots

- **Native parity**: uses Apple HIG navigation, sheets, and Dynamic Type for SwiftUI, or Reanimated UI-thread worklets and `SafeAreaView` for React Native/Expo (plus optional Sleek screen workflows when `SLEEK_API_KEY` is configured).
- **Two capture modes**: checks both a phone-viewport **user shot** for fold balance and a full-height **review shot** for scrolling, sheets, and long localized strings.

## Common questions

**Does it require Sleek or a paid mobile tool?**
No. Sleek integration is completely optional; local SwiftUI, Expo, and Compose workflows run directly against your repository.

**Will it add Reanimated or NativeWind cleanly without clashing?**
Yes. It checks your existing styling and animation dependencies first and preserves your project's single convention.

## It's working if

- Primary actions sit comfortably in bottom thumb reach, interactive gestures run smoothly without dropping frames, and keyboard avoidance never hides active inputs.
- Both portrait phone framing and enlarged font accessibility sizes render cleanly without clipped text.

## Where it fits

`build-mobile-app` is the **mobile surface track**, sharing `design-systems`, `motion-craft`, and `visual-verification` with the rest of the kit. See [ask-designer](./ask-designer.md).
