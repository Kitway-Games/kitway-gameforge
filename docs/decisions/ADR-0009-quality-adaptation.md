# ADR-0009: Hysteresis-Based Adaptive Quality Preserving Gameplay

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Use High/Medium/Low quality tiers with sustained frame-time thresholds, cooldowns, and user override without altering physics or game rules.

## Alternatives Considered
Drop resolution on single frame spikes or slow simulation speed.

## Consequences & Verification
Prevents visual oscillation and preserves fair gameplay.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
