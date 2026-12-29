# Kitway GameForge

**A modular Open Agent Skills repository for building, optimizing, testing, and delivering original 2D and 3D browser games.**

> **Version:** `0.1.0` (Pre-release baseline) · **License:** Apache-2.0 · **Default Visibility:** Private  
> Independent project for **Kitway Games** — not affiliated with Poki or any game engine vendor.

## What Is Implemented

| Layer | Actual Count | Location | Local Status |
|---|---:|---|---|
| Canonical Agent Skills (`v0.2.0` baseline + 5 `v0.1.0` advanced, Groups A–L) | **75** | `.agents/skills/` | Validated (`validate_skills.py`, `validate_frontmatter.py`, `validate_registry.py`, `check_skill_coverage.py`) |
| Engineering Standards | **30** | `standards/` | Implemented & link-checked |
| Engine Knowledge Packs | **10** | `knowledge/engines/` (+ 14 shared domain guides) | Implemented & link-checked |
| Original Game Genre Blueprints | **30** | `blueprints/` | Implemented & link-checked |
| Playable Game Templates (zero-dep Canvas 2D) | **12** | `templates/games/` | 12/12 pass `node --check` + headless Chromium boot (4/4 interactive key tests) |
| Benchmark Laboratories | **12** | `benchmarks/` | **6 runnable locally** (`baseline_recorded: false`); **6 config/methodology-only** |
| Evaluation Scenarios | **244** | `evals/` (`150` pos/edge + `75` negative + `19` multi-skill) | Static routing harness tested (`169` checks); live LLM evals `NOT VERIFIED` |
| Configs & Draft 2020-12 JSON Schemas | **14 / 12** | `config/` & `schemas/` | Validated (+ 12 positive/negative fixtures in `tests/fixtures/schemas/`) |
| Reusable Strict TypeScript Modules | **30 files** | `modules/` (5 `node:test` suites) + Skill 71/72/75 examples | 32/32 tests pass (incl. `src/game/tideSparks.test.ts` & 3 skill suites) |
| Python Utilities & Unified CLI | **37 scripts + CLI** | `scripts/` & `tools/gameforge-cli/gameforge.py` | 26/26 unit/negative tests pass (incl. Skill 73/74 validators) |
| GitHub Actions Workflows | **11** | `.github/workflows/` | Local safety checks pass; remote execution `NOT VERIFIED` |
| Platform Packages & Agent Integrations | **3 / 7** | `platforms/` & `integrations/` | Documentation & packaging rules implemented |
| Research Registry & ADRs | **14 docs + `sources.json` / 10 ADRs** | `docs/research/` & `docs/decisions/` | Freshness & schema validated |
| Arranged Prompt Playbooks | **6 guides** | `prompts/` | Implemented |

## Explicitly `NOT VERIFIED`
- Physical iOS Safari, Android Chrome, Firefox, and desktop GPU hardware testing (FPS, thermals, battery, touch feel).
- Remote GitHub Actions runs (repository has not been pushed to GitHub).
- Live multi-model LLM behavioral evaluations across the 244 scenarios.
- Engine-installed WebGL/WebGPU runtime benchmarks (the 6 engine labs remain config-only).

## Quick Commands

```bash
# Inspect environment & repository counts
python3 tools/gameforge-cli/gameforge.py doctor

# Validate all 75 skills, schemas, links, secrets, Python compileall, and unit tests
python3 scripts/validate_repository.py

# Validate all 12 playable templates + node --check
python3 scripts/validate_templates.py

# Run strict routing check (rejects forbidden over-activation and unrecognized input)
python3 scripts/evaluate_routing.py evals/fixtures/sample-routing.json

# Run TypeScript tests (core modules + Skill 71/72/75 examples)
npx tsx --test $(find modules src .agents/skills -name '*.test.ts' | sort)

# Run local zero-dependency benchmark labs
python3 benchmarks/physics-simulation-lab/run.py
python3 benchmarks/memory-lifecycle-lab/run.py
python3 benchmarks/world-streaming-lab/run.py
python3 benchmarks/mobile-adaptive-quality-lab/run.py
python3 benchmarks/asset-optimization-lab/run.py reports/asset-lab-01
```

## Notes on Root Dependencies
- `package.json`, `bun.lock`, and `package-lock.json` include the local React/Vite repository explorer preview wrapper (`src/`). Note that `vite@8.4.6` has an optional peer dependency conflict with starter `esbuild@^0.25.0`; if installing via npm, use `npm install --legacy-peer-deps` (or `bun install`).
- All core repository validators, scripts, CLI, benchmarks, and 12 templates are **zero-dependency** Python stdlib / vanilla HTML5 Canvas.

## Documentation & Publishing
- [GitHub Publishing Guide (10 exact steps)](docs/GITHUB_PUBLISHING.md)
- [Export Checklist](docs/EXPORT_CHECKLIST.md)
- [Independent Final Audit](docs/INDEPENDENT_AUDIT.md)
- [Verification Report](docs/VERIFICATION_REPORT.md)
- [Remaining Work](docs/REMAINING_WORK.md)
- [Final Delivery Report](docs/FINAL_DELIVERY_REPORT.md)
- [Complete File Tree](docs/FILE_TREE.md)
