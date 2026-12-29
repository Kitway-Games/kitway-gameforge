# Governance

Kitway GameForge is maintained as an engineering foundation for Kitway Games.

## Decision-Making

- Architecture changes are recorded as ADRs under `docs/decisions/`.
- Canonical skill names require a migration plan before renaming or removal.
- Performance and compatibility claims require reproducible evidence tied to build and device context.
- Release promotion requires passing applicable gates in `config/release-gates.json` and explicit maintainer approval.

## Repository Visibility & Releases

- Default repository visibility is **private** until licensing, notices, and code reviews are complete.
- No automated CI workflow may publish to npm, Cloudflare R2, or production websites without explicit human authorization.
