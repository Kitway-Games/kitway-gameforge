# Project Decisions Log

- **Workspace layout**: Full `kitway-gameforge` GitHub repository lives at workspace root (`README.md`, `AGENTS.md`, `.agents/`, `.github/`, `scripts/`, `modules/`, etc.).
- **Zero-dependency Python validators**: Scripts use pure stdlib YAML frontmatter parsing by default and automatically upgrade to PyYAML if installed, guaranteeing verification works immediately on any Python 3.10+ machine.
- **Preview UI scope**: `src/` hosts a lightweight local Repository Explorer & Live Canvas 2D Lab launcher driven directly by real repository data — zero AI API calls, zero fake telemetry, zero marketing fluff.
- **No fabricated numbers**: Any unexecuted hardware, real-device, remote CI, or LLM behavioral eval is explicitly labeled `NOT VERIFIED`.
