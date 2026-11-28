# Browser Finish Gate Protocol

Execute real rendered verification during Subagent B's pass whenever a runnable UI target exists:

1. **Start or connect to the app cleanly** using the command and URL in `docs/design/stack.md` (or project `package.json`).
2. **Capture and inspect all core breakpoints**: `1440x900` (User Shot + Full Review Shot), `1024x768`, `768x1024`, and `390x844`.
3. **Run live DOM probes**:
   - Confirm `document.documentElement.scrollWidth <= window.innerWidth` at every breakpoint.
   - Confirm zero broken images (`naturalWidth === 0`), zero empty SVGs, and zero console or hydration errors.
   - Tab through primary interactive controls and verify clear `:focus-visible` outlines, working `Escape` dismissal on open overlays, and valid error/empty state rendering.
4. **Honesty Rule**: If no browser runner or running server is available in the environment, mark live browser checks explicitly as `Blocked / Not Executed` with the exact missing tool rather than guessing pass status from source code.
