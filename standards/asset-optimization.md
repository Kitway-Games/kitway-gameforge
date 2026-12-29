# Standard: Asset Optimization

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Optimize 2D/3D delivery assets while preserving authoring masters. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Preserve source masters outside `dist/`. Measure optimized bytes, decoder overhead, and visual fidelity before adopting.
- **SHOULD:** Generate screen-space-error LODs, texture atlases with 2px padding, and evaluate Meshopt/Draco/KTX2 per loader.
- **MAY:** Automate size deltas via `scripts/assets/compare_asset_sizes.py`.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
