# Ultimate Designer Glossary

Shared language for the `Ultimate-designer` skill ecosystem.

## Core Terms

**Workflow**:
A user-invoked skill under `skills/workflows/` (`disable-model-invocation: true`) that orchestrates a design task end to end and invokes one or more **Foundations** as needed.
_Avoid_: playbook, mega-prompt, pipeline.

**Foundation**:
A model-invoked skill under `skills/foundations/` holding reusable design craft, vocabulary, guidelines, or verification discipline. May be invoked autonomously by the agent or explicitly by a **Workflow**.
_Avoid_: rulebook, helper, sub-skill.

**Design System Doc**:
The project's durable visual memory file at `docs/design/design-system.md` recording spacing rhythm, surface elevation strategy, radii, semantic tokens, and component invariants across sessions.

**Design Glossary**:
The project's shared sensory and domain terminology file at `DESIGN-GLOSSARY.md` that replaces vague words ("clean", "pop") with agreed vocabulary.

**DDR**:
Design Decision Record under `docs/ddr/NNNN-<slug>.md`. Captures hard-to-reverse aesthetic, architectural, or UX trade-offs so future sessions do not re-litigate settled design direction.

**Surface Track**:
The target medium a design ships on, corresponding to the four build workflows: marketing/editorial web (`build-web-page`), interactive product/app UI (`build-product-ui`), native or cross-platform mobile (`build-mobile-app`), and seekable HTML motion video (`build-motion-video`).

**Finish Gate**:
Mandatory rendered verification before reporting completion, inspecting real viewports, interactive states, layout stability, and console health rather than trusting code reading alone.

**User Shot**:
A viewport-height capture framed the way a person sees the screen on first load, used when presenting visual progress to the user.

**Review Shot**:
A full-height or multi-state capture (including open overlays, error states, and mobile breakpoints) used by the agent to audit visual craft and alignment.

**Steer Move**:
A scoped surgical adjustment (`bolder`, `quieter`, `distill`, `polish`, `harden`, `clarify`, `adapt`, `delight`, `overdrive`) applied to a named component or screen via `/steer-ui` without rewriting the whole page.

## Relationships

- A **Workflow** calls one or more **Foundations** via the Skill tool and never calls another **Workflow**.
- Every **Surface Track** reads the **Design System Doc** and **Design Glossary** before styling and closes with the **Finish Gate**.
- Visual disputes and brand directions settle into **DDR** records and the **Design System Doc**.
