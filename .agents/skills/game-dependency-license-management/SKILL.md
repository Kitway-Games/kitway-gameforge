---
name: game-dependency-license-management
description: "Track software dependencies, lockfiles, permissive vs copyleft licenses, asset provenance, and accurate third-party notices. Use when working on license check, dependency audit, THIRD_PARTY_NOTICES, asset licenses."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "L"
---

# Dependency & License Management

## Purpose
Track software dependencies, lockfiles, permissive vs copyleft licenses, asset provenance, and accurate third-party notices.

## Activation Conditions
Activate this specialist when the task involves:
- license check
- dependency audit
- THIRD_PARTY_NOTICES
- asset licenses
- SPDX
- open source license

## When Not to Activate
Do not load this skill for:
- camera lerp
- particle physics
- level layout

## Required Inputs
package.json, lockfiles, requirements files, asset manifest, distribution scope.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/asset-provenance-standard.md` rules before making version-dependent changes. Review `docs/research/dependency-licensing.md` for baseline context.

## Decision Rules
Default to permissive licenses (Apache-2.0, MIT, BSD, ISC, CC0). Escalate GPL/AGPL/CC-BY-NC/unknown licenses before shipping.

## Step-by-Step Workflow
1. Inventory direct and transitive dependencies from actual lockfiles/manifests.
2. Verify SPDX identifiers for code libraries and redistribution rights for every art/audio/font asset.
3. Confirm no unpinned wildcards or suspicious unknown packages exist.
4. Regenerate/update THIRD_PARTY_NOTICES.md and retain upstream license text where required.
5. Flag outdated or unverified licenses explicitly for human legal review.

## Tool Selection
Use repository tooling where available: THIRD_PARTY_NOTICES.md, config/licensing-policy.json, scripts/generate_dependency_notices.py.

## Practical Example
```bash
# Generate third-party dependency & asset notice summary
python3 scripts/generate_dependency_notices.py . --out reports/THIRD_PARTY_NOTICES.md
python3 scripts/check_asset_licenses.py templates/games/canvas-arcade/asset-manifest.json
```


## Required Outputs
Dependency/license inventory, updated notices file, flagged exceptions list.

## Verification
Ensure every bundled file/asset maps to an approved license entry or clear exception.

## Failure Handling
Block commercial redistribution when copyleft or ambiguous asset rights remain unresolved.

## Security and Safety
Validate external inputs/configs scoped to `game-dependency-license-management` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-concept-originality`
- `game-release-auditor`
- `game-build-bundle-optimization`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/asset-provenance-standard.md)
- [Research reference](../../../docs/research/dependency-licensing.md)
- [Release gates](../../../standards/game-release-checklist.md)
