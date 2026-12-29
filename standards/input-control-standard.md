# Standard: Input Control Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Prevent stuck inputs and support desktop + touch seamlessly. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Clear held inputs on `blur`, `visibilitychange`, `pointercancel`, `lostpointercapture`, and state changes.
- **SHOULD:** Apply `touch-action: none` on active game canvas and size touch controls >= 44px.
- **MAY:** Support gamepad deadzones and remappable keys.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
