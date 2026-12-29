# Standard: Accessibility Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Keep menus and play accessible across abilities and devices. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Use native semantic controls, visible focus states, >= 4.5:1 HUD contrast, and non-color-only cues.
- **SHOULD:** Respect `prefers-reduced-motion` and provide keyboard-only menu navigation.
- **MAY:** Offer remap/difficulty/invert-axis options where genre warrants.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
