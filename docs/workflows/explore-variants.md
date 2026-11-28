## What it does

`explore-variants` spins up parallel fresh-context subagents to design 3 to 5 genuinely different structural UI variations and mounts them behind a live `?variant=` switcher right inside your running application. Its defining rule is structural disagreement: three recolored card grids fail the bar, while variants that disagree on hierarchy, layout, and primary affordance let you pick visually in seconds.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/explore-variants`; the agent will not reach for it on its own.
- **Trigger boundary.** Reach for this when you cannot decide how a screen or flow should be structured; if the layout is settled and you just want to ship it cleanly, jump straight to [build-web-page](./build-web-page.md) or [build-product-ui](./build-product-ui.md).

## Design It Twice inside the real app

| Shape | When used | Where it renders |
| --- | --- | --- |
| Existing page (preferred) | Host route already exists | Real route + real header/sidebar/data via `?variant=A` |
| Throwaway route (fallback) | Brand-new top-level surface | Temporary `/prototype/<name>` route or static HTML board |

You flip variants with `←` and `→` keys or the bottom floating pill, pick one winner or combine ideas ("header from B with table from C"), archive the prototype branch, and merge only clean production code into `main`.

## Common questions

**Why mount prototypes inside the real host page instead of a blank demo?**
A screen tested in isolation looks fine even when real navigation bars, auth data, and sidebar density break it.

**Do prototype variants stay in `main`?**
No. Losing variants and the switcher are preserved on a throwaway `prototype/<name>` branch as a primary source while `main` keeps only the clean production winner.

## It's working if

- You can switch between three structurally different layouts in your browser within seconds.
- Feedback becomes concrete ("take the split drawer from B and the compact table from A") instead of abstract guessing.

## Where it fits

`explore-variants` is the **divergent prototype step** bridging [design-brief](./design-brief.md) and production surface builds ([build-web-page](./build-web-page.md), [build-product-ui](./build-product-ui.md)). See [ask-designer](./ask-designer.md).
