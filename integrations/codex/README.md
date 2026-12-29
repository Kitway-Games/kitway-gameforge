# OpenAI Codex Integration

- **Canonical Source:** `.agents/skills/`
- **Discovery Location:** `.agents/skills/`
- **Official Reference:** [OpenAI Codex Documentation](https://github.com/openai/skills)
- **Live Verification Status:** NOT VERIFIED in this environment

## Setup
Open the repository root in Codex. Invoke `$gameforge-orchestrator` or reference the specialist skill name directly.

## Discovery Verification Test
Ask: *"Which GameForge specialist should diagnose unstable frame times before editing rendering code?"*  
Expected answer: `game-performance-profiling` (followed by `browser-rendering-performance` only after measuring a baseline).

## Updating & Uninstalling
Update via reviewed Git tags, re-run `python3 scripts/validate_repository.py`, and refresh any client adapter link/copy. Never edit copied adapter files independently from `.agents/skills/`. To uninstall, remove only the adapter symlink/copy created for that client.
