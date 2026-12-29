# Installation Guide

Core validators run with **zero external Python packages** on Python 3.10+.

## Quick Validation
```bash
python3 scripts/validate_repository.py
python3 tools/gameforge-cli/gameforge.py doctor
```

## Optional Full Dev Environment
```bash
python3 -m venv .venv
source .venv/bin/activate  # PowerShell: .venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

## TypeScript Module Tests (Node 20+)
```bash
npx --yes tsx --test modules/core/core.test.ts modules/physics/spatial.test.ts modules/persistence/save.test.ts modules/rendering/quality.test.ts modules/localization/locale.test.ts
```

## Optional Browser Smoke Tests
```bash
python -m pip install -r requirements-browser.txt
python -m playwright install chromium firefox webkit
python tests/browser_smoke.py --browser chromium
```
