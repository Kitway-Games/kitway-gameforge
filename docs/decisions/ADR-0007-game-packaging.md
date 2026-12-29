# ADR-0007: Portable Standalone HTML5 ZIP with Root index.html

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Every deliverable game build must work from a nested path using relative local URLs and zero unexpected external dependencies.

## Alternatives Considered
Allow hardcoded root-relative `/assets/...` paths or unapproved CDN scripts.

## Consequences & Verification
Simplifies archival, R2 versioned hosting, and rollback.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
