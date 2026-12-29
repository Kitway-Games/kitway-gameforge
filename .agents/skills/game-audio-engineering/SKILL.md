---
name: game-audio-engineering
description: "Implement browser-safe Web Audio music/SFX playback, gesture unlocking, voice pooling, volume groups, and clean disposal. Use when working on game audio, Web Audio, autoplay blocked, sound effects."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "D"
---

# Game Audio Engineering

## Purpose
Implement browser-safe Web Audio music/SFX playback, gesture unlocking, voice pooling, volume groups, and clean disposal.

## Activation Conditions
Activate this specialist when the task involves:
- game audio
- Web Audio
- autoplay blocked
- sound effects
- music loop
- mute button

## When Not to Activate
Do not load this skill for:
- LOD generation
- iframe CSP
- tilemap camera

## Required Inputs
Authorized/original audio files or procedural Web Audio specs, event triggers, volume defaults.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/audio-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Never ship copyrighted audio. Continue gameplay silently without throwing if audio decoding or playback is denied.

## Step-by-Step Workflow
1. Create separate gain buses: Master, Music, SFX, and UI with persistent mute/volume state.
2. Lazy-create or resume AudioContext inside the first direct user gesture (click/pointerup/keydown).
3. Reuse decoded AudioBuffers and enforce max concurrent voices / cooldown throttling per SFX.
4. Suspend/resume cleanly on document visibilitychange and pause states.
5. Disconnect nodes and release buffers on full game teardown.

## Tool Selection
Use repository tooling where available: modules/audio/VolumeSettings.ts, modules/audio/VolumeSettings.ts, standards/audio-standard.md.

## Practical Example
```ts
// Gesture-safe Web Audio unlock + voice cooldown prevents ear-splitting overlap
export function unlockAudio(ctx: AudioContext) {
  if (ctx.state === 'suspended') void ctx.resume();
}
const MIN_GAP_MS = 60; // throttle rapid collision scrapes
```


## Required Outputs
Audio bus controller, event mapping, asset license records, lifecycle verification.

## Verification
Test muted start, first-tap unlock, background tab switch, and rapid repeated collisions.

## Failure Handling
Catch autoplay NotAllowedError and decode errors gracefully; never block start transition on audio.

## Security and Safety
Validate external inputs/configs scoped to `game-audio-engineering` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-save-systems`
- `browser-compatibility-testing`
- `game-concept-originality`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/audio-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
