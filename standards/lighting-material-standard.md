# Standard: Lighting Material Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Balance visual depth with mobile fill-rate and shader cost. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Reuse shared material instances and avoid excessive shadow-casting dynamic lights.
- **SHOULD:** Use HemisphereLight + single key DirectionalLight with tight shadow frustum; bake static lighting where feasible.
- **MAY:** Swap real-time shadows for projected blob shadows on Low quality tier.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
