# Kitway Games Platform Integration — Technical Reference

## Host Portal Integration Contract
- **Relative paths everywhere:** games may mount under `/games/<slug>/v1/`; root-relative `/assets/...` breaks immediately.
- **Clean iframe behavior:** handle resize smoothly, support Pause/Mute/Restart inside the canvas frame, and release `Escape` cleanly when exiting fullscreen.
- **Never modify live platform/R2 state** from inside local build or validation scripts.
