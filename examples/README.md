# Ultimate Designer Showcases

Runnable, zero-dependency HTML showcases built to demonstrate the craft output of Ultimate Designer workflows and foundations. Open [index.html](./index.html) directly in a browser or launch any track individually.

| Showcase | Skills Demonstrated | Entry File |
| --- | --- | --- |
| **Before: Generic AI Slop Baseline** | Unsteered prompt failure modes | [without-ultimate-designer.html](./before-after/without-ultimate-designer.html) |
| **After: Sora Acoustic Lab** | `build-web-page`, `visual-taste` | [with-ultimate-designer.html](./before-after/with-ultimate-designer.html) |
| **Kestrel Precision Instruments** | `build-web-page`, `brand-kit`, `motion-craft` | [web-page/index.html](./web-page/index.html) |
| **Meridian Canary Console** | `build-product-ui`, `design-systems`, `component-craft` | [product-ui/index.html](./product-ui/index.html) |
| **Cadence Mobile App Suite** | `build-mobile-app`, `motion-craft` | [mobile-app/index.html](./mobile-app/index.html) |
| **Seekable Launch Film** | `build-motion-video`, `motion-craft` | [motion-video/index.html](./motion-video/index.html) |
| **Two-Axis Design Review Report** | `design-review`, `web-interface-guidelines`, `visual-verification` | [design-review/index.html](./design-review/index.html) |

## Regenerating High-DPI Screenshots

```bash
python scripts/capture-showcases.py
```

The capture script uses headless Chromium via Playwright at `2x` pixel scale and verifies zero horizontal overflow, zero console errors, zero broken images, and non-empty SVGs on every page before saving PNGs to `../assets/showcase/`.
