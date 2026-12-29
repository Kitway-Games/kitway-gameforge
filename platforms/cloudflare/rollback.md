# Rollback Procedure

1. Do not delete the previous approved version prefix.
2. Switch the approved release pointer back to `previous_version`.
3. Purge only mutable entry/manifest paths if cached.
4. Verify HTTP 200 and smoke test gameplay.
