## What it does

`build-web-page` designs and implements marketing sites, product launches, studio showcases, hospitality pages, and editorial web experiences grounded in the real subject matter. It strips away generic AI landing-page defaults by committing to a compact brief-first token plan, one-section-per-viewport rhythm, plain human copy, authentic imagery, and mandatory real-browser verification.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/build-web-page`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this for marketing, landing, brand, or editorial pages; for authenticated dashboards, settings panels, or dense operational tools, use [build-product-ui](./build-product-ui.md) instead.

## Subject-grounded craft

- **Brief-first token plan**: four concrete lines locking world tone, 4 to 6 palette colors, typeface scale, and hero centerpiece before writing markup.
- **Authentic medium rules**: real photography and warm editorial type for physical businesses; live UI captures, schematic visuals, and selective motion for developer or technical products.
- **Anti-slop discipline**: zero unrequested cream-and-terracotta defaults, fake numbered step badges, uppercase eyebrow clutter, or hype buzzwords.

## Common questions

**Will it work if I have not run `/brand-kit` yet?**
Yes. It reads `docs/design/brand.md` when present and builds a focused local token plan from your prompt when none exists.

**Does it verify mobile and tablet layouts automatically?**
Yes. Every build closes on real-browser inspection across `1440`, `1024`, `768`, and `390` viewports before completion.

## It's working if

- Someone looking at the page recognizes the exact business or product before reading the brand logo.
- The hero fills the first screen cleanly without overflow, broken images, or generic template chrome.

## Where it fits

`build-web-page` is the **marketing and editorial surface track**, pairing closely with [brand-kit](./brand-kit.md), [steer-ui](./steer-ui.md), and [design-review](./design-review.md). See [ask-designer](./ask-designer.md).
