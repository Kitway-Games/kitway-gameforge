---
name: game-post-release-maintenance
description: "Manage post-launch defect triage, patch versioning, regression prevention, safe hotfixes, and rollback execution plans. Use when working on post-release, hotfix, triage bug, rollback version."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "L"
---

# Game Post-Release Maintenance

## Purpose
Manage post-launch defect triage, patch versioning, regression prevention, safe hotfixes, and rollback execution plans.

## Activation Conditions
Activate this specialist when the task involves:
- post-release
- hotfix
- triage bug
- rollback version
- maintenance plan
- patch release

## When Not to Activate
Do not load this skill for:
- initial concept brainstorm
- brand new engine choice

## Required Inputs
Live release manifest, bug reports, previous archived version, change request.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/deployment-rollback-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Keep every fix minimal and reversible; preserve the preceding approved version for rapid rollback.

## Step-by-Step Workflow
1. Reproduce reported live issue against exact tagged release revision.
2. Classify severity (P0 crash/security/data loss -> P1 progression block -> P2 visual/minor).
3. Prepare isolated patch branch with focused regression test and bumped SemVer patch.
4. Re-run affected QA, packaging, and release gate checks without skipping critical gates.
5. Update CHANGELOG.md and retain rollback pointer before requesting publish approval.

## Tool Selection
Use repository tooling where available: standards/deployment-rollback-standard.md, CHANGELOG.md.

## Practical Example
```bash
# Verify release gates & generate updated dependency notices before shipping a patch
python3 scripts/check_release_gates.py templates/games/canvas-arcade --json
python3 scripts/generate_dependency_notices.py . --out reports/NOTICES.md
```


## Required Outputs
Triage summary, minimal patch plan, release note, rollback verification checklist.

## Verification
Confirm rollback to previous version path works cleanly in staging/manifest checks.

## Failure Handling
Roll back immediately if a patch introduces higher crash rates or broken saves.

## Security and Safety
Validate external inputs/configs scoped to `game-post-release-maintenance` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-debugging-diagnostics`
- `game-release-auditor`
- `cloudflare-game-deployment`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/deployment-rollback-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
