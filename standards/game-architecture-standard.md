# Standard: Game Architecture Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Keep game logic modular, testable, and cleanly disposed. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Separate state/simulation from rendering and DOM UI. Provide deterministic init, update, render, and dispose lifecycles.
- **SHOULD:** Use strict TypeScript for multi-file projects and semantic InputActions rather than raw key codes in game rules.
- **MAY:** Use lightweight dependency-free ES modules for simple 2D games.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
