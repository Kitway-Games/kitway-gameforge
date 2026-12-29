# ADR-0006: Origin-Isolated Sandboxed Iframe Runtime

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Treat game builds as untrusted code. Run them on a dedicated origin inside a sandboxed iframe with explicit postMessage validation.

## Alternatives Considered
Render third-party or generated games inline in the host website DOM.

## Consequences & Verification
Requires CORS, fullscreen, and storage-denial handling.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
