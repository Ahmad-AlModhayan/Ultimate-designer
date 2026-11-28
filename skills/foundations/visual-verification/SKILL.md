---
name: visual-verification
description: Real rendered browser and device finish gate for UI changes. Use before declaring any UI built, redesigned, or fixed to inspect desktop and mobile viewports, exercise interactive states, catch overflow or broken assets, and report honest verification evidence.
---

# Visual Verification

Never declare a UI complete from reading JSX, HTML, or CSS alone. Render the actual page or screen, inspect it at real viewports, exercise its key states, fix observed defects, and report exactly what was checked.

Read [VIEWPORT-CHECKLIST.md](VIEWPORT-CHECKLIST.md) for the exact breakpoints, state probes, and DOM assertions to run.

## User Shot vs. Review Shot

Capture and judge two distinct framings:

- **User shot**: viewport-height capture (`1440x900` desktop and `390x844` mobile, or target phone frame) framed as a user experiences the screen on first load. Use this to judge first-impression hierarchy, fold balance, and whitespace, and to present results to the user.
- **Review shot**: full-height scrolling inspection plus captures of open overlays, error/empty states, dark mode, and edge-case content. Use this to catch cut-off footers, uneven edges, clipped rows, and contrast leaks.

## Execution Protocol

1. **Inspect live visual truth.** Start the dev server or open the built HTML/native simulator via available browser automation (Playwright, headless Chromium, Chrome DevTools, or native device simulator). When reusing an app route, authenticate or seed representative fixture data rather than inspecting an empty login wall.
2. **Probe real geometry and console health.** Check across `1440px`, `1024px`, `768px`, and `390px` (plus RTL or large font scaling when relevant):
   - Zero console errors, uncaught page errors, or hydration warnings
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`)
   - Every visible `<img>` decoded (`complete && naturalWidth > 0`) and every `<svg>` non-empty (`width > 0 && height > 0`)
   - Interactive controls respond cleanly: hover, `:focus-visible`, tab switches, form validation errors, modals/sheets opening and closing via keyboard `Escape`
3. **Fix before finishing.** When inspection catches misalignment, overflow, broken media, unreadable contrast, or awkward wrapping, fix the root cause and re-inspect the affected viewport before reporting done.
4. **Report honestly.** List the exact URLs/screens, viewports, and states you actually inspected. If headless browser or simulator tooling is missing or blocked in the environment, state that exact gap explicitly instead of implying visual sign-off.

## Done When

All target viewports and primary interactive states have been rendered and checked, every observed visual or console defect has been resolved, and the verification summary states only directly observed evidence.
