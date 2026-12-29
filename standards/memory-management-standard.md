# Standard: Memory Management Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Prevent resource leaks across extended sessions and restarts. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Own all textures, geometries, materials, render targets, audio nodes, listeners, timers, and workers via `DisposableScope`.
- **SHOULD:** Verify 10+ restart cycles show stable resource counts before release.
- **MAY:** Cap LRU cache sizes explicitly for low-RAM mobile browsers.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
