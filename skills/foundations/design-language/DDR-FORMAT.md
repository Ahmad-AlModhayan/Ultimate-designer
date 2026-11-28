# DDR Format

Save each Design Decision Record at `docs/ddr/NNNN-<slug>.md` with four-digit zero-padded numbering (`0001-`, `0002-`).

```markdown
# NNNN: <Decision Title>

## Status

Accepted | Superseded by DDR-XXXX

## Context

<The design tension, user context, or visual failure observed.>

## Decision

<The exact aesthetic, structural, or UX choice taken.>

## Alternatives Considered

- <Alternative A>: <why rejected>
- <Alternative B>: <why rejected>

## Consequences

<What future screens must preserve, and what becomes intentionally off-limits.>
```
