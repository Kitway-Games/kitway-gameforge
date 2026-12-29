# Automated Game QA & Testing — Technical Reference

## Multi-Layer QA Pyramid
1. **Pure simulation unit tests:** deterministic math, collision, scoring, save migration, invalid-input guards.
2. **Build & static checks:** TypeScript `--noEmit`, asset licenses, relative paths, ZIP safety.
3. **Browser smoke tests:** HTTP-served headless Chromium verifying boot, canvas present, start/pause/restart flow, `0` console errors/warnings.
4. **Manual / physical device QA:** always reported `NOT VERIFIED` until actually executed on hardware.
