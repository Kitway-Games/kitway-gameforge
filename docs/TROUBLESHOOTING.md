# Troubleshooting

- **404 on assets in nested path:** Replace `/assets/...` with `./assets/...`.
- **Storage throws SecurityError:** Wrap in `modules/persistence/SaveManager.ts` with `MemoryStorage` fallback.
- **Audio silent on mobile:** Resume `AudioContext` inside first pointer/click gesture.
- **Stuck key/touch:** Clear held state on `blur`, `visibilitychange`, `pointercancel`, `lostpointercapture`.
- **Duplicate restart speed:** Attach listeners via `DisposableScope`.
