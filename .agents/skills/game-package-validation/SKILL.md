---
name: game-package-validation
description: "Validate standalone HTML5 game builds and ZIP archives for root index.html, relative paths, forbidden files, and offline portability. Use when working on validate ZIP, broken game package, package game, relative paths."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "L"
---

# Game Package Validation

## Purpose
Validate standalone HTML5 game builds and ZIP archives for root index.html, relative paths, forbidden files, and offline portability.

## Activation Conditions
Activate this specialist when the task involves:
- validate ZIP
- broken game package
- package game
- relative paths
- portable build
- ZIP audit

## When Not to Activate
Do not load this skill for:
- art style
- difficulty curve
- vehicle suspension

## Required Inputs
Production build directory or candidate ZIP archive, allowed external origins (if any).

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/packaging-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Reject archives containing `.env`, keys, `.git`, `.map` leaks, symlinks, zip-slip paths, root-absolute asset URLs, or unapproved external scripts.

## Step-by-Step Workflow
1. Confirm `index.html` resides directly at archive/build root (not double-nested folder).
2. Scan HTML/CSS/glTF/JS static references via check_relative_paths.py & check_external_resources.py.
3. Flag oversized assets, missing files, suspicious extensions, and hidden dotfiles.
4. Extract to a clean temp directory and test serving under a nested subdirectory path.
5. Produce build manifest with SHA-256 hashes and exact file byte inventory.

## Tool Selection
Use repository tooling where available: scripts/package_game.py, scripts/validate_game_package.py, standards/packaging-standard.md.

## Practical Example
```bash
# Full portable package validation pipeline
python3 scripts/verify_portability.py dist --json
python3 scripts/package_game.py dist reports/game-release.zip
python3 scripts/validate_game_package.py reports/game-release.zip --json
```


## Required Outputs
Validated portable ZIP, SHA-256 manifest, static/nested-path audit report.

## Verification
Verify extracted ZIP launches with zero 404s under `/nested/path/index.html`.

## Failure Handling
Fail packaging cleanly with explicit violating file list; never silently strip broken files.

## Security and Safety
Validate external inputs/configs scoped to `game-package-validation` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `kitway-platform-integration`
- `game-build-bundle-optimization`
- `game-release-auditor`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/packaging-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
