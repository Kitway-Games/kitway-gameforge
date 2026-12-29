# Standard: Physics Simulation Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Run stable, refresh-rate-independent collisions and kinematics. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Use fixed timestep with clamped accumulator (<=0.05-0.1s) and primitive/compound colliders over heavy mesh colliders.
- **SHOULD:** Configure collision layer matrices and spatial partitioning for dense scenes.
- **MAY:** Use continuous collision checks only for fast small projectiles.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
