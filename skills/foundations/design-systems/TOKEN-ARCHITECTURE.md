# Token Architecture

Structure `docs/design/design-system.md` so any coding agent can read it in seconds and implement consistently.

## Recommended Structure

```markdown
# Design System

## Aesthetic & Depth Strategy
- **Register**: <dense data workspace | calm editorial | tactile utility>
- **Depth model**: <hairline borders | luminance-stepped surfaces | subtle layered shadows>
- **Spacing base**: 4px grid (`4, 8, 12, 16, 24, 32, 48, 64`)

## Semantic Color Tokens
| Role | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--bg-canvas` | `#...` | `#...` | App backdrop |
| `--bg-surface` | `#...` | `#...` | Panels, cards, sheets |
| `--bg-elevated` | `#...` | `#...` | Popovers, menus, dialogs |
| `--text-primary` | `#...` | `#...` | Headings and primary copy |
| `--text-muted` | `#...` | `#...` | Secondary labels and metadata |
| `--border-subtle` | `#...` | `#...` | Dividers and input rests |
| `--accent` | `#...` | `#...` | Primary actions and active state |
| `--danger` | `#...` | `#...` | Destructive actions and errors |

## Typography & Scale
- Display / UI / Mono families
- Type roles (`page-title`, `section-heading`, `body`, `caption`, `code`)

## Control Geometry & Radii
- Control heights: `sm = 32px`, `md = 36px`, `lg = 44px`
- Radius nesting: outer container radius >= inner control radius + gap
- Focus ring: consistent width, offset, and contrast color
```

## Token Rules

- Keep raw hex literals inside token definition files (`globals.css`, `tokens.css`, Tailwind `@theme`) and reference semantic tokens everywhere in components.
- Never scatter inline arbitrary spacing like `p-[13px]` or `gap-[17px]` when a grid token applies.
- Store only patterns that actually repeat or govern shared screens; avoid bloating the system file with one-off marketing CSS.
