# Single-Pass Generation Without Verification

Any change that allows UI workflows (`build-web-page`, `build-product-ui`, `build-mobile-app`, `reference-to-ui`, `steer-ui`) to skip real rendered verification or invent visual sign-off from reading JSX/CSS source is out of scope.

## Why This Is Out of Scope

Code reading misses broken images, horizontal overflow, clipped text, low contrast, focus traps, and missing async states. Every UI build and refinement workflow closes on `visual-verification` (or reports explicit environment blockers transparently when headless rendering is unavailable).
