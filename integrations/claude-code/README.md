# Claude Code Integration

- **Canonical Source:** `.agents/skills/`
- **Discovery Location:** `.claude/skills/` adapter
- **Official Reference:** [Claude Code Documentation](https://code.claude.com/docs/en/skills)
- **Live Verification Status:** NOT VERIFIED in this environment

## Setup
From the repository root (POSIX), if `.claude/skills` does not exist: `mkdir -p .claude && ln -s ../.agents/skills .claude/skills`. If symlinks are not followed, copy the reviewed skills without creating an independently edited fork.

## Discovery Verification Test
Ask: *"Which GameForge specialist should diagnose unstable frame times before editing rendering code?"*  
Expected answer: `game-performance-profiling` (followed by `browser-rendering-performance` only after measuring a baseline).

## Updating & Uninstalling
Update via reviewed Git tags, re-run `python3 scripts/validate_repository.py`, and refresh any client adapter link/copy. Never edit copied adapter files independently from `.agents/skills/`. To uninstall, remove only the adapter symlink/copy created for that client.
