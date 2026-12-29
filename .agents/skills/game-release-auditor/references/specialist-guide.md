# Game Release Auditor & Maintenance — Technical Reference

## Release Gate Honesty Rules
- **Hard blockers (`blocked`):** missing required files, broken relative paths, external CDN fetches in portable build, unresolved/non-redistributable asset licenses, failing tests.
- **Never auto-approve production:** `approved_for_production` defaults to `false` until owner signoff AND real device checks complete.
- **Distinguish `PASS` vs `NOT VERIFIED`:** passing CI in Linux never substitutes for real iOS Safari/Android Chrome testing.
