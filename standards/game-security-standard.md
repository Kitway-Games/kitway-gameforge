# Standard: Game Security Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Protect users, accounts, and platform infrastructure via least-privilege isolation. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Never hardcode secrets/keys in browser bundles. Run games on an isolated origin inside sandboxed iframes. Validate `postMessage` origin, source, and schema.
- **SHOULD:** Apply restrictive CSP headers and keep authentication/score authority server-side when multiplayer exists.
- **MAY:** Run static secret and external-resource checks in CI.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
