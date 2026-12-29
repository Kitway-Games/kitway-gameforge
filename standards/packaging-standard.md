# Standard: Packaging Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Produce clean, portable, self-contained HTML5 ZIP packages. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Place `index.html` at build root, use strictly relative local paths, and exclude secrets, `.map` leaks, dotfiles, and zip-slip entries.
- **SHOULD:** Test extracted ZIP under a nested HTTP subdirectory path (e.g., `/games/demo/v1/`).
- **MAY:** Emit SHA-256 build manifest alongside the archive.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
