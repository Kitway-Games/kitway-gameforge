# Generic Agent Skills Runtime Integration

- **Canonical Source:** `.agents/skills/`
- **Discovery Location:** `.agents/skills/<name>/SKILL.md`
- **Official Reference:** [Generic Agent Skills Runtime Documentation](https://agentskills.io/specification)
- **Live Verification Status:** NOT VERIFIED in this environment

## Setup
Expose `.agents/skills/` plus `standards/` and `config/skills-registry.json`. Instruct the agent to load `gameforge-orchestrator` first and progressively load only relevant specialists.

## Discovery Verification Test
Ask: *"Which GameForge specialist should diagnose unstable frame times before editing rendering code?"*  
Expected answer: `game-performance-profiling` (followed by `browser-rendering-performance` only after measuring a baseline).

## Updating & Uninstalling
Update via reviewed Git tags, re-run `python3 scripts/validate_repository.py`, and refresh any client adapter link/copy. Never edit copied adapter files independently from `.agents/skills/`. To uninstall, remove only the adapter symlink/copy created for that client.
