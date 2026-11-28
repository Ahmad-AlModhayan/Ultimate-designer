# iOS Human Interface Guidelines Craft

- **Clarity, Deference, Depth**: Keep chrome lighter than content; reserve rich translucent materials (`ultraThinMaterial`, liquid glass bars on modern iOS) strictly for floating navigation bars, sheets, and controls above scrolling content, never stacked card-on-card inside scrollable bodies.
- **Navigation Discipline**: Use native `NavigationStack`, system tab bars (`<= 5` top-level tabs), large titles that collapse cleanly on scroll, and standard `sheet` / `presentationDetents` rather than inventing non-standard web hamburger drawers.
- **Typography & Dynamic Type**: Prefer SF Pro / SF Rounded / SF Mono semantic styles (`largeTitle`, `title2`, `headline`, `body`, `callout`, `caption`) so Accessibility font scaling works automatically without hard-coded fixed-height containers truncating wrapped lines.
- **Fluid Motion & Interruptibility**: Every modal presentation, swipe-back pop, and sheet drag stays continuously interruptible and tracks pointer velocity cleanly on release.
- **Haptic Alignment**: Pair meaningful threshold crossings (detent snap, pull-to-refresh latch, payment/save confirmation) with light/medium/success `UIImpactFeedbackGenerator` / `UINotificationFeedbackGenerator`; never trigger haptics on passive scroll ticks.
