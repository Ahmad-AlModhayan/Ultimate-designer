## What it does

`visual-verification` enforces a real rendered browser or device Finish Gate before any UI task can claim completion. Its defining rule is visual proof: inspect actual rendered viewports (`1440`, `1024`, `768`, `390`), test interactive and non-happy states, verify zero horizontal overflow or broken media, and report only directly observed evidence.

## When to reach for it

- **Invocation mode.** Type `/visual-verification`, or the agent triggers it automatically at the end of UI build, reference-translation, and review workflows.
- **Trigger boundary.** Reach for this for runtime visual checks across viewports and states; for static accessibility and HTML markup auditing, pair with [web-interface-guidelines](./web-interface-guidelines.md).

## User shot vs. review shot

- **User shot**: viewport-height first-impression capture (`1440x900` desktop and `390x844` mobile) checking fold hierarchy, above-the-fold clarity, and user presentation.
- **Review shot**: full-height inspection plus open menus/dialogs, error/empty states, dark mode, and long-copy boundaries used by the agent to catch cut-off edges and runtime glitches.

## Common questions

**What happens if Playwright or headless Chromium is unavailable in the environment?**
The foundation forbids guessing pass status from JSX or CSS; it reports the missing verification runner explicitly so you know what remained unchecked.

**Does it catch broken image URLs and console hydration errors?**
Yes. Standard probes verify `img.complete && naturalWidth > 0`, non-zero SVG bounding boxes, `scrollWidth <= innerWidth`, and clean runtime console logs.

## It's working if

- Horizontal mobile scrollbars, clipped flex titles, broken placeholder images, and unreadable dark-mode overlays get caught and fixed before you ever inspect the branch.

## Where it fits

`visual-verification` is the **Finish Gate foundation underneath**, closing [build-web-page](../workflows/build-web-page.md), [build-product-ui](../workflows/build-product-ui.md), [build-mobile-app](../workflows/build-mobile-app.md), [reference-to-ui](../workflows/reference-to-ui.md), [steer-ui](../workflows/steer-ui.md), and [design-review](../workflows/design-review.md). See [ask-designer](../workflows/ask-designer.md).
