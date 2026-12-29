# Standard: Deployment Rollback Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Keep deployments versioned, verified, reversible, and owner-approved. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Require explicit human authorization before publishing or changing R2 bucket visibility. Retain previous version pointer for instant rollback.
- **SHOULD:** Set immutable Cache-Control on versioned assets, revalidate HTML/manifests, and verify exact MIME types (especially `.wasm`/`.glb`).
- **MAY:** Verify staging HTTP responses before switching production pointer.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
