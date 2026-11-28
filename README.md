<p align="center">
  <a href="https://github.com/Ahmad-AlModhayan/Ultimate-designer">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/wordmark-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/brand/wordmark-light.svg" />
      <img alt="Ultimate Designer" src="./assets/brand/wordmark-light.svg" width="440" />
    </picture>
  </a>
</p>

<p align="center">
  <strong>Design skills for real builders, not generic AI UI slop.</strong><br />
  12 user-invoked workflows and 8 model-invoked craft foundations, structured for zero context bloat and browser-verified delivery.
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-111315?style=flat" alt="MIT License" /></a>
  <a href="#reference"><img src="https://img.shields.io/badge/skills-20_(12_workflows_%2B_8_foundations)-C86D3B?style=flat" alt="20 Composable Skills" /></a>
  <a href="#installation-30-second-setup"><img src="https://img.shields.io/badge/agents-Claude_Code_%7C_Codex_%7C_Cursor_%7C_Gemini-1D3557?style=flat" alt="Cross-Harness Support" /></a>
</p>

---

## Before & After

Same prompt: *"Build the landing page for Sora Acoustic Lab, custom architectural timber acoustic panels for recording studios."*

| Without Ultimate Designer (Default AI Output) | With Ultimate Designer (`/build-web-page` + `visual-taste`) |
| :---: | :---: |
| <a href="./examples/before-after/without-ultimate-designer.html"><img src="./assets/showcase/before-after-slop.png" alt="Generic dark-purple AI landing page baseline with template SaaS cards" width="100%" /></a> | <a href="./examples/before-after/with-ultimate-designer.html"><img src="./assets/showcase/before-after-crafted.png" alt="Subject-grounded Sora Acoustic Lab page with warm cedar and hinoki palette and interactive acoustic curve" width="100%" /></a> |
| Generic dark purple radial glow, Inter font, ALL-CAPS eyebrow badge, trailing `->` arrows, nested 01/02/03 cards, hype copy. | Cedar-and-linen palette, Newsreader + Space Grotesk + JetBrains Mono, interactive timber baffle cross-section, real acoustic specs (`NRC 0.92`). |
| [Open runnable baseline](./examples/before-after/without-ultimate-designer.html) | [Open crafted showcase](./examples/before-after/with-ultimate-designer.html) |

---

## Built With Ultimate Designer

Every showcase below is a standalone, interactive HTML build living under [`examples/`](./examples/README.md) (open [`examples/index.html`](./examples/index.html) locally or click any preview).

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="./examples/web-page/index.html"><img src="./assets/showcase/web-page.png" alt="Kestrel Precision Instruments marketing landing page with interactive barometric dial" width="100%" /></a><br />
      <strong>Marketing &amp; Editorial Web</strong> (<code>/build-web-page</code> + <code>/brand-kit</code>)<br />
      Kestrel Precision Instruments: interactive SVG aneroid dial, <code>tabular-nums</code> readouts, and restrained alpine palette. <a href="./examples/web-page/index.html">View source</a>
    </td>
    <td width="50%" valign="top">
      <a href="./examples/product-ui/index.html"><img src="./assets/showcase/product-ui.png" alt="Meridian Release and Canary Command Console dashboard UI" width="100%" /></a><br />
      <strong>Operational Product UI</strong> (<code>/build-product-ui</code> + <code>design-systems</code>)<br />
      Meridian Canary Console: 1px hairline depth hierarchy, light/dark toggle, env filters, and live rollout inspector. <a href="./examples/product-ui/index.html">View source</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="./examples/mobile-app/index.html"><img src="./assets/showcase/mobile-app.png" alt="Cadence iOS mobile app screens showing trail log, topographic map, and readiness" width="100%" /></a><br />
      <strong>Native Mobile Suite</strong> (<code>/build-mobile-app</code> + <code>motion-craft</code>)<br />
      Cadence Trail App: Dynamic Type, safe areas, topographic contour map, bottom detent sheet, and 44pt+ thumb targets. <a href="./examples/mobile-app/index.html">View source</a>
    </td>
    <td width="50%" valign="top">
      <a href="./examples/motion-video/index.html"><img src="./assets/showcase/motion-video.png" alt="Deterministic seekable launch film studio player" width="100%" /></a><br />
      <strong>Seekable Motion Video</strong> (<code>/build-motion-video</code> + <code>VECTOR-LAW</code>)<br />
      Deterministic 60fps HTML film scrubber tracking Film Current, mirrored eases, and continuous carrier rules. <a href="./examples/motion-video/index.html">View source</a>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <a href="./examples/design-review/index.html"><img src="./assets/showcase/design-review.png" alt="Two-axis parallel design critique HTML report comparing Craft vs Guidelines" width="100%" /></a><br />
      <strong>Two-Axis Design Review &amp; Browser Finish Gate</strong> (<code>/design-review</code> + <code>visual-verification</code>)<br />
      Parallel fresh-context subagents auditing <strong>Craft &amp; Brief Fit</strong> separately from <strong>Guidelines, Tokens &amp; Browser Gate</strong> (<code>1440</code>, <code>1024</code>, <code>768</code>, <code>390</code>) so neither masks the other. <a href="./examples/design-review/index.html">View source</a>
    </td>
  </tr>
</table>

---

## Installation (30-Second Setup)

Pick **one** installation route per agent (installing both a plugin and `skills.sh` copies registers every skill twice).

### 1. Get the skills

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin marketplace add Ahmad-AlModhayan/Ultimate-designer
claude plugin install ultimate-designer@ultimate-designer
```

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add Ahmad-AlModhayan/Ultimate-designer
codex plugin add ultimate-designer@ultimate-designer
```

</details>

<details>
<summary><strong>Gemini CLI</strong> (manual updates)</summary>

```bash
gemini skills install https://github.com/Ahmad-AlModhayan/Ultimate-designer.git --path skills/workflows
gemini skills install https://github.com/Ahmad-AlModhayan/Ultimate-designer.git --path skills/foundations
```

Re-run both commands to update.

</details>

<details>
<summary><strong>Any other agent, or editable files</strong> (Cursor, Copilot, OpenCode, Windsurf, Amp, Devin)</summary>

```bash
npx skills@latest add Ahmad-AlModhayan/Ultimate-designer -a <agent>  # omit -a to choose interactively
```

Include `setup-ultimate-designer` and `ask-designer` when prompted. To update, run `npx skills@latest update`, and re-run `add` to pick up new skills.

</details>

<details>
<summary><strong>Local Development Symlinks</strong> (Maintainers)</summary>

Unix / macOS / Git Bash:

```bash
bash scripts/link-skills.sh
```

Windows PowerShell:

```powershell
pwsh -File scripts/link-skills.ps1
```

</details>

### 2. Run `/setup-ultimate-designer`

Run it once per repository. It detects your framework, CSS/Tailwind tokens, component primitives (`shadcn/ui`, Radix, Base UI), and verification tools, writes five lines of navigation pointers into `CLAUDE.md` or `AGENTS.md`, and seeds `docs/design/`.

### 3. Route any task with `/ask-designer`

Whenever you are unsure which workflow fits, invoke `/ask-designer` instead of memorizing all 20 skills.

---

## Why These Skills Exist

### #1: Generic AI UI Slop and Templated Defaults

Left without creative direction, coding agents converge on the same cliches: unrequested cream-and-terracotta landing pages, purple-to-blue dark hero gradients, nested SaaS card grids, decorative `01 / 02 / 03` labels, and Inter everywhere.

**The Fix**: [`visual-taste`](./skills/foundations/visual-taste/SKILL.md) grounds every aesthetic decision in the real subject, audience, and material world before a line of JSX is written, backed by [`explore-variants`](./skills/workflows/explore-variants/SKILL.md) to compare 3+ structurally distinct layouts live inside your real app.

### #2: Design Drift Across Sessions

Button heights drift (`36px`, `38px`, `40px`), spacing jumps (`14px`, `17px`, `22px`), and each new session forgets your surface depth model and semantic tokens.

**The Fix**: [`design-systems`](./skills/foundations/design-systems/SKILL.md) and [`design-language`](./skills/foundations/design-language/SKILL.md) maintain durable memory in `docs/design/design-system.md`, `DESIGN-GLOSSARY.md`, and `docs/ddr/`, while [`component-craft`](./skills/foundations/component-craft/SKILL.md) keeps composition locked to your existing UI library.

### #3: Conflicting Bloated Rulebooks

Dropping ten competing third-party design skills into one context window creates silent rule fights: marketing hero drama leaks into dense admin dashboards, and 30KB prompts drain reasoning attention.

**The Fix**: Clean split between **user-invoked workflows** (`skills/workflows/`, zero context load until typed) and **model-invoked foundations** (`skills/foundations/`, concise authoritative modules with progressive disclosure into sibling reference files). Marketing pages ([`/build-web-page`](./skills/workflows/build-web-page/SKILL.md)), product UI ([`/build-product-ui`](./skills/workflows/build-product-ui/SKILL.md)), mobile apps ([`/build-mobile-app`](./skills/workflows/build-mobile-app/SKILL.md)), and motion videos ([`/build-motion-video`](./skills/workflows/build-motion-video/SKILL.md)) never bleed into one another.

### #4: Unverified Code-Only Sign-Off

Reading JSX never catches horizontal mobile overflow, clipped flex labels, broken images, trapped modal focus, or contrast leaks in dark mode.

**The Fix**: [`visual-verification`](./skills/foundations/visual-verification/SKILL.md) and [`web-interface-guidelines`](./skills/foundations/web-interface-guidelines/SKILL.md) enforce real-viewport inspection (`1440`, `1024`, `768`, `390`) across interactive states, paired with [`/design-review`](./skills/workflows/design-review/SKILL.md) running two isolated fresh-context review subagents (Craft/Brief vs. Guidelines/Tokens/Browser Gate) so neither axis hides defects in the other.

---

## Ecosystem Workflow Map

```text
Setup Once:
  /setup-ultimate-designer  -> scans stack, writes CLAUDE.md/AGENTS.md pointers + docs/design/

Main Flow:
  /design-brief             -> frontier grilling + DESIGN-GLOSSARY.md + docs/design/product.md
       |
       +-> /brand-kit       -> semantic palette, fonts, voice, HTML Brand Board -> docs/design/brand.md
       |
       +-> /explore-variants -> 3+ parallel structural variants + live ?variant= switcher
       |
       v
  Surface Track (pick one):
    /build-web-page         -> marketing, launches, studios, editorial web
    /build-product-ui       -> dashboards, SaaS workspaces, tools, settings
    /build-mobile-app       -> iOS SwiftUI, React Native/Expo, Android
    /build-motion-video     -> deterministic seekable HTML launch/demo films
       |
       v
  /steer-ui                 -> surgical move (bolder, quieter, distill, polish, harden...)
       |
       v
  /design-review            -> two-axis parallel critique + browser gate + HTML report (+ retro)

On-Ramp:
  /reference-to-ui          -> screenshot, Figma frame, or reference screen -> native UI + diff loop

Router:
  /ask-designer             -> maps every skill and phase boundary
```

---

## Reference

Skills split on one strict axis: **Workflows** are user-invoked only (`disable-model-invocation: true`), while **Foundations** are model-invoked disciplines composed by workflows or reached autonomously when needed.

### Workflows (`skills/workflows/`, User-Invoked)

| Skill | Purpose | Docs |
| --- | --- | --- |
| **[ask-designer](./skills/workflows/ask-designer/SKILL.md)** | Router over all 20 skills, surface tracks, on-ramps, and phase boundaries. | [Docs](./docs/workflows/ask-designer.md) |
| **[setup-ultimate-designer](./skills/workflows/setup-ultimate-designer/SKILL.md)** | Inspect repo stack, tokens, primitives, and verification runner; seed `docs/design/`. | [Docs](./docs/workflows/setup-ultimate-designer.md) |
| **[design-brief](./skills/workflows/design-brief/SKILL.md)** | Clarify target human, primary verbs, sensory world, and constraints via frontier grilling. | [Docs](./docs/workflows/design-brief.md) |
| **[brand-kit](./skills/workflows/brand-kit/SKILL.md)** | Build brand identity, 4 to 6 semantic tokens, typography pairing, voice rules, and HTML Brand Board. | [Docs](./docs/workflows/brand-kit.md) |
| **[explore-variants](./skills/workflows/explore-variants/SKILL.md)** | Design 3+ structurally distinct UI variants in parallel fresh subagents with live `?variant=` switching. | [Docs](./docs/workflows/explore-variants.md) |
| **[build-web-page](./skills/workflows/build-web-page/SKILL.md)** | Build distinctive marketing, launch, studio, and editorial websites without AI template tells. | [Docs](./docs/workflows/build-web-page.md) |
| **[build-product-ui](./skills/workflows/build-product-ui/SKILL.md)** | Build dashboards, SaaS workspaces, and data-dense tools anchored in `design-system.md`. | [Docs](./docs/workflows/build-product-ui.md) |
| **[build-mobile-app](./skills/workflows/build-mobile-app/SKILL.md)** | Design touch-first iOS, React Native/Expo, and Android apps with native ergonomics. | [Docs](./docs/workflows/build-mobile-app.md) |
| **[build-motion-video](./skills/workflows/build-motion-video/SKILL.md)** | Build deterministic seekable HTML/CSS/JS motion films with matched camera momentum. | [Docs](./docs/workflows/build-motion-video.md) |
| **[reference-to-ui](./skills/workflows/reference-to-ui/SKILL.md)** | Convert screenshots, Figma frames, or reference screens into native UI with iterative render diffs. | [Docs](./docs/workflows/reference-to-ui.md) |
| **[steer-ui](./skills/workflows/steer-ui/SKILL.md)** | Execute one named surgical move (`bolder`, `quieter`, `distill`, `polish`, `harden`, `clarify`, `adapt`, `delight`, `overdrive`). | [Docs](./docs/workflows/steer-ui.md) |
| **[design-review](./skills/workflows/design-review/SKILL.md)** | Two-axis parallel critique, live browser Finish Gate, editorial HTML report, and design retro. | [Docs](./docs/workflows/design-review.md) |

### Foundations (`skills/foundations/`, Model-Invoked)

| Skill | Purpose | Docs |
| --- | --- | --- |
| **[design-grilling](./skills/foundations/design-grilling/SKILL.md)** | Frontier interview primitive working decisions round by round with subagent fact checks. | [Docs](./docs/foundations/design-grilling.md) |
| **[design-language](./skills/foundations/design-language/SKILL.md)** | Active ubiquitous design terminology maintaining `DESIGN-GLOSSARY.md` and `docs/ddr/`. | [Docs](./docs/foundations/design-language.md) |
| **[visual-taste](./skills/foundations/visual-taste/SKILL.md)** | Studio art direction, typography/color restraint, and anti-slop calibration. | [Docs](./docs/foundations/visual-taste.md) |
| **[design-systems](./skills/foundations/design-systems/SKILL.md)** | Persistent design memory for semantic tokens, spacing grids, geometry, and depth strategy. | [Docs](./docs/foundations/design-systems.md) |
| **[component-craft](./skills/foundations/component-craft/SKILL.md)** | Composable `shadcn/ui`, Radix, Base UI, and Tailwind primitive patterns. | [Docs](./docs/foundations/component-craft.md) |
| **[motion-craft](./skills/foundations/motion-craft/SKILL.md)** | Physics-based easing, GPU compositor discipline, frequency gates, and reverse-lookup vocabulary. | [Docs](./docs/foundations/motion-craft.md) |
| **[web-interface-guidelines](./skills/foundations/web-interface-guidelines/SKILL.md)** | Accessibility, keyboard, form, responsive, and micro-craft audit rules outputting `file:line` findings. | [Docs](./docs/foundations/web-interface-guidelines.md) |
| **[visual-verification](./skills/foundations/visual-verification/SKILL.md)** | Real rendered browser and device Finish Gate distinguishing user shots from review shots. | [Docs](./docs/foundations/visual-verification.md) |

## Verification

```bash
npm install
npm run check
```
