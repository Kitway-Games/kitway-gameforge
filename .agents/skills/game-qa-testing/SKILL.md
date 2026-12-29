---
name: game-qa-testing
description: "Verify real game behavior through unit tests, HTTP-served Playwright smoke tests, error collection, and regression suites. Use when working on QA testing, Playwright test, regression test, test game controls."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "F"
---

# Automated Game QA & Testing

## Purpose
Verify real game behavior through unit tests, HTTP-served Playwright smoke tests, error collection, and regression suites.

## Activation Conditions
Activate this specialist when the task involves:
- QA testing
- Playwright test
- regression test
- test game controls
- smoke test

## When Not to Activate
Do not load this skill for:
- write lore
- Blender retopology
- R2 pricing

## Required Inputs
Built game, acceptance criteria, deterministic state hooks, browser targets.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/testing-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
A passing build never proves a game is playable. Always assert observable game state, real input responses, and zero runtime errors.

## Step-by-Step Workflow
1. Run static validation and deterministic unit tests first.
2. Serve production build over local HTTP (never file://).
3. Collect pageerror, console.error, requestfailed, and HTTP >= 400 responses.
4. Exercise start, movement/action, scoring/objective, pause/resume, restart, resize, and storage denial.
5. Add focused regression test for every discovered defect.

## Tool Selection
Use repository tooling where available: tests/browser_smoke.py, standards/testing-standard.md.

## Practical Example
```bash
# Run repository static checks, Python tests, TS tests, and template smoke validation
python3 scripts/validate_templates.py
python3 -m unittest discover -s tests -v
npx tsx --test modules/core/core.test.ts src/game/tideSparks.test.ts
```


## Required Outputs
Automated test suite, captured console/network report, defect list with repro steps.

## Verification
Confirm tests fail properly when tested behavior is intentionally broken.

## Failure Handling
Distinguish container/environment issues from genuine game bugs; never suppress failing errors.

## Security and Safety
Validate external inputs/configs scoped to `game-qa-testing` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-compatibility-testing`
- `game-performance-profiling`
- `game-release-auditor`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/testing-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
