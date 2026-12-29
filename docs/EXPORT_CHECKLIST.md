# Final GitHub Export Checklist

Date: **2026-12-28** | Repository: `kitway-gameforge` (`v0.1.0`)

## Required Root Files & Directories
- [x] `README.md` (updated with verified counts, zero fake badges, honest `NOT VERIFIED` notes)
- [x] `AGENTS.md`
- [x] `LICENSE` (Apache-2.0)
- [x] `VERSION` (`0.1.0`)
- [x] `package.json`
- [x] `package-lock.json` *(generated via `--package-lock-only --legacy-peer-deps` due to starter `vite@8.4.6` vs `esbuild@^0.25.0` optional peer mismatch; `bun.lock` also retained)*
- [x] `pyproject.toml`
- [x] `.agents/` (70 canonical skills, 140 files)
- [x] `.github/` (11 safety-validated workflows, templates, dependabot — 17 files)
- [x] `config/` (14 JSON configs)
- [x] `schemas/` (12 Draft 2020-12 JSON Schemas)
- [x] `standards/` (30 engineering standards)
- [x] `knowledge/` (10 engine packs + 14 domain guides)
- [x] `blueprints/` (30 genre blueprints)
- [x] `modules/` (30 strict TypeScript files)
- [x] `templates/` (12 playable zero-dependency HTML5 Canvas game templates)
- [x] `assets/`
- [x] `pipelines/`
- [x] `benchmarks/` (6 runnable locally + 6 engine methodology configs)
- [x] `platforms/` (`kitway/`, `cloudflare/`, `standalone-html5/`)
- [x] `integrations/` (7 agent integration guides)
- [x] `scripts/` (37 zero-dependency Python utilities)
- [x] `tests/` (7 Python test modules + 12 schema fixtures + browser smoke)
- [x] `evals/` (210 individual + 14 multi-skill scenarios + routing evaluator)
- [x] `examples/`
- [x] `prompts/` (6 ordered prompt guides)
- [x] `docs/` (`FILE_TREE.md`, `INDEPENDENT_AUDIT.md`, `VERIFICATION_REPORT.md`, `REMAINING_WORK.md`, `FINAL_DELIVERY_REPORT.md`, `GITHUB_PUBLISHING.md`, `EXPORT_CHECKLIST.md`, research & ADRs)
- [x] `tools/` (`tools/gameforge-cli/gameforge.py`)

## Exclusion Hygiene (`.gitignore` & Export Archive)
- [x] Excludes `node_modules/`, `.venv/`, `venv/`, `env/`, `.npm/`, `.cache/`, `.pytest_cache/`, `.ruff_cache/`, `.mypy_cache/`, `__pycache__/`, `*.py[cod]`
- [x] Excludes `dist/`, `dist-ssr/`, `build/`, `reports/`, `test-results/`, `playwright-report/`, `.playwright-cli/`, `.tmp_build/`, `*.log`, `*.tmp`, `*.zip`, `kitway-gameforge.zip`
- [x] Excludes `.env`, `.env.*` (preserves `.env.example`), `secrets/`, `*.local.json`, `*.pem`, `*.key`, `*.p12`, `*.pfx`, `id_rsa*`
- [x] Excludes `.aistudio/` and `public/` runtime uploads from export archive (`kitway-gameforge.zip`)
- [x] Export archive does **not** contain itself (`kitway-gameforge.zip`)

## Known External / Pre-Release Notes
- `npm install --package-lock-only` flagged an optional peer conflict between starter `vite@8.4.6` and `esbuild@^0.25.0`; resolved using `--legacy-peer-deps` without altering `package.json`. Workflows intentionally do not run `npm ci`.
- Physical device QA, remote GitHub Actions runs, live LLM behavioral evals, and engine-installed WebGL/WebGPU benchmarks remain `NOT VERIFIED`.
- Export prepared locally only — **no GitHub repository created and no push performed**.
