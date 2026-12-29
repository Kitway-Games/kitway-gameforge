---
name: game-debugging-diagnostics
description: "Isolate intermittent bugs, physics glitches, blank canvases, and regressions via minimal reproduction, root-cause analysis, and tests. Use when working on debug bug, reproduce crash, blank canvas, root cause analysis."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "K"
---

# Game Debugging & Diagnostics

## Purpose
Isolate intermittent bugs, physics glitches, blank canvases, and regressions via minimal reproduction, root-cause analysis, and tests.

## Activation Conditions
Activate this specialist when the task involves:
- debug bug
- reproduce crash
- blank canvas
- root cause analysis
- intermittent bug
- fix exception

## When Not to Activate
Do not load this skill for:
- market research
- thumbnail copy
- initial GDD

## Required Inputs
Bug report, sanitized logs, failing revision, browser/device context, seed/input steps.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/testing-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Never apply shotgun guess fixes or silence exceptions with empty catch blocks. Reproduce first, understand root cause, fix minimally, add regression test.

## Step-by-Step Workflow
1. Capture exact browser console stack trace, failed network request, OS/browser version, and seed.
2. Strip unrelated systems down to the smallest deterministic reproduction case.
3. Use structured temporary diagnostic logging/assertions (removed or gated off in production).
4. Patch the root cause cleanly without breaking adjacent contracts.
5. Write an automated regression test reproducing the old failure and passing on the fix.

## Tool Selection
Use repository tooling where available: docs/TROUBLESHOOTING.md, modules/diagnostics/.

## Practical Example
```bash
# Reproduce, isolate, and confirm with deterministic tests + console inspection
python3 scripts/validate_templates.py
python3 -m unittest discover -s tests -v
```


## Required Outputs
Root-cause summary, minimal patch, regression test, cleaned diagnostics.

## Verification
Verify the new test fails before the fix and passes after.

## Failure Handling
If a bug cannot be reproduced in current environment (e.g., iOS-only driver crash), log precise diagnostic telemetry needed and mark NOT VERIFIED.

## Security and Safety
Validate external inputs/configs scoped to `game-debugging-diagnostics` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-qa-testing`
- `game-replay-determinism`
- `game-performance-profiling`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/testing-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
