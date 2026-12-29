# ADR-0002: 70 Modular Specialists with Machine-Readable Routing Registry

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Loading all guidance at once bloats context. Splitting into 70 distinct skills indexed by config/skills-registry.json lets orchestrators load only relevant skills.

## Alternatives Considered
Keep 10 giant catch-all skills.

## Consequences & Verification
Adds maintenance overhead, offset by strict validation and evaluation scenarios.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
