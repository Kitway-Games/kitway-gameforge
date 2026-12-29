# Game Worker Parallelism — Technical Reference

## When a Web Worker Actually Helps
- **Good candidates:** heavy A* batches, procedural mesh/noise generation, asset decompression, replay verification (`> 4 ms` bursts).
- **Bad candidates:** tiny per-frame entity loops (postMessage serialization overhead often exceeds compute time!).
- **Fallback safety:** always keep a graceful main-thread fallback if workers fail or are restricted by CSP, and terminate workers cleanly on teardown.
