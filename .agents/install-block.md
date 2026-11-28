# Canonical Install Block

One install story across `README.md` and setup guides. Update here first, then keep `README.md` aligned.

## Claude Code

```bash
claude plugin marketplace add Ahmad-AlModhayan/Ultimate-designer
claude plugin install ultimate-designer@ultimate-designer
```

## Codex

```bash
codex plugin marketplace add Ahmad-AlModhayan/Ultimate-designer
codex plugin add ultimate-designer@ultimate-designer
```

## Gemini CLI (manual updates)

```bash
gemini skills install https://github.com/Ahmad-AlModhayan/Ultimate-designer.git --path skills/workflows
gemini skills install https://github.com/Ahmad-AlModhayan/Ultimate-designer.git --path skills/foundations
```

Re-run both commands to update.

## Every other agent, or editable files (skills.sh)

```bash
npx skills@latest add Ahmad-AlModhayan/Ultimate-designer -a <agent>  # cursor, opencode, windsurf, copilot, amp, devin; omit -a to choose
```

Include `setup-ultimate-designer` and `ask-designer` when prompted. To update, run `npx skills@latest update`, and re-run `add` to pick up new skills.

## Local Development Symlinks (Maintainers)

Unix / macOS / Git Bash:

```bash
bash scripts/link-skills.sh
```

Windows PowerShell:

```powershell
pwsh -File scripts/link-skills.ps1
```

## Exclusive Route Note

Pick either a plugin route or `skills.sh` editable copies per harness; installing both registers duplicate skill commands.
