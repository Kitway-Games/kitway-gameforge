# ADR-0004: Configurable Per-Profile Performance Budgets

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
A 2D puzzle and a 3D city driving simulator have vastly different transfer and GPU profiles. Use six editable profiles in config/performance-profiles.json.

## Alternatives Considered
Enforce a single universal 5 MB ZIP or polygon limit.

## Consequences & Verification
Projects must declare and justify their chosen profile upfront.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
