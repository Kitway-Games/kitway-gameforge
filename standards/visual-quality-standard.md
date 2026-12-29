# Standard: Visual Quality Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Maintain cohesive visual hierarchy across all quality tiers. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Ensure playable actors/hazards separate clearly from backgrounds and no placeholder/broken textures ship.
- **SHOULD:** Align UI typography, lighting mood, and palette across High, Medium, and Low tiers.
- **MAY:** Run visual screenshot review alongside automated checks.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
