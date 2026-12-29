# Verification Report

Verified: **2026-12-28** | Total tracked files: **851**  
Environment: Linux (`gvisor` x86_64), Python `3.11.2`, Node `v22.24.0`, headless Chromium (`playwright-cli`).

## Executed Automated Checks (Fresh Independent Audit Run)
| Command / Check | Result | Evidence |
|---|---|---|
| `python3 scripts/validate_skills.py` | **PASS** | 70 canonical skills validated cleanly (`v0.2.0`) |
| `python3 scripts/validate_frontmatter.py` | **PASS** | 70/70 SKILL.md YAML frontmatter valid |
| `python3 scripts/validate_references.py` | **PASS** | 387 Markdown files checked, 0 broken local links |
| `python3 scripts/validate_registry.py` | **PASS** | `skills-registry.json` & `inventory.json` match `.agents/skills/` |
| `python3 scripts/validate_schemas.py` | **PASS** | 12 Draft 2020-12 schemas pass (`exclusiveMinimum`/`exclusiveMaximum` enforced) |
| `python3 scripts/validate_templates.py` | **PASS** | 12/12 templates valid + `node --check` clean |
| `python3 scripts/validate_workflows.py` | **PASS** | 11/11 GitHub Actions workflows pass safety rules |
| `python3 scripts/check_source_freshness.py` | **PASS** | `docs/research/sources.json` valid and within review intervals |
| `python3 scripts/evaluate_routing.py evals/fixtures/sample-routing.json` | **PASS** | All fixture routes pass; invalid/empty JSON now exits `1` |
| `python3 scripts/validate_repository.py` | **PASS** | Static checks + Python `compileall` + unit tests pass |
| `python3 -m unittest discover -s tests` | **PASS** | **20/20** tests OK (`1.312s`, incl. new negative routing CLI test) |
| `npx tsx --test $(find modules src -name '*.test.ts' \| sort)` | **PASS** | **20/20** tests pass (`0` fail, `599.94ms`) |
| `python3 tools/gameforge-cli/gameforge.py doctor` | **PASS** | Reports 70 skills, 30 standards, 30 blueprints, 12 templates, 12 benchmarks, 37 scripts, 11 workflows |
| `compile_applet` + `lint_applet` (`tsc --noEmit`) | **PASS** | Preview build & strict TS check green |

## Executed Headless Browser Checks (`playwright-cli`)
- **All 12/12 templates loaded:** `window.gameReady === true`, `window.gameState` present, `1` canvas element, **0 console errors / 0 warnings**.
- **Interactive state mutation checks (HTTP-served):**
  - `babylon-driving-simulator` (`KeyW`): `title -> playing`, `speed 0 -> 262.53`, position changed, 0 errors.
  - `babylon-parking-simulator` (`ArrowUp`): `title -> playing`, `x -190 -> -42.34`, `y -120 -> -110`, 0 errors.
  - `babylon-world-streaming` (`ArrowRight`): `title -> playing`, `activeChunks=9` (bounded), `loads 9 -> 15`, `disposals 0 -> 6`, `beacons 0 -> 1`, 0 errors.
  - `phaser-platformer` (`ArrowRight`): `title -> gameover`, `x 80 -> 431.98`, `y 330 -> 542.91`, 0 errors.

## Explicitly `NOT VERIFIED`
- Physical iOS Safari, Android Chrome, Firefox, and desktop GPU hardware testing (FPS, thermals, battery, touch feel).
- Remote GitHub Actions runs (not yet pushed to GitHub).
- Live multi-model LLM behavioral evaluations across the 224 scenarios.
- Engine-installed WebGL/WebGPU benchmark baselines (`baseline_recorded: false` for all 12 labs; 6 engine labs remain config-only).
