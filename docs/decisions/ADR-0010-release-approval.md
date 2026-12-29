# ADR-0010: Explicit Human Authorization for Publishing and Infrastructure

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Repository automation prepares validated candidates, manifests, and rollback plans — it never auto-publishes or modifies live buckets/Workers/D1.

## Alternatives Considered
Automated CI deployment on push to main.

## Consequences & Verification
Eliminates accidental leaks of private uploads or broken games.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
