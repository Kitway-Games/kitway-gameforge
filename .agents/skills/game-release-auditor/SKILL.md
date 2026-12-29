---
name: game-release-auditor
description: "Execute the final evidence-based release gate audit across originality, gameplay, visuals, performance, security, and packaging. Use when working on release audit, final audit, production readiness, go/no-go."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "F"
---

# Game Release Auditor & Maintenance

## Purpose
Execute the final evidence-based release gate audit across originality, gameplay, visuals, performance, security, and packaging.

## Activation Conditions
Activate this specialist when the task involves:
- release audit
- final audit
- production readiness
- go/no-go
- check release gates

## When Not to Activate
Do not load this skill for:
- initial brainstorm
- draw-call micro-benchmark only

## Required Inputs
Release candidate build/ZIP, commit hash, test outputs, performance/device/asset reports, licenses.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-release-checklist.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Never mark a game READY FOR APPROVAL when any critical gate is FAIL or NOT VERIFIED.

## Step-by-Step Workflow
1. Verify artifact hash/version matches every submitted test and performance report.
2. Evaluate all 8 gate groups in config/release-gates.json (originality, gameplay, visuals, performance, compatibility, security, packaging, deployment).
3. Assign PASS, FAIL, NOT VERIFIED, or NOT APPLICABLE (with justification) per gate.
4. Verify no secrets, debug panels, broken relative paths, or unapproved external calls exist.
5. Output decision (BLOCKED / HOLD / DEVELOPMENT CANDIDATE / RELEASE CANDIDATE / READY FOR APPROVAL) + remediation list.

## Tool Selection
Use repository tooling where available: config/release-gates.json, standards/game-release-checklist.md, scripts/check_release_gates.py.

## Practical Example
```bash
# Evaluate automated release gates (intentionally keeps physical_device_qa=not_verified)
python3 scripts/check_release_gates.py templates/games/babylon-driving-simulator --json
python3 scripts/generate_release_report.py templates/games/babylon-driving-simulator --out reports/release.json
```


## Required Outputs
Signed-off release audit Markdown/JSON, gate matrix, exact blocker & follow-up list.

## Verification
Confirm every PASS links to an identifiable report file, test log, or captured artifact.

## Failure Handling
Withhold approval and preserve previous live release whenever critical evidence is missing.

## Security and Safety
Validate external inputs/configs scoped to `game-release-auditor` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-qa-testing`
- `game-package-validation`
- `kitway-platform-integration`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-release-checklist.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
