# Standard: Mobile Device Matrix

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Track desktop, tablet, and physical mobile compatibility honestly. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Label desktop responsive emulation separately from physical Android/iPhone/iPad runs. Mark unexecuted targets `NOT VERIFIED`.
- **SHOULD:** Test 360x640, 390x844, 768x1024, and 1440x900 viewports plus orientation change and safe-area insets.
- **MAY:** Collect sustained thermal frame-time traces on target mid-tier Android hardware.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
