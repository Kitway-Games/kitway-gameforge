# Standard: Performance Budget

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Define measurable transfer, startup, and frame-time budgets per project profile. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Declare one profile from `config/performance-profiles.json` before production coding. Report unmeasured values as `NOT VERIFIED`.
- **SHOULD:** Budget p95 and slow-frame ratio alongside target FPS (60 FPS ~16.67ms, 30 FPS ~33.33ms).
- **MAY:** Adjust budgets per project with written rationale; avoid arbitrary universal polygon/ZIP limits.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
