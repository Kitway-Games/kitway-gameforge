# Standard: Coding Standards

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Maintain readable, strictly typed, maintainable source code. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Validate external/saved data before use, avoid raw `innerHTML` injection, and commit compatible lockfiles.
- **SHOULD:** Eliminate per-frame object allocations in measured hot paths and keep modules focused.
- **MAY:** Document non-obvious math or performance trade-offs inline.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
