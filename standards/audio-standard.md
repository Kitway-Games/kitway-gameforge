# Standard: Audio Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Ensure browser-safe, licensed, polite game audio. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Use only original/licensed audio, unlock AudioContext on user gesture, and expose working mute/volume controls.
- **SHOULD:** Pool buffers, enforce SFX cooldowns, and suspend/resume on tab visibility change.
- **MAY:** Add separate Music/SFX/UI buses and spatial audio where gameplay benefits.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
