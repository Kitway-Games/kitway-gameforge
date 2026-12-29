# Progressive Loading & Network Optimization — Technical Reference

## Reducing Time-to-First-Playable
- **Never gate Title/Play behind Level 5 textures or long music tracks.** Stream secondary assets via `modules/loading/ChunkLoader.ts` with retry/backoff (`modules/loading/RetryPolicy.ts`).
- **Show honest progress:** track actual loaded bytes/items (never fake a timer bar!).
- **Handle offline/flaky mobile drops:** show a crisp Retry button on failed asset chunks instead of stalling forever at `99%`.
