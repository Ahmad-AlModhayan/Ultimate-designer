---
name: build-web-page
description: Design and build distinctive marketing, launch, studio, and editorial web pages without AI templates.
disable-model-invocation: true
---

# Build Web Page

Design and ship distinctive marketing, launch, company, studio, hospitality, or editorial web pages grounded in the real subject matter. Not for dense authenticated SaaS dashboards or admin workspaces (use `/build-product-ui` for those).

## Process

1. **Activate foundations.** Call the Skill tool separately for "visual-taste", "motion-craft", "web-interface-guidelines", and "visual-verification".
2. **Read existing project context.** Check `docs/design/product.md`, `docs/design/brand.md`, `docs/design/stack.md`, `DESIGN-GLOSSARY.md`, and existing assets/components. Also read [ART-DIRECTION.md](ART-DIRECTION.md) for section pacing, visual authenticity, and copy rules.
3. **Commit a 4-line brief-first token plan.** Before coding, state the World & Tone, Palette (4 to 6 named semantic hex/OKLCH values), Typography pairing + measure, and Signature Hero Element. Confirm with the user only if direction is still open.
4. **Implement cleanly in the project's stack.**
   - Open the first viewport with one unmistakable subject-authentic visual or statement; keep the hero clean inside one viewport without a second section heading peeking up.
   - Maintain equal left and right content edges and deliberate vertical cadence (one primary section focus per screen height).
   - Write plain, specific copy grounded in real product claims and realistic names/places (no invented street numbers, VAT IDs, or real phone formats on demo pages).
   - Keep motion restrained: one orchestrated hero entrance on load, responsive hover micro-interactions (card lift, crisp image crop scale, button tactile feedback), and zero scattered scroll fade-ins on every block.
5. **Run the rendered Finish Gate.** Verify via `visual-verification` across `1440x900`, `1024x768`, `768x1024`, and `390x844`: zero horizontal overflow, zero broken images or empty SVGs, clean focus rings, legible contrast, and crisp visual balance. Fix every observed issue before reporting done.

## Done When

The web page reads unmistakably like this specific company or subject, contains zero unmotivated AI-template tells, passes `web-interface-guidelines`, and has been visually verified across desktop and mobile viewports.
