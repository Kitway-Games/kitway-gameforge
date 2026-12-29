# Testing and Benchmarking Research

Research date: 2026-12-29

Five independent verification layers:
1. **Structural Validation** — YAML frontmatter, schemas, links, file inventory, workflow syntax.
2. **Unit Tests** — deterministic Python utilities and strict TypeScript game modules (`node:test`).
3. **Automated Browser Smoke Tests** — HTTP serving, exceptions, console errors, failed requests, real input controls, resize, restart.
4. **Real-Device & Performance Testing** — physical Android/iOS/desktop runs with matched network/cache conditions.
5. **Skill Behavioral & Human Gameplay Evaluation** — prompt routing (positive/negative/edge), generated artifact inspection, playtest feedback.

Automated Playwright WebKit is NOT physical iPhone Safari verification. Cloud CI FPS is NOT target mobile FPS.
