# Standard: Vehicle Simulation Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Match vehicle physics complexity to gameplay feel. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Ensure predictable steering, braking, reverse, collision tolerance, and instant unstuck reset across 30/60Hz.
- **SHOULD:** Keep low center-of-mass, speed-sensitive steering curves, and surface friction presets.
- **MAY:** Add tire skid decals and pitch-mapped engine audio cues.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
