# Standard: Game Loading Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Deliver fast time-to-first-playable with resilient progressive loading. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Load only critical boot code and level-1 assets before play. Provide explicit retry/error UI on failed loads.
- **SHOULD:** Cap concurrent decode jobs (2-4 on mobile), use AbortController cancellation, and show honest phase progress.
- **MAY:** Prefetch level 2 in the background after level 1 stabilizes.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
