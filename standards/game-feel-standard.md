# Standard: Game Feel Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Deliver responsive visual, audio, and timing feedback on core actions. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Ensure every key action produces unambiguous confirmation without blocking input.
- **SHOULD:** Add brief easing, particle bursts, and pitch-varied SFX proportional to event weight.
- **MAY:** Include optional hitstop and subtle damped shake gated by reduced-motion.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
