# Standard: Browser Compatibility Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Report honest support across target browsers and APIs. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Feature-detect WebGPU, OffscreenCanvas, Fullscreen, and storage APIs with safe fallbacks.
- **SHOULD:** Register `webglcontextlost` and `webglcontextrestored` handlers on WebGL canvases.
- **MAY:** Verify branded Chrome, Edge, Firefox, and Safari separately from Playwright WebKit.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
