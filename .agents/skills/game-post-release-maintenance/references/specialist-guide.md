# Game Post-Release Maintenance — Technical Reference

## Safe Patching Rules
- **SemVer discipline:** `PATCH` for bug fixes (save-compatible!), `MINOR` for new levels/features, `MAJOR` for breaking save/protocol shifts.
- **Keep previous build artifact live/pinned** so instant rollback takes seconds if a patch introduces mobile crashes.
- **Never skip regression check:** reproduce the reported defect in a test first, patch minimally, re-verify portability + save migration.
