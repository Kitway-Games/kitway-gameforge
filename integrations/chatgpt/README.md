# ChatGPT Integration

- **Canonical Source:** `.agents/skills/`
- **Discovery Location:** Skills upload or explicit file attachment
- **Official Reference:** [ChatGPT Documentation](https://help.openai.com/)
- **Live Verification Status:** NOT VERIFIED in this environment

## Setup
Where Skills upload is available, upload the reviewed skill package plus needed `standards/` references. Otherwise attach the specific `SKILL.md`, guide, and standard files.

## Discovery Verification Test
Ask: *"Which GameForge specialist should diagnose unstable frame times before editing rendering code?"*  
Expected answer: `game-performance-profiling` (followed by `browser-rendering-performance` only after measuring a baseline).

## Updating & Uninstalling
Update via reviewed Git tags, re-run `python3 scripts/validate_repository.py`, and refresh any client adapter link/copy. Never edit copied adapter files independently from `.agents/skills/`. To uninstall, remove only the adapter symlink/copy created for that client.
