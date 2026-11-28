# Web Interface Guidelines Checklist

## 1. Accessibility and Semantics
- Use native elements for their job: `<button type="button">` for actions, `<a href>` (or router `<Link>`) for navigation, never `<div onClick>` or `<span role="button">`.
- Supply descriptive `aria-label` on every icon-only button and link.
- Keep one logical heading hierarchy (`<h1>` through `<h6>`) without skipping levels just for font size.
- Pair every form control with a visible `<label htmlFor>` (or `aria-labelledby`), link error text via `aria-describedby`, and set `aria-invalid` on errored fields.
- Ensure every `<img>` has meaningful `alt` (or `alt=""` for purely decorative images) plus explicit `width` and `height` (or `aspect-*`) to avoid layout shift.
- Ensure keyboard completeness: `Tab` order follows visual reading flow, focus indicators use crisp `:focus-visible` rings (never `outline: none` without replacement), dialogs/drawers trap focus while open and restore focus on close, `Escape` dismisses overlays.
- Verify contrast meets WCAG AA (`>= 4.5:1` for normal text, `>= 3:1` for large text, icons, and focus borders) across light and dark modes.

## 2. Forms and Destructive Safety
- Set appropriate `type` (`email`, `tel`, `url`, `search`, `number`), `inputMode`, and standard `autoComplete` tokens so password managers and autofill work seamlessly.
- Never disable paste on password, OTP, or verification fields.
- Keep submit buttons enabled until invalidation or active submission; during async submit, disable re-submission and show loading feedback inside the control.
- Warn before losing unsaved form changes on accidental navigation, and gate destructive actions behind confirmation dialogs or explicit undo toasts.
- Keep validation errors concise and located next to the offending field; focus the first invalid field on failed submit.

## 3. Layout, Responsive Overflow, and Touch
- Enforce zero horizontal page overflow (`scrollWidth <= innerWidth`) across `390px`, `768px`, `1024px`, and `1440px`.
- Give shrinking flex/grid children `min-w-0` alongside `truncate` or word-wrapping (`break-words`) so long user names, URLs, and localized strings never blow out cards or toolbars.
- Size interactive touch targets to at least `44x44px` on touch devices (or expand hit area cleanly via pseudo-elements without enlarging visual chrome).
- Apply `scroll-margin-top` to anchor targets so sticky headers do not cover jumped headings.
- Apply `overscroll-behavior: contain` inside scrollable drawers, sheets, and modals so background pages do not scroll unexpectedly.
- Support fluid responsive layouts using modern CSS (`flex`, `grid`, `clamp()`, logical properties `ms-*`/`me-*`/`ps-*`/`pe-*`) rather than fragile fixed pixel assumptions.

## 4. Typography and Micro-Craft
- Use `font-variant-numeric: tabular-nums` on financial values, metrics, timestamps, counters, and table columns.
- Apply `text-wrap: balance` (or `pretty`) on multi-line display headings to avoid awkward single-word orphans.
- Use proper punctuation: curly quotes where appropriate, real multiplication/minus signs (`×`, `-`), and non-breaking spaces inside short numeric unit pairs (`24 GB`, `100 ms`).
- Mark `loading="eager"` and high fetch priority on the primary hero visual; `loading="lazy"` on below-the-fold media.

## 5. Resilience, State, and Performance
- Render explicit loading skeletons/spinners (without layout jump), honest empty states with a clear next action, and recoverable error states with retry paths.
- Sync filter, tab, pagination, and search state into URL search params where shareability or back-button behavior matters.
- Avoid rendering unvirtualized lists past a couple hundred complex rows, and clean up timers, listeners, and observers on unmount.
- Avoid hydration mismatches (client-only dates/random values guarded cleanly) and dead links or broken local asset paths.
