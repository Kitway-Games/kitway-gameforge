# Changelog

All notable changes to Kitway GameForge will be documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-12-29 (Development Candidate)

### Added
- 70 canonical specialist Agent Skills under `.agents/skills/` with distinct `SKILL.md` frontmatter and specialist reference guides.
- 30 engineering standards under `standards/` using MUST / SHOULD / MAY / NOT APPLICABLE / NOT VERIFIED semantics.
- 14 machine-readable configuration files under `config/` and 12 JSON Schemas (Draft 2020-12) under `schemas/`.
- 10 engine knowledge packs under `knowledge/engines/` plus 14 shared domain knowledge guides.
- 30 original game genre blueprints under `blueprints/`.
- Reusable strict TypeScript engine-neutral game modules under `modules/` with `node:test` unit tests.
- 12 playable/functional starter template scaffolds under `templates/games/`, plus document, report, and manifest templates.
- 12 benchmark laboratories under `benchmarks/` with real measurement collectors and procedural asset optimization lab.
- 224 evaluation scenarios (70 positive + 70 negative + 70 edge-case + 14 multi-skill) under `evals/`.
- Python automation suite under `scripts/` (zero-dependency stdlib fallback) and unified CLI under `tools/gameforge-cli/gameforge.py`.
- Kitway Games and Cloudflare R2 platform integration specs, schemas, and local iframe host fixture under `platforms/`.
- Cross-AI agent integration guides under `integrations/`.
- Organized prompt playbooks and GitHub push workflow under `prompts/`.
- Complete research registry (`docs/research/sources.json`), 15 research docs, and 10 ADRs.
- GitHub Actions workflows, issue templates, PR template, and Dependabot configuration.
- Fixed browser smoke test script syntax (`tests/browser_smoke.py`) — previous `trypage.goto` defect eliminated.
- Lightweight local Repository Explorer & Live Canvas 2D Lab preview dashboard.

### Not Yet Verified
- Physical Android, iPhone, iPad, and branded desktop browser testing.
- Live AI model behavioral evaluation (routing structure verified locally only).
- GitHub Actions execution on a remote repository.
- Live Kitway staging origin and Cloudflare R2 integration.
