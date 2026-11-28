---
name: design-language
description: Build and enforce a project's shared design vocabulary, replacing vague aesthetic words with precise domain and sensory terms. Use when defining design terminology, writing or updating DESIGN-GLOSSARY.md, or recording a Design Decision Record (DDR).
---

# Design Language

Actively build and sharpen the project's shared design vocabulary during briefs, brand workshops, and critiques. Replace vague words ("clean", "modern", "pop", "sleek", "premium") with concrete sensory, structural, or domain terms anchored in `DESIGN-GLOSSARY.md` and `docs/ddr/`.

## File Layout

```text
/
├── DESIGN-GLOSSARY.md
└── docs/
    └── ddr/
        ├── 0001-editorial-density-over-cards.md
        └── 0002-monochrome-chrome-warm-paper.md
```

Create files lazily: write `DESIGN-GLOSSARY.md` only when the first shared term is agreed, and create `docs/ddr/` only when the first decision earns a record.

## During a Session

- **Replace vague adjectives immediately.** When the user says "make it pop" or "clean SaaS look", narrow down what that actually means here: contrast ratio, typographic weight jump, whitespace ratio, surface hairline, or motion restraint.
- **Challenge conflicts against `DESIGN-GLOSSARY.md`.** If a brief says "Workspace" to mean two different surfaces, call it out and split the terms right away.
- **Name surfaces and motifs after the product's world.** Prefer terms like `Ledger Row`, `Editorial Folio`, or `Command Strip` over generic labels like `Card-2` or `Box`.
- **Update `DESIGN-GLOSSARY.md` inline.** Write each resolved term using [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md). Keep `DESIGN-GLOSSARY.md` focused purely on vocabulary and conceptual boundaries, free of CSS snippets, component props, or implementation steps.

## Recording DDRs Sparingly

Offer a **DDR** under `docs/ddr/NNNN-<slug>.md` using [DDR-FORMAT.md](DDR-FORMAT.md) only when all three hold:

1. **Hard to reverse**: changing direction later forces broad token, layout, or brand rework.
2. **Surprising without context**: a future designer or agent would otherwise try to "fix" it back toward generic defaults.
3. **A genuine trade-off**: real alternatives existed and one won for explicit product reasons.

## Done When

Every core surface, mood, and domain concept discussed in the session has one unambiguous canonical name in `DESIGN-GLOSSARY.md`, and every hard-to-reverse trade-off is captured in `docs/ddr/`.
