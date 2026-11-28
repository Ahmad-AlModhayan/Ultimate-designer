# Viewport and Finish Gate Checklist

## Standard Breakpoint Matrix

| Viewport | Size | What to Check |
| --- | --- | --- |
| Desktop wide | `1440 x 900` | Hero fold framing, line measure (`<80ch`), equal left/right container edges, grid balance |
| Desktop compact | `1024 x 768` | Header navigation fit without wrapping or crowding, sidebar collapse threshold |
| Tablet | `768 x 1024` | 2-column / 1-column transitions, card padding symmetry, modal width bounds |
| Mobile | `390 x 844` | Zero horizontal scroll, `>=44px` touch targets, readable font sizes (`>=16px` inputs to prevent iOS zoom), stacked footer legibility |

## Automated Browser Probe Snippet (Playwright / Console)

Run against each rendered route to surface silent geometry and asset bugs fast:

```js
const report = await page.evaluate(() => {
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  const brokenImages = [...document.querySelectorAll("img")]
    .filter((img) => !img.complete || img.naturalWidth === 0)
    .map((img) => img.src);
  const emptySvgs = [...document.querySelectorAll("svg")]
    .filter((svg) => {
      const r = svg.getBoundingClientRect();
      return r.width === 0 || r.height === 0;
    }).length;
  return {
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    overflowX,
    brokenImages,
    emptySvgs,
  };
});
```

## State Inspection List

Verify at least these states visually before closing any feature:

1. **Initial populated view** in both light and dark themes (when supported).
2. **Interactive state**: open dropdown/popover/dialog, active tab, selected row.
3. **Boundary copy**: unusually long title/email/username confirming `truncate` or clean wrap without sibling clipping.
4. **Non-happy state**: loading indicator, empty state, and inline error message.
