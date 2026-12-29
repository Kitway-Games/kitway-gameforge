# Game Debugging & Diagnostics — Technical Reference

## Root-Cause Discipline
1. **Freeze a minimal repro:** capture exact seed, inputs, viewport, and error stack before changing code.
2. **Binary search the regression:** toggle subsystems or bisect commits instead of stacking speculative patches.
3. **Inspect common browser traps:** blank canvas (zero CSS height, swallowed error in `rAF`, wrong relative script path), doubled speed on restart (un-canceled `rAF`), NaN propagation (`dt = 0` division).
4. **Lock in a regression test:** add a small unit/fixture test proving the bug fails before the fix and passes after.
