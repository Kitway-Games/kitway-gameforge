# ADR-0008: Five-Layer Verification Separating Emulation from Real Devices

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Never conflate build success, Playwright emulation, or cloud CI FPS with physical mobile device verification.

## Alternatives Considered
Treat passing `npm run build` as playable QA.

## Consequences & Verification
Prevents false release confidence; explicitly surfaces NOT VERIFIED items.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
