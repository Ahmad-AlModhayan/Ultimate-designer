# Motion Seam Audit Checklist

Run this audit across every scene boundary before rendering final video output:

1. **Vector Continuity**: Confirm every cut between Scene N exit and Scene N+1 entry matches axis, direction sign, and curve momentum in your beat ledger.
2. **Zero White-Flash Guard**: Verify scene wrappers overlap cleanly (`0` gap frames) with matched canvas background behind active layers so no background flash bleeds through mid-cut.
3. **Timeline Determinism**: Seek programmatically to `0%`, `25%`, `50%`, `75%`, and `100%` (plus exact cut timestamps +/- 1 frame) to verify identical reproducible visuals without `requestAnimationFrame` drift.
4. **Caption and Safe-Zone Margins**: Keep titles and captions inside safe padding (`>= 8%` inset on 16:9 or mobile 9:16 social frames) so platform chrome never clips bottom text.
5. **Font & Asset Preload**: Wait for `document.fonts.ready` and media decode (`video`/`img` ready states) before frame capture or MP4 render begins.
