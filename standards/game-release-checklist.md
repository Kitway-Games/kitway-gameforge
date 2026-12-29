# Standard: Game Release Checklist

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Require evidence-backed PASS/FAIL/NOT VERIFIED sign-off before release. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Block release promotion if any critical gate in `config/release-gates.json` is `FAIL` or `NOT VERIFIED`.
- **SHOULD:** Attach exact commit/build SHA and report files for every PASS claim.
- **MAY:** Maintain a human-readable changelog and rollback procedure alongside the report.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
