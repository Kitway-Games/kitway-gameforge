# Standard: Testing Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Verify observable gameplay behavior, not just build success. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Run syntax checks (`compileall`), unit tests, and HTTP-served browser tests asserting real state updates.
- **SHOULD:** Add regression tests for every fixed defect and preserve failure artifacts.
- **MAY:** Separate structural validation, smoke testing, performance profiling, and human playtesting.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
