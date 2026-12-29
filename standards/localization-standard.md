# Standard: Localization Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Support multilingual expansion including English and Arabic RTL. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Externalize player-facing strings into keyed dictionaries; never hardcode sentences inside render loops.
- **SHOULD:** Use logical CSS properties, allow 30-45% text expansion, and preserve physical steer directions in RTL.
- **MAY:** Format numbers/times via `Intl.NumberFormat`.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
