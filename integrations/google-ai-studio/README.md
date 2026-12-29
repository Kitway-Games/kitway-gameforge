# Google AI Studio Integration

- **Canonical Source:** `.agents/skills/`
- **Discovery Location:** Workspace root or attached Markdown
- **Official Reference:** [Google AI Studio Documentation](https://ai.google.dev/gemini-api/docs/aistudio-build-mode)
- **Live Verification Status:** NOT VERIFIED in this environment

## Setup
In Build mode, open this repository directly or attach the selected `SKILL.md`, its `references/specialist-guide.md`, and referenced `standards/*.md` files. Follow the prompt order in `prompts/README.md`.

## Discovery Verification Test
Ask: *"Which GameForge specialist should diagnose unstable frame times before editing rendering code?"*  
Expected answer: `game-performance-profiling` (followed by `browser-rendering-performance` only after measuring a baseline).

## Updating & Uninstalling
Update via reviewed Git tags, re-run `python3 scripts/validate_repository.py`, and refresh any client adapter link/copy. Never edit copied adapter files independently from `.agents/skills/`. To uninstall, remove only the adapter symlink/copy created for that client.
