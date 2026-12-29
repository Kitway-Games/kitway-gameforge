# GitHub Publishing Guide (Private Repository)

**Do not push until you verify `.agents/` and `.github/` are staged and no secrets or temporary files are included.**  
The export archive (`kitway-gameforge.zip`) is excluded by `.gitignore` and must never be committed.

---

## 1. Installing Dependencies
Core Python validators, CLI, and 12 templates have **zero required third-party dependencies** (`Python 3.10+`, `Node 22+`). For the local preview UI (`src/`) and TypeScript test runner:
```bash
# Node / preview UI (note: vite@8.4.6 has optional esbuild ^0.27 peer conflict with starter esbuild ^0.25.0)
npm install --legacy-peer-deps
# Or with Bun:
# bun install

# Optional Python extras (PyYAML / jsonschema / Playwright):
python3 -m venv .venv && source .venv/bin/activate
python3 -m pip install -r requirements.txt
# Optional browser smoke dependency:
# python3 -m pip install -r requirements-browser.txt
```

## 2. Validating All 70 Skills
```bash
python3 scripts/validate_skills.py
python3 scripts/validate_frontmatter.py
python3 scripts/validate_registry.py
python3 scripts/validate_references.py
python3 scripts/validate_schemas.py
```

## 3. Testing Scripts & TypeScript Modules
```bash
python3 scripts/validate_repository.py
python3 -m unittest discover -s tests -v
python3 scripts/evaluate_routing.py evals/fixtures/sample-routing.json
python3 scripts/check_source_freshness.py
python3 scripts/validate_workflows.py
python3 tools/gameforge-cli/gameforge.py doctor
npx tsx --test $(find modules src -name '*.test.ts' | sort)
```

## 4. Building Templates & Preview UI
```bash
# Validate all 12 standalone HTML5 Canvas game templates (no bundler needed)
python3 scripts/validate_templates.py

# Check portability of a template & create a standalone game ZIP
python3 scripts/verify_portability.py templates/games/canvas-arcade
python3 scripts/package_game.py templates/games/canvas-arcade reports/canvas-arcade.zip

# Type-check and build the local repository explorer preview UI
npm run lint
npm run build
```

## 5. Running Benchmarks
```bash
# 5 runnable Python local labs (hardware_baseline=false — synthetic/logic labs only)
python3 benchmarks/physics-simulation-lab/run.py
python3 benchmarks/memory-lifecycle-lab/run.py
python3 benchmarks/world-streaming-lab/run.py
python3 benchmarks/mobile-adaptive-quality-lab/run.py
python3 benchmarks/asset-optimization-lab/run.py reports/asset-lab-01

# Inspect all 12 benchmark statuses (6 runnable locally, 6 engine-specific config-only)
python3 tools/gameforge-cli/gameforge.py benchmark list
```

## 6. Running Browser Tests
```bash
# Serve templates locally and run Python Playwright smoke test (requires Playwright installed)
python3 tests/browser_smoke.py

# Or via pre-installed headless playwright-cli (if available in environment):
python3 -m http.server 4173 --bind 127.0.0.1 --directory templates/games &
SRV_PID=$!
playwright-cli open --browser=chromium http://127.0.0.1:4173/babylon-driving-simulator/index.html
playwright-cli eval "window.gameReady"
playwright-cli console
playwright-cli close
kill $SRV_PID
```

## 7. Initializing Git
```bash
git init -b main
```

## 8. Reviewing Staged Files (Verify Hidden Directories & Zero Secrets)
```bash
git add .
git status --short | head -n 40
git diff --cached --stat
# Confirm hidden .agents/ and .github/ are tracked:
git ls-files ".agents/skills/*/SKILL.md" | wc -l      # expect 70
git ls-files ".github/workflows/*.yml" | wc -l        # expect 11
# Confirm secrets, caches, node_modules, and zip archives are excluded:
git ls-files | grep -E '(^|/)(node_modules|\.venv|dist|reports|\.env$)|\.zip$' || echo "Clean: none staged"
```

## 9. Connecting a Private GitHub Repository
```bash
git commit -m "feat: Kitway GameForge v0.1.0 baseline"

# Option A: GitHub CLI (creates private repo)
gh auth login
gh repo create kitway-gameforge --private --source=. --remote=origin

# Option B: Manual empty private repo created on github.com
# git remote add origin https://github.com/<YOUR_ORG_OR_USER>/kitway-gameforge.git
```

## 10. Pushing the Main Branch
```bash
git push -u origin main
```
After pushing, open the **Actions** tab on GitHub and confirm all 11 workflows under `.github/workflows/` execute cleanly.
