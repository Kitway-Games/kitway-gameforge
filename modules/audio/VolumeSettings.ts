/** Pure audio bus volume state with safe clamping and mute recall. */
export interface VolumeBusState {
  master: number;
  music: number;
  sfx: number;
  muted: boolean;
}

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function effectiveGain(state: VolumeBusState, bus: 'music' | 'sfx'): number {
  if (state.muted) return 0;
  return clampVolume(state.master) * clampVolume(state[bus]);
}
