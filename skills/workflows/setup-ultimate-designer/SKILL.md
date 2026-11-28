---
name: setup-ultimate-designer
description: "Configure this repository for Ultimate Designer: detect stack, tokens, component library, and verification tools, and seed docs/design/."
disable-model-invocation: true
---

# Setup Ultimate Designer

Inspect the repository's real frontend/mobile stack, confirm design configuration with the user, write thin navigation pointers into `CLAUDE.md` or `AGENTS.md`, and seed `docs/design/` files from templates.

## Process

### 1. Explore the Repository

Read actual files instead of guessing:

- `package.json`, `Cargo.toml`, `pubspec.yaml`, or Xcode/Android manifests to detect framework (`Next.js`, `Vite`, `Astro`, `Expo`, `SwiftUI`, `Kotlin Compose`, plain HTML) and package runner (`npm`, `pnpm`, `bun`, `yarn`)
- Styling and token setup: `tailwind.config.*`, CSS files with `@theme` or `:root` variables, `components.json` (`shadcn` base library, icon library, style preset)
- Existing UI primitives (`src/components/ui/`, `components/`, `packages/ui/`) and font/asset directories
- Existing `CLAUDE.md` or `AGENTS.md` at repo root (check for an existing `## Ultimate Designer` block)
- Existing `docs/design/`, `DESIGN.md`, `DESIGN-GLOSSARY.md`, and `docs/ddr/`
- Available verification and enhancer tools: Playwright / Chromium / browser runner, dev server scripts, Figma MCP, Uizze MCP, HyperFrames CLI

### 2. Confirm Section by Section

Summarize what you found vs. what is missing, then confirm three sections in order, leading each with a concrete recommended default:

1. **Section A: Design Stack and Finish Gate Runner.** Confirm detected framework, styling engine, component library, dev URL/start command, and which browser or device tool will run `visual-verification`.
2. **Section B: Product and Brand Baseline.** Confirm whether an existing `DESIGN.md` or brand spec already governs the project, or whether `docs/design/product.md` and `docs/design/brand.md` should be initialized as living briefs.
3. **Section C: Design System Memory and Glossary.** Recommend single-context `docs/design/design-system.md` + `DESIGN-GLOSSARY.md` + `docs/ddr/` (or per-package folders only in genuinely large multi-app monorepos).

### 3. Preview Before Writing

Show the user a compact draft of:

- The `## Ultimate Designer` block to insert or update in `CLAUDE.md` or `AGENTS.md`
- The seeded files under `docs/design/` (`stack.md`, `product.md`, `design-system.md`, and `brand.md` if brand info exists)

Allow edits before touching disk.

### 4. Write Configuration Files

Pick the steering file:

- If `CLAUDE.md` exists, update it in place.
- Else if `AGENTS.md` exists, update it in place.
- If neither exists, ask the user which filename they prefer (`AGENTS.md` or `CLAUDE.md`); never silently create both.

Insert or update the `## Ultimate Designer` block in place without overwriting surrounding repo instructions:

```markdown
## Ultimate Designer

- **Design Stack & Finish Gate**: See `docs/design/stack.md`.
- **Product Brief**: See `docs/design/product.md`.
- **Design System Memory**: See `docs/design/design-system.md`.
- **Brand Identity**: See `docs/design/brand.md` (when present).
- **Design Glossary & DDRs**: See `DESIGN-GLOSSARY.md` and `docs/ddr/` (created lazily).
```

Seed `docs/design/stack.md`, `docs/design/product.md`, `docs/design/design-system.md`, and optionally `docs/design/brand.md` from the sibling templates:

- [stack-template.md](./stack-template.md)
- [product-template.md](./product-template.md)
- [design-system-template.md](./design-system-template.md)
- [brand-template.md](./brand-template.md)

### 5. Done

Report the written file paths, summarize which workflows now read them automatically (`/design-brief`, `/brand-kit`, `/build-product-ui`, `/design-review`), and note that the user can edit `docs/design/*.md` directly at any time.
