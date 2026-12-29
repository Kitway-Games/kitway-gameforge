# ADR-0005: glTF 2.0 / GLB Primary Delivery with Preserved Masters

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Preserve original authoring assets outside dist/ and compare Meshopt, Draco, KTX2, and LOD variants with measured decoder and render costs.

## Alternatives Considered
Commit destructive compression directly over source assets.

## Consequences & Verification
Slightly higher storage for source masters, far safer iteration.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
