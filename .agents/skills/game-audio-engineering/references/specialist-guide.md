# Game Audio Engineering — Technical Reference

## Browser Audio Reliability Rules
- **Mobile unlock:** create/resume `AudioContext` only inside a user gesture handler (`pointerdown` or `keydown`).
- **Cooldown & voice caps:** cap simultaneous identical SFX (e.g., max 4 tire scrapes or coin dings) and enforce `40–80 ms` minimum retrigger gap to prevent clipping distortion.
- **Independent mute & gain buses:** route `master -> music` and `master -> sfx` gain nodes separately and persist preferences via `modules/audio/VolumeSettings.ts`.
- **Tab visibility:** suspend/mute audio cleanly on `document.hidden`.
