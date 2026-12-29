# Standard: Performance Engineering

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Enforce measurement-first CPU, GPU, and rendering optimization. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Capture a reproducible baseline before editing rendering/simulation code. Retain only measured improvements.
- **SHOULD:** Apply instancing, culling, LOD, material reuse, and object pooling targeted strictly to the diagnosed bottleneck.
- **MAY:** Experiment with WebGPU or Worker offload only after feature detection and trace justification.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
