---
name: browser-compatibility-testing
description: "Test and honestly report compatibility across Chromium, Edge, Firefox, Safari, Android, and iOS browsers. Use when working on browser compatibility, Safari bug, Firefox WebGL, Edge test."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "F"
---

# Browser Compatibility & Device Testing

## Purpose
Test and honestly report compatibility across Chromium, Edge, Firefox, Safari, Android, and iOS browsers.

## Activation Conditions
Activate this specialist when the task involves:
- browser compatibility
- Safari bug
- Firefox WebGL
- Edge test
- cross-browser matrix

## When Not to Activate
Do not load this skill for:
- economy formula
- LOD error metric
- GitHub labels

## Required Inputs
Supported browser policy, required Web APIs, device matrix, built game.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/browser-compatibility-standard.md` rules before making version-dependent changes. Review `docs/research/browser-compatibility.md` for baseline context.

## Decision Rules
Never equate Playwright WebKit on Linux with physical iPhone Safari, and never mark untested browsers PASS.

## Step-by-Step Workflow
1. Inventory required Web APIs (WebGL2, WebGPU, AudioContext, Fullscreen, IndexedDB, Pointer Events).
2. Run automated smoke checks across installed Playwright engines.
3. Execute physical device checklist for Android Chrome, iPhone Safari, iPad Safari, desktop Chrome/Edge/Firefox/macOS Safari.
4. Verify fallbacks for WebGL context loss, audio unlock, storage denial, and fullscreen limits.
5. Record exact OS, browser version, viewport, and PASS/FAIL/NOT VERIFIED per row.

## Tool Selection
Use repository tooling where available: standards/browser-compatibility-standard.md, standards/mobile-device-matrix.md, tests/manual/.

## Practical Example
```bash
# Run headless Chromium smoke check across packaged template entry points
python3 scripts/validate_templates.py
python3 tests/browser_smoke.py
```


## Required Outputs
Populated compatibility matrix with versions, observed defects, and fallback guidance.

## Verification
Every PASS entry must reference an actual test session or device log.

## Failure Handling
Keep unexecuted combinations strictly labeled NOT VERIFIED.

## Security and Safety
Validate external inputs/configs scoped to `browser-compatibility-testing` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `mobile-cross-device-optimization`
- `game-qa-testing`
- `game-release-auditor`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/browser-compatibility-standard.md)
- [Research reference](../../../docs/research/browser-compatibility.md)
- [Release gates](../../../standards/game-release-checklist.md)
